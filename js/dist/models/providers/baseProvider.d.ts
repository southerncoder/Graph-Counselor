import { ModelProvider, ModelResponse, ModelConfig } from '../../types/index.js';
export interface ProviderConfig {
    apiKey?: string;
    baseUrl?: string;
    timeout?: number;
    maxRetries?: number;
    retryDelay?: number;
    model?: string;
    temperature?: number;
    maxTokens?: number;
    topP?: number;
    frequencyPenalty?: number;
    presencePenalty?: number;
}
export declare abstract class BaseModelProvider {
    protected config: ProviderConfig;
    protected providerType: ModelProvider;
    constructor(config: ProviderConfig, providerType: ModelProvider);
    abstract generateResponse(prompt: string, modelConfig?: ModelConfig): Promise<ModelResponse>;
    protected retryWithBackoff<T>(operation: () => Promise<T>, retries?: number): Promise<T>;
    protected delay(ms: number): Promise<void>;
    protected createModelResponse(content: string, usage?: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    }): ModelResponse;
    protected mergeConfig(modelConfig?: ModelConfig): ProviderConfig;
}
//# sourceMappingURL=baseProvider.d.ts.map