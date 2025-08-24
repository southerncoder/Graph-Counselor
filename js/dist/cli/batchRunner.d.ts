/**
 * Batch Runner - Execute multiple experiments with different configurations
 * Supports parallel execution, progress monitoring, and result aggregation
 */
import { ExperimentConfig } from '../utils/configManager.js';
import { DatasetName, ModelProvider } from '../types/index.js';
export interface BatchExperimentConfig {
    name: string;
    description?: string;
    datasets: DatasetName[];
    models: string[];
    providers: ModelProvider[];
    strategies: {
        reflection?: ('None' | 'Last_attempt' | 'Reflexion' | 'Last_attempt_and_Reflexion')[];
        compound?: ('None' | 'compound' | 'plan_compound' | 'plan')[];
    };
    commonConfig: Partial<ExperimentConfig>;
    outputDir: string;
    parallel: boolean;
    maxConcurrent: number;
}
export interface BatchResult {
    experimentId: string;
    config: ExperimentConfig;
    success: boolean;
    accuracy?: number;
    error?: string;
    duration: number;
    outputFile: string;
}
export interface BatchSummary {
    totalExperiments: number;
    successful: number;
    failed: number;
    averageAccuracy: number;
    bestExperiment: BatchResult | null;
    worstExperiment: BatchResult | null;
    results: BatchResult[];
    duration: number;
}
export declare class BatchRunner {
    private batchConfig;
    private results;
    private startTime;
    constructor(batchConfig: BatchExperimentConfig);
    /**
     * Run all experiments in the batch
     */
    runBatch(): Promise<BatchSummary>;
    /**
     * Generate all experiment configurations based on batch config
     */
    private generateExperimentConfigs;
    /**
     * Run experiments sequentially
     */
    private runExperimentsSequential;
    /**
     * Run experiments in parallel with concurrency limit
     */
    private runExperimentsParallel;
    /**
     * Run a single experiment
     */
    private runSingleExperiment;
    /**
     * Generate batch summary
     */
    private generateSummary;
    /**
     * Save batch results to files
     */
    private saveBatchResults;
    /**
     * Generate human-readable summary text
     */
    private generateSummaryText;
    /**
     * Generate CSV for analysis
     */
    private generateCSV;
    /**
     * Load batch configuration from file
     */
    static loadBatchConfig(configPath: string): BatchExperimentConfig;
    /**
     * Create a sample batch configuration
     */
    static createSampleBatchConfig(): BatchExperimentConfig;
}
//# sourceMappingURL=batchRunner.d.ts.map