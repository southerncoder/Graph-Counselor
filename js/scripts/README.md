# Scripts Directory

This directory contains utility scripts and standalone tools.

## Contents

### Evaluation Tools
- `evaluate.js` - Standalone evaluation script for analyzing experiment results
  - Can be run independently of the main CLI
  - Provides metrics calculation and report generation

### Validation Utilities
- `validate-port.js` - Validation script for verifying TypeScript port correctness
  - Compares TypeScript implementation against Python original
  - Validates core functionality and data structures

## Usage

These scripts are designed to be run independently:

```bash
# Run evaluation on results file
node scripts/evaluate.js results.jsonl

# Validate TypeScript port
node scripts/validate-port.js
```

## Purpose

Scripts in this directory serve as:
1. **Standalone Tools**: Can be used without the full CLI interface
2. **Development Utilities**: Help with validation and debugging during development
3. **Integration Helpers**: Support integration with external tools and workflows

## Development Notes

When adding new scripts:
- Keep them self-contained and focused on a single purpose
- Include appropriate error handling and usage instructions
- Document any dependencies or requirements
- Consider whether the functionality should be part of the main CLI instead