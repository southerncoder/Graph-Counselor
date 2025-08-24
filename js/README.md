# Graph-Counselor TypeScript Implementation

A complete TypeScript port of the Graph-Counselor multi-agent reasoning system for knowledge graph exploration.

## 🎯 Overview

This TypeScript implementation provides a fully-featured port of the Python Graph-Counselor system, offering:

- **Multi-Agent Reasoning**: Planning, execution, and reflection agents with iterative self-correction
- **Graph Exploration**: Advanced tools for navigating and querying knowledge graphs
- **Reflection Capabilities**: Self-correcting agents that learn from their mistakes
- **Modular Architecture**: Clean separation of concerns with TypeScript interfaces
- **CLI Interface**: Complete command-line interface for running experiments

## 🏗️ Project Structure

```
├── src/                 # Source code
│   ├── agents/          # Core agent implementations
│   ├── tools/           # Graph manipulation tools
│   ├── prompts/         # Prompt templates and examples
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions and configuration
│   ├── models/          # Model provider integrations
│   ├── evaluation/      # Evaluation and metrics system
│   ├── cli/             # Command-line interface
│   └── runner/          # Experiment orchestration
├── tests/               # All test files and test utilities
├── docs/                # Documentation and project summaries
├── scripts/             # Standalone utility scripts
├── reports/             # Experiment results and evaluation reports
├── debugScripts/        # Debug utilities and troubleshooting tools
├── dist/                # Compiled JavaScript output
└── node_modules/        # Dependencies
```

### Source Code Architecture

```
src/
├── agents/              # Core agent implementations
│   ├── baseAgent.ts     # Base agent with reasoning loop
│   ├── graphAgent.ts    # Main graph exploration agent
│   └── graphReflectAgent.ts  # Reflection-enabled agent
├── tools/               # Graph manipulation tools
│   ├── graphTools.ts    # Graph operations and queries
│   ├── retriever.ts     # Semantic search and retrieval
│   └── actionExecutor.ts # Action parsing and execution
├── prompts/             # Prompt templates and examples
│   ├── templates.ts     # System prompt templates
│   └── examples.ts      # Few-shot learning examples
├── models/              # Model provider integrations
│   └── providers/       # OpenAI, LM Studio, Ollama, vLLM
├── evaluation/          # Evaluation and metrics system
│   ├── metrics.ts       # BLEU, ROUGE, exact match metrics
│   ├── llmEvaluator.ts  # LLM-based evaluation
│   └── evaluator.ts     # Main evaluation orchestrator
├── cli/                 # Command-line interface
│   ├── index.ts         # Main CLI with all commands
│   ├── batchRunner.ts   # Batch experiment execution engine
│   ├── visualizationGenerator.ts # Report and chart generation
│   └── evaluate.ts      # Standalone evaluation CLI
├── types/               # TypeScript type definitions
│   └── index.ts         # Core interfaces and types
├── utils/               # Utility functions
│   ├── configManager.ts # Configuration and CLI parsing
│   ├── dataLoader.ts    # Dataset loading and processing
│   └── providerChecker.ts # Model provider detection
├── runner/              # Experiment orchestration
│   └── experimentRunner.ts  # Main experiment runner
└── main.ts              # Legacy CLI entry point
```

## 🚀 Quick Start

### Installation

```bash
cd js
npm install
```

### Build

```bash
npm run build
```

### Run Experiments

```bash
# Single experiment with CLI
npm run cli experiment -d amazon -m gpt-4 --provider openai

# Create and run batch experiments
npm run cli batch --create-sample batch-config.json
npm run cli batch -c batch-config.json

# Generate visualization reports
npm run cli visualize -f results.jsonl --format html --open

# Run evaluation
npm run cli evaluate -f results.jsonl -m gpt-4 -d amazon
```

### Legacy Direct Execution

```bash
# Direct execution (legacy)
npm start
```

# Run with custom arguments
npm start -- --dataset maple --model gpt-4 --max-steps 10

