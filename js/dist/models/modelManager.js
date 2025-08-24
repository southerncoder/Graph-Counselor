import { ModelProviderFactory } from './providers/index.js';
export class ModelManager {
    provider;
    config;
    constructor(config) {
        this.config = config;
        const providerConfig = {
            apiKey: config.apiKey,
            baseUrl: config.baseUrl,
            model: config.model,
            temperature: config.temperature || 0.7,
            maxTokens: config.maxTokens || 2048,
            topP: config.topP || 1.0,
            frequencyPenalty: config.frequencyPenalty || 0,
            presencePenalty: config.presencePenalty || 0,
            timeout: config.timeout || 30000,
            maxRetries: config.maxRetries || 3,
            retryDelay: config.retryDelay || 1000
        };
        this.provider = ModelProviderFactory.createProvider(config.provider, providerConfig);
    }
    /**
     * Generate a response using the configured model
     */
    async generateResponse(prompt, overrideConfig) {
        try {
            // Merge override config with current config to ensure all required fields are present
            const fullConfig = overrideConfig ? {
                provider: this.config.provider,
                model: this.config.model,
                endpoint: this.config.baseUrl,
                apiKey: this.config.apiKey,
                temperature: this.config.temperature,
                maxTokens: this.config.maxTokens,
                topP: this.config.topP,
                frequencyPenalty: this.config.frequencyPenalty,
                presencePenalty: this.config.presencePenalty,
                ...overrideConfig
            } : undefined;
            return await this.provider.generateResponse(prompt, fullConfig);
        }
        catch (error) {
            console.error(`Model generation failed with ${this.config.provider}:`, error);
            throw error;
        }
    }
    /**
     * Get the current configuration
     */
    getConfig() {
        return { ...this.config };
    }
    /**
     * Update the configuration (creates a new provider if needed)
     */
    updateConfig(newConfig) {
        const updatedConfig = { ...this.config, ...newConfig };
        // If provider changed, create a new provider instance
        if (newConfig.provider && newConfig.provider !== this.config.provider) {
            const providerConfig = {
                apiKey: updatedConfig.apiKey,
                baseUrl: updatedConfig.baseUrl,
                model: updatedConfig.model,
                temperature: updatedConfig.temperature,
                maxTokens: updatedConfig.maxTokens,
                topP: updatedConfig.topP,
                frequencyPenalty: updatedConfig.frequencyPenalty,
                presencePenalty: updatedConfig.presencePenalty,
                timeout: updatedConfig.timeout,
                maxRetries: updatedConfig.maxRetries,
                retryDelay: updatedConfig.retryDelay
            };
            this.provider = ModelProviderFactory.createProvider(updatedConfig.provider, providerConfig);
        }
        this.config = updatedConfig;
    }
    /**
     * Test if the current model configuration is working
     */
    async testConnection() {
        try {
            const testPrompt = "Hello, this is a test. Please respond with 'Connection successful.'";
            const response = await this.generateResponse(testPrompt);
            return {
                success: true,
                response
            };
        }
        catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error'
            };
        }
    }
    /**
     * Get information about the current provider
     */
    getProviderInfo() {
        return {
            provider: this.config.provider,
            model: this.config.model,
            endpoint: this.config.baseUrl
        };
    }
    /**
     * Static method to create a model manager with auto-detected provider
     */
    static async createWithAutoDetection() {
        try {
            const detected = await ModelProviderFactory.autoDetectProvider();
            if (!detected) {
                console.warn('No available model providers detected');
                return null;
            }
            console.log(`Auto-detected provider: ${detected.provider} with model: ${detected.config.model}`);
            const config = {
                provider: detected.provider,
                model: detected.config.model || 'default',
                apiKey: detected.config.apiKey,
                baseUrl: detected.config.baseUrl
            };
            return new ModelManager(config);
        }
        catch (error) {
            console.error('Failed to auto-detect model provider:', error);
            return null;
        }
    }
    /**
     * Static method to check all available providers
     */
    static async checkAvailableProviders() {
        return ModelProviderFactory.checkAllProviders();
    }
    /**
     * Static method to create from environment variables
     */
    static createFromEnv() {
        // Try to read from environment variables
        const provider = process.env.MODEL_PROVIDER || 'openai';
        const model = process.env.MODEL_NAME || 'gpt-3.5-turbo';
        const apiKey = process.env.OPENAI_API_KEY || process.env.API_KEY;
        const baseUrl = process.env.MODEL_BASE_URL;
        if (provider === 'openai' && !apiKey) {
            console.warn('OpenAI provider selected but no API key found in environment');
            return null;
        }
        const config = {
            provider,
            model,
            apiKey,
            baseUrl,
            temperature: process.env.MODEL_TEMPERATURE ? parseFloat(process.env.MODEL_TEMPERATURE) : 0.7,
            maxTokens: process.env.MODEL_MAX_TOKENS ? parseInt(process.env.MODEL_MAX_TOKENS) : 2048
        };
        try {
            return new ModelManager(config);
        }
        catch (error) {
            console.error('Failed to create model manager from environment:', error);
            return null;
        }
    }
}
//# sourceMappingURL=modelManager.js.map