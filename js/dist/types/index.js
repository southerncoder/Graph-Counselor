/**
 * Core type definitions for the Graph-Counselor system
 */
// Error types
export class GraphToolError extends Error {
    action;
    constructor(message, action) {
        super(message);
        this.action = action;
        this.name = 'GraphToolError';
    }
}
export class ReasoningError extends Error {
    step;
    constructor(message, step) {
        super(message);
        this.step = step;
        this.name = 'ReasoningError';
    }
}
//# sourceMappingURL=index.js.map