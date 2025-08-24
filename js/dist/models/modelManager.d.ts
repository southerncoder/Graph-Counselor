import { ModelProvider, ModelConfig, ModelResponse } from '../types/index.js';
import { ModelProviderStatus } from './providers/index.js';
export interface ModelManagerConfig {
    provider: ModelProvider;
    model: string;
    apiKey?: string;
    baseUrl?: string;
    temperature?: number;
    maxTokens?: number;
    topP?: number;
    frequencyPenalty?: number;
    presencePenalty?: number;
    timeout?: number;
    maxRetries?: number;
    retryDelay?: number;
}
export declare class ModelManager {
    private provider;
    private config;
    constructor(config: ModelManagerConfig);
    /**
     * Generate a response using the configured model
     */
    generateResponse(prompt: string, overrideConfig?: Partial<ModelConfig>): Promise<ModelResponse>;
    /**
     * Get the current configuration
     */
    getConfig(): ModelManagerConfig;
    /**
     * Update the configuration (creates a new provider if needed)
     */
    updateConfig(newConfig: Partial<ModelManagerConfig>): void;
    /**
     * Test if the current model configuration is working
     */
    testConnection(): Promise<{
        success: boolean;
        error?: string;
        response?: ModelResponse;
    }>;
    /**
     * Get information about the current provider
     */
    getProviderInfo(): {
        provider: ModelProvider;
        model: string;
        endpoint?: string;
    };
    /**
     * Static method to create a model manager with auto-detected provider
     */
    static createWithAutoDetection(): Promise<ModelManager | null>;
    /**
     * Static method to check all available providers
     */
    static checkAvailableProviders(): Promise<ModelProviderStatus[]>;
    /**
     * Static method to create from environment variables
     */
    static createFromEnv(): ModelManager | null;
}
//# sourceMappingURL=modelManager.d.ts.map