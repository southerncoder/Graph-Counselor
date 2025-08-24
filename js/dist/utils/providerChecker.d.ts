/**
 * Utility to check provider availability and provide fallbacks
 */
export interface ProviderStatus {
    available: boolean;
    provider: string;
    endpoint?: string;
    error?: string;
    models?: string[];
}
export declare class ProviderChecker {
    /**
     * Check if LM Studio is running and available
     */
    static checkLMStudio(baseUrl?: string): Promise<ProviderStatus>;
    /**
     * Check multiple providers in order of preference and return the first available
     * NOTE: Mock provider is only used in test environments when LM Studio explicitly fails
     */
    static getAvailableProvider(preferences?: string[], forceEnableTestMode?: boolean): Promise<ProviderStatus>;
    /**
     * Create a mock provider for testing ONLY
     * This should only be used in test files, never in production code
     */
    static createMockProvider(): {
        generateResponse(prompt: string): Promise<{
            content: string;
            finishReason: string;
            usage: {
                promptTokens: number;
                completionTokens: number;
                totalTokens: number;
            };
        }>;
        getStatus(): Promise<{
            available: boolean;
            provider: string;
        }>;
    };
    /**
     * Print status information with appropriate warnings
     */
    static printProviderStatus(status: ProviderStatus): void;
}
//# sourceMappingURL=providerChecker.d.ts.map