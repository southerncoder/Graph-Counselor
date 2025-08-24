import { ModelProvider, ModelConfig, ModelResponse } from '../../types/index.js';
import { BaseModelProvider, ProviderConfig } from './baseProvider.js';
export interface ModelProviderStatus {
    provider: ModelProvider;
    available: boolean;
    models: string[];
    error?: string;
}
export declare class ModelProviderFactory {
    private static providers;
    /**
     * Create a model provider instance
     */
    static createProvider(provider: ModelProvider, config: ProviderConfig): BaseModelProvider;
    /**
     * Get or create a cached provider instance
     */
    static getProvider(provider: ModelProvider, config: ProviderConfig): BaseModelProvider;
    /**
     * Check the status of all available providers
     */
    static checkAllProviders(): Promise<ModelProviderStatus[]>;
    /**
     * Auto-detect the best available provider
     * NOTE: This does not include mock provider - production code only
     */
    static autoDetectProvider(): Promise<{
        provider: ModelProvider;
        config: ProviderConfig;
    } | null>;
    /**
     * Clear provider cache
     */
    static clearCache(): void;
}
declare class MockProvider extends BaseModelProvider {
    constructor(config: ProviderConfig);
    generateResponse(prompt: string, modelConfig?: ModelConfig): Promise<ModelResponse>;
}
export { MockProvider };
//# sourceMappingURL=modelProviderFactory.d.ts.map