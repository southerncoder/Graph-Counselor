/**
 * Action parsing utilities - TypeScript port of action parsing from GraphAgent.py
 */
import { GraphAction } from '../types/index.js';
export declare class ActionParser {
    /**
     * Parse action string into structured GraphAction
     * Handles both simple and compound actions like:
     * - Retrieve[query]
     * - Feature[nodeId, featureName]
     * - Feature[Retrieve[query], featureName]
     * - Neighbor[nodeId, relationType]
     * - Degree[nodeId, relationType]
     * - Finish[answer]
     */
    static parseAction(actionString: string): GraphAction;
    /**
     * Extract content within brackets for a given action type
     */
    private static extractBracketContent;
    /**
     * Parse Feature action arguments (handles compound functions)
     */
    private static parseFeatureArgs;
    /**
     * Parse Neighbor action arguments (handles compound functions)
     */
    private static parseNeighborArgs;
    /**
     * Parse Degree action arguments (handles compound functions)
     */
    private static parseDegreeArgs;
    /**
     * Split compound function from remainder
     * E.g., "Retrieve[query], featureName" -> { compoundPart: "Retrieve[query]", remainder: "featureName" }
     */
    private static splitCompoundFunction;
    /**
     * Split arguments by commas, respecting nested brackets
     */
    private static splitArguments;
    /**
     * Extract multiple actions from a single line (handles comma-separated actions)
     */
    static parseMultipleActions(actionString: string): GraphAction[];
    /**
     * Split action string by top-level commas
     */
    private static splitActionString;
    /**
     * Check if an action is a compound action
     */
    static isCompoundAction(action: GraphAction): boolean;
    /**
     * Format action for display/logging
     */
    static formatAction(action: GraphAction): string;
}
//# sourceMappingURL=actionParser.d.ts.map