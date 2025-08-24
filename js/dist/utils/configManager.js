/**
 * Configuration management for Graph-Counselor experiments
 * TypeScript port of the argument parsing and configuration logic from run.py
 */
import { readFileSync, writeFileSync } from 'fs';
export class ConfigManager {
    config;
    constructor() {
        this.config = this.getDefaultConfig();
    }
    getDefaultConfig() {
        return {
            // Dataset configuration - no hardcoded defaults, must be specified by user
            dataset: '',
            dataPath: '',
            graphPath: '',
            savePath: '',
            savePathFirst: '',
            // Model configuration - no hardcoded defaults, will be auto-detected or set by user
            modelProvider: 'lmstudio', // Default to lmstudio for local development
            modelName: '', // Will be auto-detected from available models
            evalModelName: '', // Will use same as modelName if not specified
            reflectModelName: '', // Will use same as modelName if not specified
            apiUrl: 'http://localhost:1234/v1/completions', // Default LM Studio endpoint
            apiUrl2: 'http://localhost:8030/v1/completions',
            apiUrl3: 'http://localhost:8000/v1/completions',
            // Experiment parameters
            maxSteps: 15,
            maxReflections: 1,
            zeroShot: false,
            reflexionStrategy: 'None',
            compoundStrategy: 'None',
            judgeCorrect: 'groundtruth',
            reflectPrompt: 'base',
            // Embedding configuration
            embedderName: 'sentence-transformers/all-mpnet-base-v2',
            embedCache: true,
            embedCacheDir: '',
            faissGpu: false,
            // Logging
            logsDir: ''
        };
    }
    /**
     * Parse command line arguments and update configuration
     */
    parseArgs(args) {
        const parser = new ArgumentParser();
        // Process arguments
        for (let i = 0; i < args.length; i += 2) {
            const key = args[i]?.replace('--', '');
            const value = args[i + 1];
            if (key && value !== undefined) {
                this.setConfigValue(key, value);
            }
        }
        // Validate configuration
        this.validateConfig();
        // Set derived paths
        this.setDerivedPaths();
        return this.config;
    }
    /**
     * Load configuration from JSON file
     */
    loadFromFile(filePath) {
        try {
            const data = readFileSync(filePath, 'utf8');
            const loadedConfig = JSON.parse(data);
            this.config = { ...this.config, ...loadedConfig };
            return this.config;
        }
        catch (error) {
            console.warn(`Could not load config from ${filePath}, using defaults`);
            return this.config;
        }
    }
    /**
     * Save configuration to JSON file
     */
    saveToFile(filePath) {
        try {
            writeFileSync(filePath, JSON.stringify(this.config, null, 2));
        }
        catch (error) {
            console.error(`Could not save config to ${filePath}:`, error);
            throw error;
        }
    }
    /**
     * Set a configuration value by key
     */
    setConfigValue(key, value) {
        switch (key) {
            case 'dataset':
                if (this.isValidDataset(value)) {
                    this.config.dataset = value;
                }
                break;
            case 'path':
                this.config.dataPath = value;
                this.config.embedCacheDir = value;
                break;
            case 'save_file':
                this.config.savePath = value;
                break;
            case 'save_file_first':
                this.config.savePathFirst = value;
                break;
            case 'llm_version':
                this.config.modelName = value;
                break;
            case 'eval_llm_version':
                this.config.evalModelName = value;
                break;
            case 'reflect_version':
                this.config.reflectModelName = value;
                break;
            case 'openai_api_key':
                this.config.openaiApiKey = value;
                break;
            case 'api_url':
                this.config.apiUrl = value;
                break;
            case 'api_url2':
                this.config.apiUrl2 = value;
                break;
            case 'api_url3':
                this.config.apiUrl3 = value;
                break;
            case 'max_steps':
                this.config.maxSteps = parseInt(value);
                break;
            case 'max_reflect':
                this.config.maxReflections = parseInt(value);
                break;
            case 'zero_shot':
                this.config.zeroShot = value.toLowerCase() === 'true';
                break;
            case 'reflexion_strategy':
                if (this.isValidReflexionStrategy(value)) {
                    this.config.reflexionStrategy = value;
                }
                break;
            case 'compound_strategy':
                if (this.isValidCompoundStrategy(value)) {
                    this.config.compoundStrategy = value;
                }
                break;
            case 'judge_correct':
                if (value === 'llm' || value === 'groundtruth') {
                    this.config.judgeCorrect = value;
                }
                break;
            case 'reflect_prompt':
                if (this.isValidReflectPrompt(value)) {
                    this.config.reflectPrompt = value;
                }
                break;
            case 'embedder_name':
                this.config.embedderName = value;
                break;
            case 'embed_cache':
                this.config.embedCache = value.toLowerCase() === 'true';
                break;
            case 'faiss_gpu':
                this.config.faissGpu = value.toLowerCase() === 'true';
                break;
            case 'ref_dataset':
                if (this.isValidDataset(value)) {
                    this.config.refDataset = value;
                }
                break;
            default:
                console.warn(`Unknown configuration key: ${key}`);
        }
    }
    /**
     * Validate the current configuration
     */
    validateConfig() {
        const requiredPaths = ['dataPath'];
        for (const path of requiredPaths) {
            if (!this.config[path]) {
                throw new Error(`Required configuration missing: ${path}`);
            }
        }
        // Model validation is now dynamic - no hardcoded list
        // Models will be validated against available models from the provider
        if (!this.config.modelName) {
            console.warn('No model specified - will attempt auto-detection from provider');
        }
    }
    /**
     * Set derived paths based on main data path
     */
    setDerivedPaths() {
        if (this.config.dataPath) {
            this.config.graphPath = `${this.config.dataPath}/graph.json`;
            this.config.dataPath = `${this.config.dataPath}/data.json`;
        }
        // Set reference dataset if not specified
        if (!this.config.refDataset) {
            this.config.refDataset = this.config.dataset;
        }
        // Set logs directory
        if (this.config.savePath) {
            const saveDir = this.config.savePath.substring(0, this.config.savePath.lastIndexOf('/'));
            this.config.logsDir = `${saveDir}/logs`;
        }
    }
    /**
     * Validation helpers
     */
    isValidDataset(value) {
        const validDatasets = ['maple', 'amazon', 'biomedical', 'dblp', 'goodreads', 'legal'];
        return validDatasets.includes(value);
    }
    isValidReflexionStrategy(value) {
        const valid = ['None', 'Last_attempt', 'Reflexion', 'Last_attempt_and_Reflexion'];
        return valid.includes(value);
    }
    isValidCompoundStrategy(value) {
        const valid = ['None', 'compound', 'plan_compound', 'plan'];
        return valid.includes(value);
    }
    isValidReflectPrompt(value) {
        const valid = ['base', 'multiple', 'short_multiple'];
        return valid.includes(value);
    }
    /**
     * Get current configuration
     */
    getConfig() {
        return { ...this.config };
    }
    /**
     * Update configuration
     */
    updateConfig(updates) {
        this.config = { ...this.config, ...updates };
        this.validateConfig();
    }
    /**
     * Print configuration summary
     */
    printConfig() {
        console.log('\n📋 Experiment Configuration:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`Dataset: ${this.config.dataset}`);
        console.log(`Model: ${this.config.modelName}`);
        console.log(`Reflection Strategy: ${this.config.reflexionStrategy}`);
        console.log(`Compound Strategy: ${this.config.compoundStrategy}`);
        console.log(`Max Steps: ${this.config.maxSteps}`);
        console.log(`Max Reflections: ${this.config.maxReflections}`);
        console.log(`Zero Shot: ${this.config.zeroShot}`);
        console.log(`Judge Method: ${this.config.judgeCorrect}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    }
}
/**
 * Simple argument parser helper
 */
class ArgumentParser {
    constructor() { }
}
export default ConfigManager;
//# sourceMappingURL=configManager.js.map