/**
 * Graph action executor - executes parsed actions against the graph
 */
import { GraphAction } from '../types/index.js';
import { GraphTools } from './graphTools.js';
import { GraphRetriever } from './retriever.js';
export declare class GraphActionExecutor {
    private graphTools;
    private retriever;
    constructor(graphTools: GraphTools, retriever: GraphRetriever);
    /**
     * Execute a single graph action
     */
    executeAction(action: GraphAction): Promise<string>;
    /**
     * Execute Retrieve action
     */
    private executeRetrieve;
    /**
     * Execute Feature action (handles both simple and compound)
     */
    private executeFeature;
    /**
     * Execute Neighbor action (handles both simple and compound)
     */
    private executeNeighbor;
    /**
     * Execute Degree action (handles both simple and compound)
     */
    private executeDegree;
    /**
     * Execute multiple actions and return combined result
     */
    executeMultipleActions(actions: GraphAction[]): Promise<string>;
    /**
     * Check if a string contains a compound function
     */
    private isCompoundFunction;
    /**
     * Resolve a compound function to get the actual node ID
     */
    private resolveCompoundFunction;
    /**
     * Format feature result for display
     */
    private formatFeatureResult;
    /**
     * Handle compound Feature actions with multiple node IDs
     * E.g., Feature[Neighbor[nodeId, relation], featureName]
     */
    executeCompoundFeature(nodeIds: string[], featureName: string): Promise<string>;
    /**
     * Get execution statistics
     */
    getStats(): Record<string, any>;
}
//# sourceMappingURL=actionExecutor.d.ts.map