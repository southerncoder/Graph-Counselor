/**
 * Graph action executor - executes parsed actions against the graph
 */
import { GraphToolError } from '../types/index.js';
import { ActionParser } from '../utils/actionParser.js';
export class GraphActionExecutor {
    graphTools;
    retriever;
    constructor(graphTools, retriever) {
        this.graphTools = graphTools;
        this.retriever = retriever;
    }
    /**
     * Execute a single graph action
     */
    async executeAction(action) {
        try {
            switch (action.type) {
                case 'Retrieve':
                    return await this.executeRetrieve(action.args[0]);
                case 'Feature':
                    return await this.executeFeature(action.args[0], action.args[1]);
                case 'Neighbor':
                    return await this.executeNeighbor(action.args[0], action.args[1]);
                case 'Degree':
                    return await this.executeDegree(action.args[0], action.args[1]);
                case 'Finish':
                    return action.args[0];
                default:
                    throw new GraphToolError(`Unknown action type: ${action.type}`, action);
            }
        }
        catch (error) {
            if (error instanceof GraphToolError) {
                throw error;
            }
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new GraphToolError(`Error executing action: ${errorMessage}`, action);
        }
    }
    /**
     * Execute Retrieve action
     */
    async executeRetrieve(query) {
        try {
            const nodeId = await this.retriever.findBestMatch(query);
            return `The ID of this node is ${nodeId}.`;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Failed to retrieve node for query "${query}": ${errorMessage}`);
        }
    }
    /**
     * Execute Feature action (handles both simple and compound)
     */
    async executeFeature(nodeIdOrCompound, featureName) {
        let nodeId;
        // Check if first argument is a compound action
        if (this.isCompoundFunction(nodeIdOrCompound)) {
            nodeId = await this.resolveCompoundFunction(nodeIdOrCompound);
        }
        else {
            nodeId = nodeIdOrCompound;
        }
        try {
            const feature = this.graphTools.getFeature(nodeId, featureName);
            return this.formatFeatureResult(feature);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Failed to get feature "${featureName}" for node "${nodeId}": ${errorMessage}`);
        }
    }
    /**
     * Execute Neighbor action (handles both simple and compound)
     */
    async executeNeighbor(nodeIdOrCompound, relationType) {
        let nodeId;
        // Check if first argument is a compound action
        if (this.isCompoundFunction(nodeIdOrCompound)) {
            nodeId = await this.resolveCompoundFunction(nodeIdOrCompound);
        }
        else {
            nodeId = nodeIdOrCompound;
        }
        try {
            const neighbors = this.graphTools.getNeighbors(nodeId, relationType);
            return JSON.stringify(neighbors);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Failed to get neighbors of type "${relationType}" for node "${nodeId}": ${errorMessage}`);
        }
    }
    /**
     * Execute Degree action (handles both simple and compound)
     */
    async executeDegree(nodeIdOrCompound, relationType) {
        let nodeId;
        // Check if first argument is a compound action
        if (this.isCompoundFunction(nodeIdOrCompound)) {
            nodeId = await this.resolveCompoundFunction(nodeIdOrCompound);
        }
        else {
            nodeId = nodeIdOrCompound;
        }
        try {
            const degree = this.graphTools.getDegree(nodeId, relationType);
            return degree.toString();
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Failed to get degree of type "${relationType}" for node "${nodeId}": ${errorMessage}`);
        }
    }
    /**
     * Execute multiple actions and return combined result
     */
    async executeMultipleActions(actions) {
        const results = [];
        for (const action of actions) {
            const result = await this.executeAction(action);
            results.push(result);
        }
        return results.join(', ');
    }
    /**
     * Check if a string contains a compound function
     */
    isCompoundFunction(str) {
        return str.includes('Retrieve[') || str.includes('Neighbor[') || str.includes('Feature[');
    }
    /**
     * Resolve a compound function to get the actual node ID
     */
    async resolveCompoundFunction(compoundStr) {
        try {
            const action = ActionParser.parseAction(compoundStr);
            const result = await this.executeAction(action);
            // Extract node ID from result
            if (action.type === 'Retrieve') {
                // Result format: "The ID of this node is {nodeId}."
                const match = result.match(/The ID of this node is (.+)\./);
                if (match) {
                    return match[1];
                }
            }
            else if (action.type === 'Neighbor') {
                // Result is JSON array, take first element
                const neighbors = JSON.parse(result);
                if (Array.isArray(neighbors) && neighbors.length > 0) {
                    return neighbors[0];
                }
            }
            throw new Error(`Unable to extract node ID from compound function result: ${result}`);
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Failed to resolve compound function "${compoundStr}": ${errorMessage}`);
        }
    }
    /**
     * Format feature result for display
     */
    formatFeatureResult(feature) {
        if (typeof feature === 'string') {
            return feature;
        }
        else if (typeof feature === 'number') {
            return feature.toString();
        }
        else if (Array.isArray(feature)) {
            return feature.join(', ');
        }
        else if (typeof feature === 'object' && feature !== null) {
            return JSON.stringify(feature);
        }
        else {
            return String(feature);
        }
    }
    /**
     * Handle compound Feature actions with multiple node IDs
     * E.g., Feature[Neighbor[nodeId, relation], featureName]
     */
    async executeCompoundFeature(nodeIds, featureName) {
        try {
            const features = this.graphTools.getFeatures(nodeIds, featureName);
            return features.map(f => this.formatFeatureResult(f)).join(', ');
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            throw new Error(`Failed to get features "${featureName}" for nodes ${JSON.stringify(nodeIds)}: ${errorMessage}`);
        }
    }
    /**
     * Get execution statistics
     */
    getStats() {
        return {
            graphStats: this.graphTools.getGraphStats(),
            retrieverStats: this.retriever.getStats()
        };
    }
}
//# sourceMappingURL=actionExecutor.js.map