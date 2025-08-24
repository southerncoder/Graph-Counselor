/**
 * Graph node retriever using embeddings - TypeScript port of retriever.py
 */
import { EmbeddingResult, RetrieverConfig } from '../types/index.js';
import { GraphTools } from './graphTools.js';
export declare class GraphRetriever {
    private graphTools;
    private config;
    private embedder;
    private nodeEmbeddings;
    private isInitialized;
    constructor(graphTools: GraphTools, config: RetrieverConfig);
    /**
     * Initialize the embedder and compute node embeddings
     */
    initialize(): Promise<void>;
    /**
     * Compute embeddings for all nodes in the graph
     */
    private computeNodeEmbeddings;
    /**
     * Retrieve most similar nodes to a query
     */
    retrieve(query: string, topK?: number): Promise<EmbeddingResult[]>;
    /**
     * Find the best matching node for a query (returns single node ID)
     */
    findBestMatch(query: string): Promise<string>;
    /**
     * Compute cosine similarity between two vectors
     */
    private cosineSimilarity;
    /**
     * Save embeddings to disk (for caching)
     */
    saveEmbeddings(filePath: string): Promise<void>;
    /**
     * Load embeddings from disk
     */
    loadEmbeddings(filePath: string): Promise<void>;
    /**
     * Get retriever statistics
     */
    getStats(): Record<string, any>;
}
//# sourceMappingURL=retriever.d.ts.map