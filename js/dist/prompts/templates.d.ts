/**
 * Graph prompts and templates - TypeScript port of graph_prompts.py
 */
import { DatasetName } from '../types/index.js';
/**
 * Graph definitions for different datasets
 */
export declare const GRAPH_DEFINITIONS: Record<DatasetName, string>;
/**
 * Instruction templates for different reasoning strategies
 */
export declare const INSTRUCTION_TEMPLATES: {
    base: string;
    compound: string;
    planning: string;
};
/**
 * Reflection prompts for self-correction
 */
export declare const REFLECTION_PROMPTS: {
    base: string;
    multiple: string;
    short_multiple: string;
};
/**
 * Format a prompt template with variables
 */
export declare function formatPrompt(template: string, variables: Record<string, string>): string;
/**
 * Get graph definition for dataset
 */
export declare function getGraphDefinition(dataset: DatasetName): string;
/**
 * Get instruction template
 */
export declare function getInstructionTemplate(strategy: string): string;
/**
 * Get reflection prompt template
 */
export declare function getReflectionPrompt(type: string): string;
/**
 * Build full instruction for agent
 */
export declare function buildInstruction(dataset: DatasetName, strategy?: string): string;
//# sourceMappingURL=templates.d.ts.map