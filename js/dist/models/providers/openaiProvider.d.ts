import { BaseModelProvider, ProviderConfig } from './baseProvider.js';
import { ModelResponse, ModelConfig } from '../../types/index.js';
export interface OpenAIMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}
export interface OpenAIRequest {
    model: string;
    messages: OpenAIMessage[];
    temperature?: number;
    max_tokens?: number;
    top_p?: number;
    frequency_penalty?: number;
    presence_penalty?: number;
    stream?: boolean;
}
export interface OpenAIResponse {
    id: string;
    object: string;
    created: number;
    model: string;
    choices: Array<{
        index: number;
        message: {
            role: string;
            content: string;
        };
        finish_reason: string;
    }>;
    usage: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}
export declare class OpenAIProvider extends BaseModelProvider {
    private baseUrl;
    private apiKey;
    constructor(config: ProviderConfig & {
        apiKey: string;
    });
    generateResponse(prompt: string, modelConfig?: ModelConfig): Promise<ModelResponse>;
}
//# sourceMappingURL=openaiProvider.d.ts.map