/**
 * Main evaluation orchestrator - integrates all evaluation metrics
 */
import { EvaluationRecord, EvaluationReport, EvaluationConfig } from './types.js';
export declare class Evaluator {
    private config;
    constructor(config?: Partial<EvaluationConfig>);
    /**
     * Evaluate results from a JSONL file (matches Python eval format)
     */
    evaluateFromFile(resultFile: string, modelName: string, agentType?: string, dataset?: string): Promise<EvaluationReport>;
    /**
     * Evaluate from array of evaluation records
     */
    evaluate(records: EvaluationRecord[], modelName: string, agentType?: string, dataset?: string): Promise<EvaluationReport>;
    /**
     * Load results from JSONL file (Python eval format)
     */
    private loadResultsFile;
    /**
     * Save evaluation report to file
     */
    private saveReport;
    /**
     * Generate human-readable summary text
     */
    private generateSummaryText;
    /**
     * Print evaluation summary to console
     */
    static printSummary(report: EvaluationReport): void;
}
//# sourceMappingURL=evaluator.d.ts.map