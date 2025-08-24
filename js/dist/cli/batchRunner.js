/**
 * Batch Runner - Execute multiple experiments with different configurations
 * Supports parallel execution, progress monitoring, and result aggregation
 */
import * as fs from 'fs';
import * as path from 'path';
import { ExperimentRunner } from '../runner/experimentRunner.js';
import { ConfigManager } from '../utils/configManager.js';
export class BatchRunner {
    batchConfig;
    results = [];
    startTime = 0;
    constructor(batchConfig) {
        this.batchConfig = batchConfig;
    }
    /**
     * Run all experiments in the batch
     */
    async runBatch() {
        console.log(`🚀 Starting batch: ${this.batchConfig.name}`);
        console.log(`📊 Description: ${this.batchConfig.description || 'No description'}`);
        console.log('═'.repeat(60));
        this.startTime = Date.now();
        // Generate all experiment configurations
        const experiments = this.generateExperimentConfigs();
        console.log(`📋 Generated ${experiments.length} experiment configurations`);
        // Create output directory
        if (!fs.existsSync(this.batchConfig.outputDir)) {
            fs.mkdirSync(this.batchConfig.outputDir, { recursive: true });
        }
        // Run experiments
        if (this.batchConfig.parallel) {
            await this.runExperimentsParallel(experiments);
        }
        else {
            await this.runExperimentsSequential(experiments);
        }
        // Generate summary
        const summary = this.generateSummary();
        // Save batch results
        await this.saveBatchResults(summary);
        return summary;
    }
    /**
     * Generate all experiment configurations based on batch config
     */
    generateExperimentConfigs() {
        const experiments = [];
        const configManager = new ConfigManager();
        for (const dataset of this.batchConfig.datasets) {
            for (const model of this.batchConfig.models) {
                for (const provider of this.batchConfig.providers) {
                    // Base config
                    const baseConfigs = [{
                            reflexionStrategy: 'None',
                            compoundStrategy: 'None'
                        }];
                    // Add reflection strategies
                    if (this.batchConfig.strategies.reflection) {
                        for (const reflectionStrategy of this.batchConfig.strategies.reflection) {
                            baseConfigs.push({
                                reflexionStrategy: reflectionStrategy,
                                compoundStrategy: 'None'
                            });
                        }
                    }
                    // Add compound strategies
                    if (this.batchConfig.strategies.compound) {
                        for (const compoundStrategy of this.batchConfig.strategies.compound) {
                            baseConfigs.push({
                                reflexionStrategy: 'None',
                                compoundStrategy: compoundStrategy
                            });
                        }
                    }
                    // Create experiments for each strategy combination
                    for (const strategyConfig of baseConfigs) {
                        const experimentId = `${dataset}-${model}-${provider}-${strategyConfig.reflexionStrategy}-${strategyConfig.compoundStrategy}`;
                        const config = {
                            ...configManager.getConfig(),
                            ...this.batchConfig.commonConfig,
                            dataset: dataset,
                            modelName: model,
                            modelProvider: provider,
                            dataPath: `../data/processed_data/${dataset}`,
                            savePath: path.join(this.batchConfig.outputDir, `${experimentId}.jsonl`),
                            logsDir: path.join(this.batchConfig.outputDir, 'logs', experimentId),
                            reflexionStrategy: strategyConfig.reflexionStrategy,
                            compoundStrategy: strategyConfig.compoundStrategy,
                        };
                        experiments.push({ id: experimentId, config });
                    }
                }
            }
        }
        return experiments;
    }
    /**
     * Run experiments sequentially
     */
    async runExperimentsSequential(experiments) {
        console.log('🔄 Running experiments sequentially...');
        for (let i = 0; i < experiments.length; i++) {
            const { id, config } = experiments[i];
            console.log(`\\n[${i + 1}/${experiments.length}] Running: ${id}`);
            await this.runSingleExperiment(id, config);
            // Progress indicator
            const progress = ((i + 1) / experiments.length * 100).toFixed(1);
            console.log(`Progress: ${progress}%`);
        }
    }
    /**
     * Run experiments in parallel with concurrency limit
     */
    async runExperimentsParallel(experiments) {
        console.log(`🔄 Running experiments in parallel (max ${this.batchConfig.maxConcurrent} concurrent)...`);
        const semaphore = new Array(this.batchConfig.maxConcurrent).fill(null);
        let completedCount = 0;
        const runWithSemaphore = async (experiment, index) => {
            console.log(`\\n[${index + 1}/${experiments.length}] Starting: ${experiment.id}`);
            await this.runSingleExperiment(experiment.id, experiment.config);
            completedCount++;
            const progress = (completedCount / experiments.length * 100).toFixed(1);
            console.log(`[${index + 1}/${experiments.length}] Completed: ${experiment.id} (${progress}%)`);
        };
        // Execute experiments with concurrency control
        const promises = [];
        for (let i = 0; i < experiments.length; i += this.batchConfig.maxConcurrent) {
            const batch = experiments.slice(i, i + this.batchConfig.maxConcurrent);
            const batchPromises = batch.map((exp, batchIndex) => runWithSemaphore(exp, i + batchIndex));
            promises.push(...batchPromises);
            // Wait for this batch to complete before starting the next
            await Promise.all(batchPromises);
        }
    }
    /**
     * Run a single experiment
     */
    async runSingleExperiment(experimentId, config) {
        const startTime = Date.now();
        try {
            // Create logs directory
            if (config.logsDir && !fs.existsSync(config.logsDir)) {
                fs.mkdirSync(config.logsDir, { recursive: true });
            }
            // Run experiment
            const runner = new ExperimentRunner(config);
            await runner.initialize();
            const results = await runner.runExperiment();
            const duration = Date.now() - startTime;
            this.results.push({
                experimentId,
                config,
                success: true,
                accuracy: results.accuracy,
                duration,
                outputFile: config.savePath
            });
            console.log(`✅ ${experimentId} completed - Accuracy: ${(results.accuracy * 100).toFixed(2)}%`);
        }
        catch (error) {
            const duration = Date.now() - startTime;
            this.results.push({
                experimentId,
                config,
                success: false,
                error: error instanceof Error ? error.message : String(error),
                duration,
                outputFile: config.savePath
            });
            console.log(`❌ ${experimentId} failed: ${error}`);
        }
    }
    /**
     * Generate batch summary
     */
    generateSummary() {
        const successful = this.results.filter(r => r.success);
        const failed = this.results.filter(r => !r.success);
        const accuracies = successful.map(r => r.accuracy).filter(a => a !== undefined);
        const averageAccuracy = accuracies.length > 0 ? accuracies.reduce((a, b) => a + b, 0) / accuracies.length : 0;
        const bestExperiment = successful.length > 0
            ? successful.reduce((best, current) => (current.accuracy || 0) > (best.accuracy || 0) ? current : best)
            : null;
        const worstExperiment = successful.length > 0
            ? successful.reduce((worst, current) => (current.accuracy || 1) < (worst.accuracy || 1) ? current : worst)
            : null;
        return {
            totalExperiments: this.results.length,
            successful: successful.length,
            failed: failed.length,
            averageAccuracy,
            bestExperiment,
            worstExperiment,
            results: this.results,
            duration: Date.now() - this.startTime
        };
    }
    /**
     * Save batch results to files
     */
    async saveBatchResults(summary) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        // Save detailed results
        const resultsFile = path.join(this.batchConfig.outputDir, `batch-results-${timestamp}.json`);
        fs.writeFileSync(resultsFile, JSON.stringify(summary, null, 2));
        // Save summary report
        const summaryFile = path.join(this.batchConfig.outputDir, `batch-summary-${timestamp}.txt`);
        const summaryText = this.generateSummaryText(summary);
        fs.writeFileSync(summaryFile, summaryText);
        // Save CSV for analysis
        const csvFile = path.join(this.batchConfig.outputDir, `batch-results-${timestamp}.csv`);
        const csvContent = this.generateCSV(summary);
        fs.writeFileSync(csvFile, csvContent);
        console.log(`\\n📁 Batch results saved:`);
        console.log(`   📊 Detailed: ${resultsFile}`);
        console.log(`   📋 Summary: ${summaryFile}`);
        console.log(`   📈 CSV: ${csvFile}`);
    }
    /**
     * Generate human-readable summary text
     */
    generateSummaryText(summary) {
        const lines = [];
        lines.push(`# Batch Experiment Summary: ${this.batchConfig.name}`);
        lines.push(`Date: ${new Date().toISOString()}`);
        lines.push(`Duration: ${Math.round(summary.duration / 1000)}s`);
        lines.push('');
        lines.push('## Overview');
        lines.push(`Total experiments: ${summary.totalExperiments}`);
        lines.push(`Successful: ${summary.successful}`);
        lines.push(`Failed: ${summary.failed}`);
        lines.push(`Success rate: ${(summary.successful / summary.totalExperiments * 100).toFixed(2)}%`);
        lines.push(`Average accuracy: ${(summary.averageAccuracy * 100).toFixed(2)}%`);
        lines.push('');
        if (summary.bestExperiment) {
            lines.push('## Best Performance');
            lines.push(`Experiment: ${summary.bestExperiment.experimentId}`);
            lines.push(`Accuracy: ${(summary.bestExperiment.accuracy * 100).toFixed(2)}%`);
            lines.push(`Duration: ${Math.round(summary.bestExperiment.duration / 1000)}s`);
            lines.push('');
        }
        if (summary.worstExperiment && summary.successful > 1) {
            lines.push('## Worst Performance');
            lines.push(`Experiment: ${summary.worstExperiment.experimentId}`);
            lines.push(`Accuracy: ${(summary.worstExperiment.accuracy * 100).toFixed(2)}%`);
            lines.push(`Duration: ${Math.round(summary.worstExperiment.duration / 1000)}s`);
            lines.push('');
        }
        // Failed experiments
        const failed = summary.results.filter(r => !r.success);
        if (failed.length > 0) {
            lines.push('## Failed Experiments');
            failed.forEach(result => {
                lines.push(`- ${result.experimentId}: ${result.error}`);
            });
            lines.push('');
        }
        // Results by dataset
        const byDataset = new Map();
        summary.results.forEach(result => {
            const dataset = result.config.dataset;
            if (!byDataset.has(dataset))
                byDataset.set(dataset, []);
            byDataset.get(dataset).push(result);
        });
        lines.push('## Results by Dataset');
        for (const [dataset, results] of byDataset) {
            const successful = results.filter(r => r.success);
            const avgAcc = successful.length > 0
                ? successful.reduce((sum, r) => sum + (r.accuracy || 0), 0) / successful.length
                : 0;
            lines.push(`${dataset}: ${successful.length}/${results.length} successful, avg accuracy: ${(avgAcc * 100).toFixed(2)}%`);
        }
        return lines.join('\\n');
    }
    /**
     * Generate CSV for analysis
     */
    generateCSV(summary) {
        const headers = [
            'experiment_id', 'dataset', 'model', 'provider', 'reflection_strategy',
            'compound_strategy', 'success', 'accuracy', 'duration_ms', 'error'
        ];
        const rows = summary.results.map(result => [
            result.experimentId,
            result.config.dataset,
            result.config.modelName,
            result.config.modelProvider,
            result.config.reflexionStrategy,
            result.config.compoundStrategy,
            result.success,
            result.accuracy || '',
            result.duration,
            result.error || ''
        ]);
        const csvLines = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ];
        return csvLines.join('\\n');
    }
    /**
     * Load batch configuration from file
     */
    static loadBatchConfig(configPath) {
        if (!fs.existsSync(configPath)) {
            throw new Error(`Batch config file not found: ${configPath}`);
        }
        const content = fs.readFileSync(configPath, 'utf-8');
        return JSON.parse(content);
    }
    /**
     * Create a sample batch configuration
     */
    static createSampleBatchConfig() {
        return {
            name: 'Sample Batch Experiment',
            description: 'Test batch processing across multiple configurations',
            datasets: ['amazon', 'dblp'],
            models: ['qwen/qwen3-4b-thinking-2507'], // Updated to use specific LM Studio model
            providers: ['lmstudio'],
            strategies: {
                reflection: ['None', 'Reflexion'],
                compound: ['None', 'compound']
            },
            commonConfig: {
                maxSteps: 15,
                maxReflections: 3,
                judgeCorrect: 'llm',
                zeroShot: false
            },
            outputDir: './batch-results',
            parallel: false,
            maxConcurrent: 2
        };
    }
}
//# sourceMappingURL=batchRunner.js.map