import { BaseGraphAgent } from './baseAgent.js';
import { AgentConfig, DatasetName, ReflectionData, GraphQuery, GraphExecutionResult } from '../types/index.js';
import { GraphActionExecutor } from '../tools/actionExecutor.js';
import { ModelManager } from '../models/index.js';
/**
 * GraphReflectAgent extends the base agent with reflection capabilities.
 * This agent can learn from previous failures and adjust its reasoning strategy.
 */
export declare class GraphReflectAgent extends BaseGraphAgent {
    private reflections;
    private reflectionsStr;
    private roundNumber;
    private dataset;
    private maxReflect;
    private graphDefinition;
    private examples;
    constructor(config: AgentConfig, modelManager: ModelManager, executor: GraphActionExecutor, dataset: DatasetName, graphDefinition?: string, examples?: string);
    /**
     * Required abstract method: Build prompt for the current step
     */
    protected buildPrompt(question: string): string;
    /**
     * Required abstract method: Call the language model
     */
    protected callModel(prompt: string): Promise<string>;
    /**
     * Build basic context for the question
     */
    private buildBaseContext;
    /**
     * Execute a query with reflection capabilities
     */
    executeWithReflection(query: GraphQuery): Promise<GraphExecutionResult>;
    /**
     * Format reasoning steps into a string for reflection
     */
    private formatReasoningForReflection;
    /**
     * Prepare prompt with reflection context
     */
    private preparePromptWithReflections;
    /**
     * Generate reflection based on failed attempt
     */
    private generateReflection;
    /**
     * Extract a simple reflection based on common patterns
     */
    private extractSimpleReflection;
    /**
     * Build reflection prompt
     */
    private buildReflectionPrompt;
    /**
     * Add a reflection to the collection
     */
    private addReflection;
    /**
     * Get reflection examples based on the dataset
     */
    private getReflectExamples;
    /**
     * Format the last attempt for reflection
     */
    private formatLastAttempt;
    /**
     * Format reflections list
     */
    private formatReflections;
    /**
     * Truncate history to fit within limits
     */
    private truncateHistory;
    /**
     * Get current reflection data
     */
    getReflectionData(): ReflectionData;
    /**
     * Set reflection data (useful for restoring state)
     */
    setReflectionData(data: ReflectionData): void;
    /**
     * Reset all reflection state
     */
    resetReflections(): void;
}
//# sourceMappingURL=graphReflectAgent.d.ts.map