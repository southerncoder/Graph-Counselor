export class BaseModelProvider {
    config;
    providerType;
    constructor(config, providerType) {
        this.config = {
            timeout: 30000,
            maxRetries: 3,
            retryDelay: 1000,
            temperature: 0.7,
            maxTokens: 2048,
            topP: 1.0,
            frequencyPenalty: 0,
            presencePenalty: 0,
            ...config
        };
        this.providerType = providerType;
    }
    async retryWithBackoff(operation, retries = this.config.maxRetries || 3) {
        try {
            return await operation();
        }
        catch (error) {
            if (retries <= 0) {
                throw error;
            }
            console.warn(`Operation failed, retrying in ${this.config.retryDelay}ms. Retries left: ${retries - 1}`);
            await this.delay(this.config.retryDelay || 1000);
            return this.retryWithBackoff(operation, retries - 1);
        }
    }
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    createModelResponse(content, usage) {
        return {
            content,
            usage: usage || { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
            provider: this.providerType,
            model: this.config.model || 'unknown',
            timestamp: new Date().toISOString()
        };
    }
    mergeConfig(modelConfig) {
        return {
            ...this.config,
            ...modelConfig
        };
    }
}
//# sourceMappingURL=baseProvider.js.map