# Development mode
npm run dev
```

### Configuration Options

```bash
--dataset DATASET              Target dataset (maple, amazon, biomedical, dblp, goodreads, legal)
--model MODEL                  Model name (gpt-4, gpt-3.5-turbo, llama-2-7b, etc.)
--model-provider PROVIDER      Model provider (openai, vllm, huggingface, mock)
--reflexion-strategy STRATEGY  Reflection strategy (None, Reflexion, Last_attempt_and_Reflexion)
--compound-strategy STRATEGY   Compound strategy (None, compound, plan_compound, plan)
--max-steps STEPS             Maximum reasoning steps per question
--max-reflections REFS        Maximum reflection iterations
--zero-shot                   Use zero-shot prompting (no examples)
--judge-correct METHOD        Correctness evaluation method (groundtruth, llm)
--data-path PATH              Path to questions data file
--graph-path PATH             Path to graph data file
--save-path PATH              Output path for results
--logs-dir DIR                Directory for detailed logs
--openai-api-key KEY          OpenAI API key
--api-url URL                 API endpoint URL
```

## 🧪 Testing

### Basic Functionality Test

```bash
node test-cli.js
```

### Reflection System Test

```bash
node test-reflection.js
```

### Sophisticated Reflection Test

```bash
node sophisticated-reflection-test.js
```

## 📊 Agent Types

### GraphAgent
- **Purpose**: Core graph exploration and reasoning
- **Features**: Step-by-step reasoning, graph action execution, answer synthesis
- **Use Case**: Standard question answering over knowledge graphs

### GraphReflectAgent
- **Purpose**: Self-correcting agent with reflection capabilities
- **Features**: Error detection, strategy adjustment, iterative improvement
- **Use Case**: Complex reasoning tasks requiring self-correction

## 🔧 Key Features

### 1. Multi-Strategy Reasoning
- **Base Strategy**: Direct question answering
- **Compound Strategy**: Multi-step compound reasoning
- **Plan Strategy**: Planning-based approach
- **Reflection Strategy**: Self-correcting with reflection

### 2. Graph Operations
- **Retrieve**: Find nodes by name or description
- **Feature**: Extract node attributes and properties
- **Neighbor**: Discover connected nodes and relationships
- **FilterByFeature**: Filter nodes by specific criteria

### 3. Reflection Capabilities
- **Strategy Detection**: Identify reasoning errors
- **Self-Correction**: Adjust approach based on feedback
- **Learning**: Improve performance over iterations

### 4. Model Integration
- **OpenAI**: GPT-3.5, GPT-4 via OpenAI API
- **vLLM**: Local model serving with vLLM
- **HuggingFace**: Transformers integration
- **Mock**: Testing and development mode

## 📁 Data Format

### Questions File (`data.json`)
```json
[
  {
    "qid": "question_001",
    "question": "What is the publication year of paper X?",
    "answer": "2023"
  }
]
```

### Graph File (`graph.json`)
```json
{
  "paper": {
    "paper_001": {
      "title": "Example Paper",
      "year": "2023",
      "venue": "Example Conference"
    }
  }
}
```

## 🎯 Example Usage

### Basic Experiment
```typescript
import { ExperimentRunner } from './runner/experimentRunner.js';

const runner = new ExperimentRunner({
  dataset: 'maple',
  modelName: 'gpt-4',
  reflexionStrategy: 'None',
  maxSteps: 10
});

await runner.initialize();
const results = await runner.runExperiment();
console.log(`Accuracy: ${results.accuracy}`);
```

### Reflection Agent
```typescript
import { GraphReflectAgent } from './agents/graphReflectAgent.js';

