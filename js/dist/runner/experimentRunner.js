/**
 * Main experiment runner - TypeScript port of run.py
 * Orchestrates agent selection, data loading, and experiment execution
 */
import * as fs from 'fs';
import * as path from 'path';
import { GraphAgent } from '../agents/graphAgent.js';
import { GraphReflectAgent } from '../agents/graphReflectAgent.js';
import { GraphTools } from '../tools/graphTools.js';
import { GraphRetriever } from '../tools/retriever.js';
import { GraphActionExecutor } from '../tools/actionExecutor.js';
import { ConfigManager } from '../utils/configManager.js';
import { ModelManager } from '../models/index.js';
import { DataLoader } from '../utils/dataLoader.js';
import { getGraphDefinition, getInstructionTemplate } from '../prompts/templates.js';
import { getExamplesByStrategy } from '../prompts/examples.js';
export class ExperimentRunner {
    config;
    configManager;
    dataLoader;
    graphData;
    questions;
    nodeTextKeys;
    graphTools;
    retriever;
    executor;
    constructor(config) {
        this.configManager = new ConfigManager();
        this.config = config || this.configManager.getConfig();
        this.dataLoader = new DataLoader();
    }
    /**
     * Initialize the experiment by loading data and setting up components
     */
    async initialize() {
        console.log('🚀 Initializing Graph-Counselor Experiment...\n');
        // Load dataset with real data loader
        await this.loadDataset();
        // Setup graph tools and retriever
        this.setupGraphComponents();
        // Create output directories
        this.createOutputDirectories();
        console.log('✅ Initialization complete!\n');
    }
    /**
     * Load dataset using the DataLoader
     */
    async loadDataset() {
        try {
            console.log(`📊 Loading dataset: ${this.config.dataset}`);
            const datasetResult = await this.dataLoader.loadDataset(this.config.dataset);
            this.graphData = datasetResult.graphData;
            this.questions = datasetResult.questions;
            this.nodeTextKeys = datasetResult.nodeTextKeys;
            const nodeCount = Object.values(this.graphData).reduce((total, nodeType) => total + Object.keys(nodeType).length, 0);
            console.log(`   Loaded ${nodeCount} nodes across ${Object.keys(this.graphData).length} node types`);
            console.log(`   Loaded ${this.questions.length} questions`);
        }
        catch (error) {
            console.error(`Failed to load dataset: ${error}`);
            // Fall back to mock data
            console.log('Falling back to mock data...');
            await this.loadGraphData();
            await this.loadQuestions();
        }
    }
    /**
     * Load graph data from file
     */
    async loadGraphData() {
        try {
            console.log(`📊 Loading graph data from: ${this.config.graphPath}`);
            // In a real implementation, this would load from the actual file
            // For now, we'll use a mock structure
            this.graphData = this.createMockGraphData();
            const nodeCount = Object.values(this.graphData).reduce((total, nodeType) => total + Object.keys(nodeType).length, 0);
            console.log(`   Loaded ${nodeCount} nodes across ${Object.keys(this.graphData).length} node types`);
        }
        catch (error) {
            throw new Error(`Failed to load graph data: ${error}`);
        }
    }
    /**
     * Load questions from file
     */
    async loadQuestions() {
        try {
            console.log(`❓ Loading questions from: ${this.config.dataPath}`);
            // In a real implementation, this would load from the actual file
            // For now, we'll use mock questions
            this.questions = this.createMockQuestions();
            console.log(`   Loaded ${this.questions.length} questions`);
        }
        catch (error) {
            throw new Error(`Failed to load questions: ${error}`);
        }
    }
    /**
     * Setup graph tools, retriever, and executor
     */
    setupGraphComponents() {
        console.log('🔧 Setting up graph components...');
        // Create graph tools
        this.graphTools = new GraphTools(this.graphData, this.nodeTextKeys, this.config.dataset);
        // Create retriever
        const retrieverConfig = {
            model: this.config.embedderName,
            topK: 5
        };
        this.retriever = new GraphRetriever(this.graphTools, retrieverConfig);
        // Create action executor
        this.executor = new GraphActionExecutor(this.graphTools, this.retriever);
        console.log('   Graph components ready');
    }
    /**
     * Create output directories
     */
    createOutputDirectories() {
        const dirs = [
            path.dirname(this.config.savePath),
            path.dirname(this.config.savePathFirst),
            this.config.logsDir
        ].filter(dir => dir && dir !== '.');
        for (const dir of dirs) {
            try {
                if (!fs.existsSync(dir)) {
                    fs.mkdirSync(dir, { recursive: true });
                    console.log(`📁 Created directory: ${dir}`);
                }
            }
            catch (error) {
                console.warn(`⚠️  Could not create directory ${dir}:`, error);
            }
        }
    }
    /**
     * Create an agent based on the configuration
     */
    createAgent() {
        const agentConfig = {
            model: this.config.modelName,
            temperature: 0.1,
            maxTokens: 1000,
            maxSteps: this.config.maxSteps,
            maxReflections: this.config.maxReflections,
            reflexionStrategy: this.config.reflexionStrategy,
            compoundStrategy: this.config.compoundStrategy,
            dataset: this.config.dataset
        };
        const modelConfig = {
            provider: this.config.modelProvider,
            model: this.config.modelName,
            endpoint: this.config.apiUrl,
            apiKey: this.config.openaiApiKey,
            temperature: 0.1,
            maxTokens: 1000
        };
        // Create ModelManager from config
        const modelManagerConfig = {
            provider: modelConfig.provider,
            model: modelConfig.model,
            apiKey: modelConfig.apiKey,
            baseUrl: modelConfig.endpoint,
            temperature: modelConfig.temperature,
            maxTokens: modelConfig.maxTokens
        };
        const modelManager = new ModelManager(modelManagerConfig);
        // Get appropriate prompts based on configuration
        const { agentPrompt, graphDefinition, examples } = this.getPromptsForConfig();
        if (this.config.reflexionStrategy !== 'None') {
            // Create reflection agent
            return new GraphReflectAgent(agentConfig, modelManager, this.executor, this.config.dataset);
        }
        else {
            // Create basic agent
            return new GraphAgent(agentConfig, modelManager, this.executor, this.config.dataset, graphDefinition, examples, agentPrompt);
        }
    }
    /**
     * Get appropriate prompts based on configuration
     */
    getPromptsForConfig() {
        let agentPrompt;
        let examples;
        // For now, use basic instruction template as base
        // In a full implementation, we'd have more specific prompt variants
        agentPrompt = getInstructionTemplate('base');
        // Get examples based on strategy
        examples = this.config.zeroShot ?
            '' :
            getExamplesByStrategy(this.config.refDataset || this.config.dataset, this.config.compoundStrategy);
        // Get graph definition
        const graphDefinition = getGraphDefinition(this.config.dataset);
        return { agentPrompt, graphDefinition, examples };
    }
    /**
     * Run the experiment on all questions
     */
    async runExperiment() {
        console.log('🔬 Starting experiment execution...\n');
        this.config = this.configManager.getConfig();
        this.configManager.printConfig();
        const results = [];
        const correctByRound = {};
        let correctCount = 0;
        let incorrectCount = 0;
        let haltedCount = 0;
        // Progress tracking
        console.log(`Processing ${this.questions.length} questions...\n`);
        for (let i = 0; i < this.questions.length; i++) {
            const question = this.questions[i];
            console.log(`\n📝 Question ${i + 1}/${this.questions.length} (ID: ${question.qid})`);
            console.log(`   Q: ${question.question}`);
            console.log(`   Expected: ${question.answer}`);
            try {
                // Create a new agent for each question to ensure clean state
                const agent = this.createAgent();
                // Run the agent on the question
                const result = await this.runSingleQuestion(agent, question);
                results.push(result);
                // Track results
                if (result.correct) {
                    correctCount++;
                    console.log(`   ✅ CORRECT: ${result.predicted}`);
                    // Track correct answers by round for reflection agents
                    if (this.config.reflexionStrategy !== 'None' && result.reflections > 0) {
                        const roundKey = (result.reflections + 1).toString();
                        correctByRound[roundKey] = (correctByRound[roundKey] || 0) + 1;
                    }
                }
                else {
                    if (result.steps >= this.config.maxSteps) {
                        haltedCount++;
                        console.log(`   ⏱️  HALTED: ${result.predicted} (max steps reached)`);
                    }
                    else {
                        incorrectCount++;
                        console.log(`   ❌ INCORRECT: ${result.predicted}`);
                    }
                }
                // Save individual log
                await this.saveQuestionLog(question, result);
            }
            catch (error) {
                console.error(`   💥 ERROR processing question ${question.qid}:`, error);
                haltedCount++;
                // Create error result
                const errorResult = {
                    qid: question.qid,
                    question: question.question,
                    predicted: 'ERROR',
                    actual: question.answer,
                    correct: false,
                    steps: 0,
                    reflections: 0,
                    reasoning: []
                };
                results.push(errorResult);
            }
        }
        // Calculate final statistics
        const accuracy = correctCount / this.questions.length;
        const experimentResult = {
            totalQuestions: this.questions.length,
            correctAnswers: correctCount,
            incorrectAnswers: incorrectCount,
            haltedQuestions: haltedCount,
            correctByRound,
            accuracy,
            results
        };
        // Save results
        await this.saveResults(experimentResult);
        // Print summary
        this.printExperimentSummary(experimentResult);
        return experimentResult;
    }
    /**
     * Run a single question through the agent
     */
    async runSingleQuestion(agent, question) {
        const startTime = Date.now();
        try {
            // Execute the question
            const result = await agent.run(question.question);
            const endTime = Date.now();
            const duration = endTime - startTime;
            // Check correctness
            const correct = this.checkCorrectness(result.answer, question.answer);
            return {
                qid: question.qid,
                question: question.question,
                predicted: result.answer,
                actual: question.answer,
                correct,
                steps: result.reasoning.length,
                reflections: agent instanceof GraphReflectAgent ?
                    agent.getReflectionData().reflections.length : 0,
                reasoning: result.reasoning
            };
        }
        catch (error) {
            throw new Error(`Agent execution failed: ${error}`);
        }
    }
    /**
     * Check if the predicted answer is correct
     */
    checkCorrectness(predicted, actual) {
        if (this.config.judgeCorrect === 'groundtruth') {
            // Simple string comparison (can be enhanced with fuzzy matching)
            return predicted.toLowerCase().trim() === actual.toLowerCase().trim();
        }
        else {
            // LLM-based evaluation (would require additional implementation)
            console.warn('LLM-based evaluation not yet implemented, using groundtruth');
            return predicted.toLowerCase().trim() === actual.toLowerCase().trim();
        }
    }
    /**
     * Save individual question log
     */
    async saveQuestionLog(question, result) {
        if (!this.config.logsDir)
            return;
        const logContent = [
            `Question: ${question.question}`,
            `Ground Truth Answer: ${question.answer}`,
            `Predicted Answer: ${result.predicted}`,
            `Correct: ${result.correct}`,
            `Steps: ${result.steps}`,
            `Reflections: ${result.reflections}`,
            '',
            'Reasoning:',
            ...result.reasoning.map((step, i) => `Step ${i + 1}:\nThought: ${step.thought}\nAction: ${step.action.type}[${step.action.args.join(', ')}]\nObservation: ${step.observation}\n`)
        ].join('\n');
        const logPath = path.join(this.config.logsDir, `${question.qid}.txt`);
        try {
            fs.writeFileSync(logPath, logContent, 'utf8');
        }
        catch (error) {
            console.warn(`Could not save log for ${question.qid}:`, error);
        }
    }
    /**
     * Save experiment results
     */
    async saveResults(experimentResult) {
        // Save main results
        if (this.config.savePath) {
            const mainResults = experimentResult.results.map(r => ({
                question: r.question,
                model_answer: r.predicted,
                gt_answer: r.actual
            }));
            try {
                fs.writeFileSync(this.config.savePath, mainResults.map(r => JSON.stringify(r)).join('\n'), 'utf8');
                console.log(`\n💾 Results saved to: ${this.config.savePath}`);
            }
            catch (error) {
                console.error('Failed to save main results:', error);
            }
        }
        // Save first-round results (for reflection analysis)
        if (this.config.savePathFirst) {
            // This would contain only first-round answers for reflection agents
            // For now, we'll save the same results
            try {
                const firstResults = experimentResult.results.map(r => ({
                    question: r.question,
                    model_answer: r.predicted, // In reflection agents, this would be first attempt
                    gt_answer: r.actual
                }));
                fs.writeFileSync(this.config.savePathFirst, firstResults.map(r => JSON.stringify(r)).join('\n'), 'utf8');
                console.log(`💾 First-round results saved to: ${this.config.savePathFirst}`);
            }
            catch (error) {
                console.error('Failed to save first-round results:', error);
            }
        }
    }
    /**
     * Print experiment summary
     */
    printExperimentSummary(result) {
        console.log('\n🏁 Experiment Complete!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📊 Results Summary:`);
        console.log(`   Total Questions: ${result.totalQuestions}`);
        console.log(`   Correct Answers: ${result.correctAnswers}`);
        console.log(`   Incorrect Answers: ${result.incorrectAnswers}`);
        console.log(`   Halted Questions: ${result.haltedQuestions}`);
        console.log(`   Accuracy: ${(result.accuracy * 100).toFixed(2)}%`);
        if (Object.keys(result.correctByRound).length > 0) {
            console.log('\n🔄 Correct Answers by Reflection Round:');
            for (const [round, count] of Object.entries(result.correctByRound)) {
                console.log(`   Round ${round}: ${count}`);
            }
        }
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    }
    /**
     * Mock data creators (for testing without real data files)
     */
    createMockGraphData() {
        return {
            [this.config.dataset]: {
                'node1': { name: 'Test Node 1', value: 'test_value_1' },
                'node2': { name: 'Test Node 2', value: 'test_value_2' },
                'node3': { name: 'Test Node 3', value: 'test_value_3' }
            }
        };
    }
    createMockQuestions() {
        return [
            {
                qid: 'test_001',
                question: 'What is the name of node1?',
                answer: 'Test Node 1'
            },
            {
                qid: 'test_002',
                question: 'What is the value of node2?',
                answer: 'test_value_2'
            }
        ];
    }
    /**
     * Get current configuration
     */
    getConfig() {
        return this.config;
    }
    /**
     * Update configuration
     */
    updateConfig(updates) {
        this.configManager.updateConfig(updates);
        this.config = this.configManager.getConfig();
    }
}
export default ExperimentRunner;
//# sourceMappingURL=experimentRunner.js.map