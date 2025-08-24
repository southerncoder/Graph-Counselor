/**
 * Few-shot examples for different datasets - TypeScript port of graph_fewshots.py
 */
import { DatasetName } from '../types/index.js';
export declare const SHORT_EXAMPLES: Record<DatasetName, string>;
export declare const PLAN_EXAMPLES: Record<DatasetName, string>;
/**
 * Get examples for a dataset
 */
export declare function getExamples(dataset: DatasetName, type?: 'short' | 'plan'): string;
/**
 * Get examples based on strategy
 */
export declare function getExamplesByStrategy(dataset: DatasetName, strategy: string): string;
//# sourceMappingURL=examples.d.ts.map