const agent = new GraphReflectAgent(agentConfig, modelConfig, executor, 'maple');
const result = await agent.run("What is the publication year of paper X?");
console.log(`Answer: ${result.answer}`);
console.log(`Reflections: ${agent.getReflectionData().reflections.length}`);
```

## 📈 Results and Evaluation

### Output Files
- **Results**: Main experiment results in JSONL format
- **Logs**: Detailed reasoning traces for each question
- **First Results**: First-attempt answers (for reflection analysis)

### Metrics
- **Accuracy**: Percentage of correct answers
- **Steps**: Average reasoning steps per question
- **Reflections**: Number of self-corrections applied
- **Performance by Round**: Accuracy improvement through reflection

## 🔍 Debugging and Development

### Enable Detailed Logging
```bash
npm start -- --logs-dir ./logs --dataset maple
```

### Mock Mode for Testing
```bash
npm start -- --model-provider mock --dataset maple
```

### Development Mode
```bash
npm run dev -- --dataset maple --max-steps 5
```

## � Directory Guide

### `/tests/` - Test Suite
Complete test coverage including integration tests, component tests, and CLI validation. See [tests/README.md](tests/README.md) for detailed information.

### `/docs/` - Documentation
Project documentation, implementation summaries, and historical reports. See [docs/README.md](docs/README.md) for contents overview.

### `/scripts/` - Utility Scripts
Standalone tools and validation scripts. See [scripts/README.md](scripts/README.md) for usage instructions.

### `/reports/` - Experiment Results
Generated experiment results, evaluation reports, and analysis outputs. See [reports/README.md](reports/README.md) for format documentation.

### `/debugScripts/` - Debug Tools
Debug utilities and troubleshooting scripts for development and issue resolution.

## 🚧 Current Status

✅ **Complete Features:**
- Full TypeScript port of Python implementation
- Complete CLI with experiment, configuration, and evaluation commands
- **NEW**: Batch processing system for multi-configuration experiments
- **NEW**: Comprehensive visualization and reporting system
- All datasets supported with dynamic node text key mappings
- LM Studio, OpenAI, Ollama, vLLM provider integrations
- Comprehensive evaluation system (exact match, BLEU, ROUGE, LLM-based)
- Robust test suite with integration and component tests
- Production-ready error handling and configuration management

🔄 **Recently Completed:**
- ✅ **Batch Experiments**: Multi-dataset/model/strategy batch processing with parallel execution
- ✅ **Visualization System**: HTML, Markdown, JSON reports with interactive charts
- ✅ **Advanced Analysis Framework**: Foundation for statistical analysis and comparisons
- ✅ **Enhanced CLI**: Batch, visualization, and analysis commands
- ✅ **Configuration System**: JSON-based configs with CLI overrides
- ✅ **Provider Auto-Detection**: Automatic model provider discovery
- ✅ **Evaluation Metrics**: Complete metrics system with CLI interface
- ✅ **Test Organization**: All tests moved to organized structure

## 🛣️ Future Enhancements

### High Priority
- [ ] **Real-time Monitoring**: Progress bars, ETA estimation, resource tracking
- [ ] **Experiment Templates**: Predefined configurations for common scenarios
- [ ] **Statistical Analysis**: Complete significance testing and advanced analytics
- [ ] **Performance Optimization**: Caching and memory optimization

### Medium Priority  
- [ ] **Web Interface**: Browser-based experiment dashboard
- [ ] **Result Database**: SQLite integration for experiment history
- [ ] **Notification System**: Email/Slack notifications for batch completion
- [ ] **Model Comparison**: Enhanced side-by-side analysis with statistical tests

### Future Exploration
- [ ] **Cloud Integration**: Azure/AWS deployment support
- [ ] **Auto-tuning**: Hyperparameter optimization
- [ ] **Multi-language Support**: Additional programming language ports

## 🤝 Contributing

1. Follow the existing TypeScript patterns and interfaces
2. Add comprehensive tests for new features
3. Update documentation for API changes
4. Ensure compatibility with the Python implementation

## 📚 Related Documentation

- [Main README](../README.md) - Project overview and Python implementation
- [Copilot Instructions](../.github/copilot-instructions.md) - AI agent guidance
- [Python Source](../Graph-Counselor/) - Original implementation reference