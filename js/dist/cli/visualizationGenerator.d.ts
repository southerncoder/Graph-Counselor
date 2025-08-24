/**
 * Visualization utilities for experiment results
 * Generates charts, graphs, and visual reports from experiment data
 */
export interface ExperimentResult {
    experimentId: string;
    dataset: string;
    model: string;
    provider: string;
    reflectionStrategy: string;
    compoundStrategy: string;
    accuracy: number;
    duration: number;
    stepCount?: number;
    questionCount?: number;
}
export interface VisualizationConfig {
    outputDir: string;
    format: 'html' | 'markdown' | 'json';
    includeCharts: boolean;
    includeStatistics: boolean;
    includeComparisons: boolean;
}
export declare class VisualizationGenerator {
    private config;
    constructor(config: VisualizationConfig);
    /**
     * Generate comprehensive visualization report from batch results
     */
    generateReport(resultsFile: string): Promise<string>;
    /**
     * Load experiment results from file
     */
    private loadResults;
    /**
     * Generate report content
     */
    private generateReportContent;
    /**
     * Generate HTML report with charts
     */
    private generateHTMLReport;
    /**
     * Generate Markdown report
     */
    private generateMarkdownReport;
    /**
     * Generate JSON report
     */
    private generateJSONReport;
    /**
     * Calculate overall statistics
     */
    private calculateStatistics;
    /**
     * Generate comparisons
     */
    private generateComparisons;
    /**
     * Group results by a field
     */
    private groupBy;
    /**
     * Get chart data for datasets
     */
    private getDatasetChartData;
    /**
     * Get chart data for strategies
     */
    private getStrategyChartData;
    /**
     * Create default configuration
     */
    static getDefaultConfig(): VisualizationConfig;
}
//# sourceMappingURL=visualizationGenerator.d.ts.map