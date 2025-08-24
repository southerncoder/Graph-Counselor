/**
 * Data loading utilities for Graph-Counselor
 * Handles loading graph.json and data.json files from dataset directories
 */
import { DatasetName, GraphData, QuestionAnswer, NodeTextKeys } from '../types/index.js';
export interface DataLoaderResult {
    graphData: GraphData;
    questions: QuestionAnswer[];
    nodeTextKeys: NodeTextKeys;
    dataset: DatasetName;
}
export interface DatasetMapping {
    nodeTextKeys: NodeTextKeys;
    description: string;
    version: string;
}
export declare class DataLoader {
    private basePath;
    constructor(basePath?: string);
    /**
     * Load mapping configuration from mapping.json file
     */
    private loadMapping;
    /**
     * Load data for a specific dataset
     */
    loadDataset(dataset: DatasetName, subdataset?: string): Promise<DataLoaderResult>;
    /**
     * Load questions from data.json
     */
    private loadQuestions;
    /**
     * Load graph data from graph.json
     */
    private loadGraphData;
    /**
     * Generate synthetic graph data based on questions
     * This creates a mock graph structure for testing when graph.json is not available
     */
    private generateSyntheticGraph;
    /**
     * Extract entities from question text and create graph nodes
     */
    private extractEntitiesFromQuestion;
    /**
     * Extract paper title from question
     */
    private extractPaperTitle;
    /**
     * Extract author name from question
     */
    private extractAuthorName;
    /**
     * Extract year from question
     */
    private extractYear;
    /**
     * Extract product name from amazon brand questions
     */
    private extractProductName;
    /**
     * Add synthetic relationships between nodes
     */
    private addSyntheticRelationships;
    /**
     * Get list of available datasets by scanning the data directory
     */
    getAvailableDatasets(): DatasetName[];
    /**
     * Check if a dataset exists
     */
    datasetExists(dataset: DatasetName, subdataset?: string): Promise<boolean>;
    /**
     * Get maple subdatasets
     */
    getMapleSubdatasets(): Promise<string[]>;
}
//# sourceMappingURL=dataLoader.d.ts.map