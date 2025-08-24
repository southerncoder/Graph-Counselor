import { BaseModelProvider, ProviderConfig } from './baseProvider.js';
import { ModelResponse, ModelConfig } from '../../types/index.js';
export interface VLLMRequest {
    model: string;
    prompt: string;
    max_tokens?: number;
    temperature?: number;
    top_p?: number;
    frequency_penalty?: number;
    presence_penalty?: number;
    stop?: string[];
    stream?: boolean;
    logprobs?: number;
    echo?: boolean;
}
export interface VLLMResponse {
    id: string;
    object: string;
    created: number;
    model: string;
    choices: Array<{
        index: number;
        text: string;
        logprobs?: any;
        finish_reason: string;
    }>;
    usage: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}
export interface VLLMModelsResponse {
    object: string;
    data: Array<{
        id: string;
        object: string;
        created: number;
        owned_by: string;
    }>;
}
export declare class VLLMProvider extends BaseModelProvider {
    private baseUrl;
    constructor(config: ProviderConfig);
    generateResponse(prompt: string, modelConfig?: ModelConfig): Promise<ModelResponse>;
    listModels(): Promise<string[]>;
    isAvailable(): Promise<boolean>;
    getServerHealth(): Promise<{
        healthy: boolean;
        models: string[];
        version?: string;
    }>;
}
//# sourceMappingURL=vllmProvider.d.ts.map