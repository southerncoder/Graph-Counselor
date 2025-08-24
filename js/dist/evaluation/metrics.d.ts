/**
 * Core evaluation utilities - TypeScript port of eval_Llama.py and eval_Qwen.py
 */
import { LanguageMetrics } from './types.js';
export declare class EvaluationMetrics {
    /**
     * Compute exact match accuracy
     */
    static computeExactMatch(predictions: string[], references: string[]): number;
    /**
     * Compute BLEU score (simplified implementation)
     * For full BLEU implementation, would need to use a proper library
     */
    static computeSimpleBLEU(predictions: string[], references: string[]): number;
    /**
     * Compute ROUGE-L score (simplified implementation)
     */
    static computeSimpleROUGE(predictions: string[], references: string[]): LanguageMetrics;
    /**
     * Simple tokenization
     */
    private static tokenize;
    /**
     * Compute n-gram precision
     */
    private static computeNgramPrecision;
    /**
     * Compute n-gram recall
     */
    private static computeNgramRecall;
    /**
     * Get n-grams from token array
     */
    private static getNgrams;
    /**
     * Compute longest common subsequence length
     */
    private static computeLCS;
}
//# sourceMappingURL=metrics.d.ts.map