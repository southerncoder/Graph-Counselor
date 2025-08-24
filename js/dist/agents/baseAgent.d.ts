/**
 * Base GraphAgent implementation - TypeScript port of GraphAgent.py
 */
import { AgentConfig, ReasoningStep } from '../types/index.js';
import { GraphActionExecutor } from '../tools/actionExecutor.js';
import { ModelManager } from '../models/index.js';
export declare abstract class BaseGraphAgent {
    protected config: AgentConfig;
    protected modelManager: ModelManager;
    protected executor: GraphActionExecutor;
    protected reasoning: ReasoningStep[];
    protected currentStep: number;
    constructor(config: AgentConfig, modelManager: ModelManager, executor: GraphActionExecutor);
    /**
     * Main reasoning loop - runs until answer found or max steps reached
     */
    run(question: string): Promise<{
        answer: string;
        reasoning: ReasoningStep[];
    }>;
    /**
     * Execute a single reasoning step
     */
    protected step(question: string): Promise<ReasoningStep>;
    /**
     * Reset agent state for new question
     */
    protected reset(): void;
    /**
     * Build prompt for the current step
     */
    protected abstract buildPrompt(question: string): string;
    /**
     * Call the language model
     */
    protected abstract callModel(prompt: string): Promise<string>;
    /**
     * Parse model response to extract thought and action
     */
    protected parseResponse(response: string): {
        thought: string;
        actionString: string;
    };
    /**
     * Check if a line contains an action
     */
    protected isActionLine(line: string): boolean;
    /**
     * Get current reasoning steps
     */
    getReasoning(): ReasoningStep[];
    /**
     * Get current step number
     */
    getCurrentStep(): number;
    /**
     * Get agent configuration
     */
    getConfig(): AgentConfig;
    /**
     * Format reasoning steps for display
     */
    formatReasoning(): string;
    /**
     * Get token count for a string (approximate)
     */
    protected getTokenCount(text: string): number;
    /**
     * Check if context is getting too long
     */
    protected isContextTooLong(prompt: string): boolean;
    /**
     * Truncate reasoning history if needed
     */
    protected truncateReasoningIfNeeded(): void;
}
//# sourceMappingURL=baseAgent.d.ts.map