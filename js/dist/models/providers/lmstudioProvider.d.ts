import { BaseModelProvider, ProviderConfig } from './baseProvider.js';
import { ModelResponse, ModelConfig } from '../../types/index.js';
export interface LMStudioMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}
export interface LMStudioRequest {
    model: string;
    messages: LMStudioMessage[];
    temperature?: number;
    max_tokens?: number;
    top_p?: number;
    frequency_penalty?: number;
    presence_penalty?: number;
    stream?: boolean;
    stop?: string[];
}
export interface LMStudioResponse {
    id: string;
    object: string;
    created: number;
    model: string;
    choices: Array<{
        index: number;
        message: {
            role: string;
            content: string;
            reasoning_content?: string;
            tool_calls?: any[];
        };
        finish_reason: string;
        logprobs?: any;
    }>;
    usage: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
    stats?: any;
    system_fingerprint?: string;
}
export interface LMStudioModelsResponse {
    object: string;
    data: Array<{
        id: string;
        object: string;
        created: number;
        owned_by: string;
    }>;
}
export declare class LMStudioProvider extends BaseModelProvider {
    private baseUrl;
    constructor(config: ProviderConfig);
    generateResponse(prompt: string, modelConfig?: ModelConfig): Promise<ModelResponse>;
    listModels(): Promise<string[]>;
    isAvailable(): Promise<boolean>;
    getServerStatus(): Promise<{
        available: boolean;
        models: string[];
        version?: string;
    }>;
}
//# sourceMappingURL=lmstudioProvider.d.ts.map