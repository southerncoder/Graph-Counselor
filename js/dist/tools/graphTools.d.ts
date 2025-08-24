/**
 * Core graph operations - TypeScript port of graph_funcs.py
 */
import { GraphData, NodeTextKeys, DatasetName } from '../types/index.js';
export declare class GraphTools {
    private graph;
    private dataset;
    private nodeTextKeys;
    constructor(graph?: GraphData, nodeTextKeys?: NodeTextKeys, dataset?: DatasetName);
    /**
     * Load graph data
     */
    loadGraph(graph: GraphData, nodeTextKeys: NodeTextKeys, dataset?: DatasetName): void;
    /**
     * Get neighbors of a node with specific relation type
     */
    getNeighbors(nodeId: string, relationType: string): string[];
    /**
     * Get degree (count of neighbors) for a specific relation type
     */
    getDegree(nodeId: string, relationType: string): number;
    /**
     * Get feature value(s) for a node
     */
    getFeature(nodeId: string, featureName: string): any;
    /**
     * Get multiple features for multiple nodes (compound operation)
     */
    getFeatures(nodeIds: string[], featureName: string): any[];
    /**
     * Find a node by ID across all node types
     */
    private findNode;
    /**
     * Get node type for a given node ID
     */
    getNodeType(nodeId: string): string | null;
    /**
     * Get text representation of a node (for search/retrieval)
     */
    getNodeText(nodeId: string): string;
    /**
     * Get all nodes of a specific type
     */
    getNodesByType(nodeType: string): string[];
    /**
     * Get all node IDs in the graph
     */
    getAllNodeIds(): string[];
    /**
     * Check if a node exists in the graph
     */
    hasNode(nodeId: string): boolean;
    /**
     * Get statistics about the graph
     */
    getGraphStats(): Record<string, any>;
}
//# sourceMappingURL=graphTools.d.ts.map