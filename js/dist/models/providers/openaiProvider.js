import { BaseModelProvider } from './baseProvider.js';
export class OpenAIProvider extends BaseModelProvider {
    baseUrl;
    apiKey;
    constructor(config) {
        super(config, 'openai');
        this.baseUrl = config.baseUrl || 'https://api.openai.com/v1';
        this.apiKey = config.apiKey;
    }
    async generateResponse(prompt, modelConfig) {
        const mergedConfig = this.mergeConfig(modelConfig);
        return this.retryWithBackoff(async () => {
            const request = {
                model: mergedConfig.model || 'gpt-3.5-turbo',
                messages: [
                    { role: 'user', content: prompt }
                ],
                temperature: mergedConfig.temperature,
                max_tokens: mergedConfig.maxTokens,
                top_p: mergedConfig.topP,
                frequency_penalty: mergedConfig.frequencyPenalty,
                presence_penalty: mergedConfig.presencePenalty
            };
            const response = await fetch(`${this.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify(request),
                signal: AbortSignal.timeout(mergedConfig.timeout || 30000)
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`OpenAI API error (${response.status}): ${errorText}`);
            }
            const data = await response.json();
            if (!data.choices || data.choices.length === 0) {
                throw new Error('No response choices from OpenAI API');
            }
            const content = data.choices[0].message.content;
            const usage = {
                promptTokens: data.usage.prompt_tokens,
                completionTokens: data.usage.completion_tokens,
                totalTokens: data.usage.total_tokens
            };
            return this.createModelResponse(content, usage);
        });
    }
}
//# sourceMappingURL=openaiProvider.js.map