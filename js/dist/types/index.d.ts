/**
 * Core type definitions for the Graph-Counselor system
 */
export type DatasetName = 'maple' | 'amazon' | 'biomedical' | 'dblp' | 'goodreads' | 'legal' | 'test';
export interface GraphData {
    [nodeType: string]: {
        [nodeId: string]: {
            [feature: string]: any;
        };
    };
}
export interface QuestionAnswer {
    qid: string;
    question: string;
    answer: string;
}
export interface NodeTextKeys {
    [nodeType: string]: string;
}
export type GraphAction = {
    type: 'Retrieve';
    args: [string];
} | {
    type: 'Feature';
    args: [string, string];
} | {
    type: 'Neighbor';
    args: [string, string];
} | {
    type: 'Degree';
    args: [string, string];
} | {
    type: 'Finish';
    args: [string];
};
export interface ReasoningStep {
    thought: string;
    action: GraphAction;
    observation: string;
}
export interface AgentConfig {
    model: string;
    temperature: number;
    maxTokens: number;
    maxSteps: number;
    maxReflections: number;
    reflexionStrategy: 'None' | 'Last_attempt' | 'Reflexion' | 'Last_attempt_and_Reflexion';
    compoundStrategy: 'None' | 'compound' | 'plan_compound' | 'plan';
    dataset: DatasetName;
}
export type ModelProvider = 'openai' | 'vllm' | 'transformers' | 'ollama' | 'lmstudio' | 'mock';
export interface ModelConfig {
    provider: ModelProvider;
    model: string;
    endpoint?: string;
    apiKey?: string;
    temperature?: number;
    maxTokens?: number;
    topP?: number;
    frequencyPenalty?: number;
    presencePenalty?: number;
}
export interface ModelResponse {
    content: string;
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
    provider: ModelProvider;
    model: string;
    timestamp: string;
}
export interface EmbeddingResult {
    nodeId: string;
    score: number;
    text: string;
}
export interface RetrieverConfig {
    model: string;
    indexPath?: string;
    topK: number;
}
export interface EvaluationResult {
    qid: string;
    question: string;
    predicted: string;
    actual: string;
    correct: boolean;
    steps: number;
    reflections: number;
    reasoning: ReasoningStep[];
}
export interface ReflectionInput {
    question: string;
    reasoning: ReasoningStep[];
    answer: string;
    isCorrect: boolean;
}
export interface ReflectionOutput {
    reflection: string;
    shouldContinue: boolean;
}
export declare class GraphToolError extends Error {
    action: GraphAction;
    constructor(message: string, action: GraphAction);
}
export declare class ReasoningError extends Error {
    step: number;
    constructor(message: string, step: number);
}
export interface ExperimentConfig {
    agent: AgentConfig;
    model: ModelConfig;
    retriever: RetrieverConfig;
    output: {
        logDir: string;
        saveSteps: boolean;
        saveReflections: boolean;
    };
}
export interface LLMConfig {
    model: string;
    apiKey?: string;
    baseUrl?: string;
    maxTokens?: number;
    temperature?: number;
}
export type ReflectionStrategy = 'Last_attempt' | 'Reflexion' | 'Last_attempt_and_Reflexion';
export interface ActionResult {
    success: boolean;
    answer: string;
    scratchpad: string;
    stepCount: number;
    reflections?: string[];
    roundNumber?: number;
}
export interface GraphQuery {
    question: string;
    context: string;
}
export interface GraphExecutionResult {
    success: boolean;
    answer: string;
    reasoning: string;
    actions: GraphAction[];
    metadata: {
        totalSteps: number;
        reflectionRounds?: number;
        dataset: DatasetName;
    };
}
export interface ReflectionData {
    reflections: string[];
    reflectionsStr: string;
    roundNumber: number;
}
//# sourceMappingURL=index.d.ts.map