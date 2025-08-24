/**
 * Configuration management for Graph-Counselor experiments
 * TypeScript port of the argument parsing and configuration logic from run.py
 */
import { DatasetName, ModelProvider } from '../types/index.js';
export interface ExperimentConfig {
    dataset: DatasetName;
    dataPath: string;
    graphPath: string;
    savePath: string;
    savePathFirst: string;
    modelProvider: ModelProvider;
    modelName: string;
    evalModelName: string;
    reflectModelName: string;
    apiUrl?: string;
    apiUrl2?: string;
    apiUrl3?: string;
    openaiApiKey?: string;
    maxSteps: number;
    maxReflections: number;
    zeroShot: boolean;
    reflexionStrategy: 'None' | 'Last_attempt' | 'Reflexion' | 'Last_attempt_and_Reflexion';
    compoundStrategy: 'None' | 'compound' | 'plan_compound' | 'plan';
    judgeCorrect: 'llm' | 'groundtruth';
    reflectPrompt: 'base' | 'multiple' | 'short_multiple';
    embedderName: string;
    embedCache: boolean;
    embedCacheDir: string;
    faissGpu: boolean;
    refDataset?: DatasetName;
    logsDir: string;
}
export declare class ConfigManager {
    private config;
    constructor();
    private getDefaultConfig;
    /**
     * Parse command line arguments and update configuration
     */
    parseArgs(args: string[]): ExperimentConfig;
    /**
     * Load configuration from JSON file
     */
    loadFromFile(filePath: string): ExperimentConfig;
    /**
     * Save configuration to JSON file
     */
    saveToFile(filePath: string): void;
    /**
     * Set a configuration value by key
     */
    private setConfigValue;
    /**
     * Validate the current configuration
     */
    private validateConfig;
    /**
     * Set derived paths based on main data path
     */
    private setDerivedPaths;
    /**
     * Validation helpers
     */
    private isValidDataset;
    private isValidReflexionStrategy;
    private isValidCompoundStrategy;
    private isValidReflectPrompt;
    /**
     * Get current configuration
     */
    getConfig(): ExperimentConfig;
    /**
     * Update configuration
     */
    updateConfig(updates: Partial<ExperimentConfig>): void;
    /**
     * Print configuration summary
     */
    printConfig(): void;
}
export default ConfigManager;
//# sourceMappingURL=configManager.d.ts.map