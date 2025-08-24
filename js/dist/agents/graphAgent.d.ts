/**
 * GraphAgent implementation - TypeScript port of GraphAgent.py
 */
import { AgentConfig, DatasetName } from '../types/index.js';
import { BaseGraphAgent } from './baseAgent.js';
import { GraphActionExecutor } from '../tools/actionExecutor.js';
import { ModelManager } from '../models/index.js';
export declare class GraphAgent extends BaseGraphAgent {
    private dataset;
    private graphDefinition;
    private examples;
    private instruction;
    constructor(config: AgentConfig, modelManager: ModelManager, executor: GraphActionExecutor, dataset: DatasetName, graphDefinition: string, examples: string, instruction?: string);
    /**
     * Build prompt for the current reasoning step
     */
    protected buildPrompt(question: string): string;
    /**
     * Call the language model
     */
    protected callModel(prompt: string): Promise<string>;
    /**
     * Format action for inclusion in prompt
     */
    private formatActionForPrompt;
    /**
     * Get reasoning statistics
     */
    getReasoningStats(): Record<string, any>;
    /**
     * Check if the agent has found a final answer
     */
    hasAnswer(): boolean;
    /**
     * Get the final answer if available
     */
    getAnswer(): string | null;
    /**
     * Set custom examples for this agent
     */
    setExamples(examples: string): void;
    /**
     * Set custom graph definition for this agent
     */
    setGraphDefinition(definition: string): void;
}
//# sourceMappingURL=graphAgent.d.ts.map