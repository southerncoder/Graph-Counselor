import { BaseModelProvider } from './baseProvider.js';
export class OllamaProvider extends BaseModelProvider {
    baseUrl;
    constructor(config) {
        super(config, 'ollama');
        this.baseUrl = config.baseUrl || 'http://localhost:11434';
    }
    async generateResponse(prompt, modelConfig) {
        const mergedConfig = this.mergeConfig(modelConfig);
        return this.retryWithBackoff(async () => {
            const request = {
                model: mergedConfig.model || 'llama2',
                prompt: prompt,
                stream: false,
                options: {
                    temperature: mergedConfig.temperature,
                    top_p: mergedConfig.topP,
                    num_predict: mergedConfig.maxTokens,
                    repeat_penalty: 1.0 + (mergedConfig.frequencyPenalty || 0)
                }
            };
            const response = await fetch(`${this.baseUrl}/api/generate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(request),
                signal: AbortSignal.timeout(mergedConfig.timeout || 60000) // Ollama can be slower
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Ollama API error (${response.status}): ${errorText}`);
            }
            const data = await response.json();
            if (!data.response) {
                throw new Error('No response content from Ollama API');
            }
            // Estimate token usage (Ollama doesn't provide exact counts)
            const estimatedPromptTokens = Math.ceil(prompt.length / 4);
            const estimatedCompletionTokens = Math.ceil(data.response.length / 4);
            const usage = {
                promptTokens: data.prompt_eval_count || estimatedPromptTokens,
                completionTokens: data.eval_count || estimatedCompletionTokens,
                totalTokens: (data.prompt_eval_count || estimatedPromptTokens) + (data.eval_count || estimatedCompletionTokens)
            };
            return this.createModelResponse(data.response, usage);
        });
    }
    // Additional method to check if Ollama is running and list available models
    async listModels() {
        try {
            const response = await fetch(`${this.baseUrl}/api/tags`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
                signal: AbortSignal.timeout(5000)
            });
            if (!response.ok) {
                throw new Error(`Failed to list Ollama models: ${response.status}`);
            }
            const data = await response.json();
            return data.models?.map((model) => model.name) || [];
        }
        catch (error) {
            console.warn('Could not connect to Ollama server:', error);
            return [];
        }
    }
    async isAvailable() {
        try {
            const models = await this.listModels();
            return models.length > 0;
        }
        catch {
            return false;
        }
    }
}
//# sourceMappingURL=ollamaProvider.js.map