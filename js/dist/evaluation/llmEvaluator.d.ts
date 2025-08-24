/**
 * LLM-based evaluation utilities
 */
import { LLMEvaluationResult } from './types.js';
export declare class LLMEvaluator {
    private modelManager;
    private evalModel;
    constructor(evalModel?: string, baseUrl?: string, apiKey?: string);
    /**
     * Evaluate predictions using LLM judgment
     */
    evaluateWithLLM(predictions: string[], references: string[], questions: string[], batchSize?: number, maxRetries?: number): Promise<LLMEvaluationResult>;
    /**
     * Evaluate a single prediction-reference pair
     */
    private evaluateSingle;
    /**
     * Create evaluation prompt
     */
    private createEvalPrompt;
    /**
     * Utility delay function
     */
    private delay;
}
//# sourceMappingURL=llmEvaluator.d.ts.map