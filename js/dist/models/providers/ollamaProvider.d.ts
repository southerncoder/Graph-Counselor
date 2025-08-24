import { BaseModelProvider, ProviderConfig } from './baseProvider.js';
import { ModelResponse, ModelConfig } from '../../types/index.js';
export interface OllamaRequest {
    model: string;
    prompt: string;
    stream?: boolean;
    options?: {
        temperature?: number;
        top_p?: number;
        top_k?: number;
        num_predict?: number;
        repeat_penalty?: number;
        seed?: number;
    };
}
export interface OllamaResponse {
    model: string;
    created_at: string;
    response: string;
    done: boolean;
    context?: number[];
    total_duration?: number;
    load_duration?: number;
    prompt_eval_count?: number;
    prompt_eval_duration?: number;
    eval_count?: number;
    eval_duration?: number;
}
export declare class OllamaProvider extends BaseModelProvider {
    private baseUrl;
    constructor(config: ProviderConfig);
    generateResponse(prompt: string, modelConfig?: ModelConfig): Promise<ModelResponse>;
    listModels(): Promise<string[]>;
    isAvailable(): Promise<boolean>;
}
//# sourceMappingURL=ollamaProvider.d.ts.map