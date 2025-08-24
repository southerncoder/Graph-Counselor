/**
 * Main experiment runner - TypeScript port of run.py
 * Orchestrates agent selection, data loading, and experiment execution
 */
import { GraphAgent } from '../agents/graphAgent.js';
import { GraphReflectAgent } from '../agents/graphReflectAgent.js';
import { ExperimentConfig } from '../utils/configManager.js';
import { QuestionAnswer, GraphData, EvaluationResult, NodeTextKeys } from '../types/index.js';
export interface ExperimentResult {
    totalQuestions: number;
    correctAnswers: number;
    incorrectAnswers: number;
    haltedQuestions: number;
    correctByRound: {
        [round: string]: number;
    };
    accuracy: number;
    results: EvaluationResult[];
}
export declare class ExperimentRunner {
    private config;
    private configManager;
    private dataLoader;
    protected graphData: GraphData;
    protected questions: QuestionAnswer[];
    protected nodeTextKeys: NodeTextKeys;
    private graphTools;
    private retriever;
    private executor;
    constructor(config?: ExperimentConfig);
    /**
     * Initialize the experiment by loading data and setting up components
     */
    initialize(): Promise<void>;
    /**
     * Load dataset using the DataLoader
     */
    protected loadDataset(): Promise<void>;
    /**
     * Load graph data from file
     */
    protected loadGraphData(): Promise<void>;
    /**
     * Load questions from file
     */
    protected loadQuestions(): Promise<void>;
    /**
     * Setup graph tools, retriever, and executor
     */
    private setupGraphComponents;
    /**
     * Create output directories
     */
    private createOutputDirectories;
    /**
     * Create an agent based on the configuration
     */
    createAgent(): GraphAgent | GraphReflectAgent;
    /**
     * Get appropriate prompts based on configuration
     */
    private getPromptsForConfig;
    /**
     * Run the experiment on all questions
     */
    runExperiment(): Promise<ExperimentResult>;
    /**
     * Run a single question through the agent
     */
    private runSingleQuestion;
    /**
     * Check if the predicted answer is correct
     */
    private checkCorrectness;
    /**
     * Save individual question log
     */
    private saveQuestionLog;
    /**
     * Save experiment results
     */
    private saveResults;
    /**
     * Print experiment summary
     */
    private printExperimentSummary;
    /**
     * Mock data creators (for testing without real data files)
     */
    protected createMockGraphData(): GraphData;
    protected createMockQuestions(): QuestionAnswer[];
    /**
     * Get current configuration
     */
    getConfig(): ExperimentConfig;
    /**
     * Update configuration
     */
    updateConfig(updates: Partial<ExperimentConfig>): void;
}
export default ExperimentRunner;
//# sourceMappingURL=experimentRunner.d.ts.map