/**
 * Base GraphAgent implementation - TypeScript port of GraphAgent.py
 */
import { GraphToolError, ReasoningError } from '../types/index.js';
import { ActionParser } from '../utils/actionParser.js';
export class BaseGraphAgent {
    config;
    modelManager;
    executor;
    reasoning = [];
    currentStep = 0;
    constructor(config, modelManager, executor) {
        this.config = config;
        this.modelManager = modelManager;
        this.executor = executor;
    }
    /**
     * Main reasoning loop - runs until answer found or max steps reached
     */
    async run(question) {
        this.reset();
        try {
            while (this.currentStep < this.config.maxSteps) {
                const step = await this.step(question);
                this.reasoning.push(step);
                this.currentStep++;
                // Check if we have a final answer
                if (step.action.type === 'Finish') {
                    return {
                        answer: step.action.args[0],
                        reasoning: this.reasoning
                    };
                }
            }
            // Max steps reached without finding answer
            throw new ReasoningError(`Max steps (${this.config.maxSteps}) reached without finding answer`, this.currentStep);
        }
        catch (error) {
            if (error instanceof ReasoningError || error instanceof GraphToolError) {
                throw error;
            }
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new ReasoningError(`Reasoning failed: ${errorMessage}`, this.currentStep);
        }
    }
    /**
     * Execute a single reasoning step
     */
    async step(question) {
        // Generate thought and action
        const prompt = this.buildPrompt(question);
        const response = await this.callModel(prompt);
        // Parse the response to extract thought and action
        const { thought, actionString } = this.parseResponse(response);
        // Parse and execute action
        const action = ActionParser.parseAction(actionString);
        const observation = await this.executor.executeAction(action);
        return {
            thought,
            action,
            observation
        };
    }
    /**
     * Reset agent state for new question
     */
    reset() {
        this.reasoning = [];
        this.currentStep = 0;
    }
    /**
     * Parse model response to extract thought and action
     */
    parseResponse(response) {
        const lines = response.trim().split('\n');
        let thought = '';
        let actionString = '';
        // Find the last valid Thought and Action pair
        let lastThought = '';
        let lastAction = '';
        for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('Thought') || trimmed.startsWith('thought')) {
                // Extract thought content
                const colonIndex = trimmed.indexOf(':');
                if (colonIndex !== -1) {
                    const thoughtContent = trimmed.substring(colonIndex + 1).trim();
                    if (thoughtContent) {
                        lastThought = thoughtContent;
                    }
                }
            }
            else if (trimmed.startsWith('Action') || trimmed.startsWith('action')) {
                // Extract action content
                const colonIndex = trimmed.indexOf(':');
                if (colonIndex !== -1) {
                    const actionContent = trimmed.substring(colonIndex + 1).trim();
                    if (actionContent) {
                        lastAction = actionContent;
                    }
                }
            }
            else if (this.isActionLine(trimmed)) {
                // Direct action without "Action:" prefix - extract just the action part
                const actionTypes = ['Retrieve[', 'Feature[', 'Neighbor[', 'Degree[', 'Finish['];
                for (const actionType of actionTypes) {
                    const actionIndex = trimmed.indexOf(actionType);
                    if (actionIndex !== -1) {
                        lastAction = trimmed.substring(actionIndex);
                        break;
                    }
                }
            }
        }
        // Use the last valid thought and action found
        thought = lastThought || 'Processing step...';
        actionString = lastAction;
        if (!actionString) {
            // Log the response for debugging
            console.log('❌ No action found in response. Full response:');
            console.log(response.substring(0, 500) + (response.length > 500 ? '...' : ''));
            throw new Error(`No action found in response`);
        }
        return { thought, actionString };
    }
    /**
     * Check if a line contains an action
     */
    isActionLine(line) {
        const actionTypes = ['Retrieve[', 'Feature[', 'Neighbor[', 'Degree[', 'Finish['];
        return actionTypes.some(type => line.includes(type));
    }
    /**
     * Get current reasoning steps
     */
    getReasoning() {
        return [...this.reasoning];
    }
    /**
     * Get current step number
     */
    getCurrentStep() {
        return this.currentStep;
    }
    /**
     * Get agent configuration
     */
    getConfig() {
        return { ...this.config };
    }
    /**
     * Format reasoning steps for display
     */
    formatReasoning() {
        return this.reasoning.map((step, index) => {
            const stepNum = index + 1;
            const actionStr = ActionParser.formatAction(step.action);
            return `Step ${stepNum}:\nThought: ${step.thought}\nAction: ${actionStr}\nObservation: ${step.observation}\n`;
        }).join('\n');
    }
    /**
     * Get token count for a string (approximate)
     */
    getTokenCount(text) {
        // Simple approximation: ~4 characters per token
        return Math.ceil(text.length / 4);
    }
    /**
     * Check if context is getting too long
     */
    isContextTooLong(prompt) {
        const tokenCount = this.getTokenCount(prompt);
        const maxTokens = this.modelManager.getConfig().maxTokens || 2048;
        return tokenCount > (maxTokens * 0.8); // Use 80% of max tokens for safety
    }
    /**
     * Truncate reasoning history if needed
     */
    truncateReasoningIfNeeded() {
        const maxSteps = Math.floor(this.config.maxSteps * 0.8);
        if (this.reasoning.length > maxSteps) {
            this.reasoning = this.reasoning.slice(-maxSteps);
        }
    }
}
//# sourceMappingURL=baseAgent.js.map