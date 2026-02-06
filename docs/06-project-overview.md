# Project Overview

# Research Report

## Executive Summary

Building a CSV-to-JSON CLI tool in Node.js/TypeScript. Evaluated parsing libraries (csv-parse, papaparse, fast-csv) and CLI frameworks (commander, yargs). csv-parse is the best choice for Node.js: streaming support, mature, well-typed. Commander is lighter and simpler than yargs for this use case.

## Recommendations

- Use csv-parse for CSV parsing — native streaming, robust RFC 4180 compliance, good TypeScript types
- Use commander for CLI — simple API, auto-generated help, widely adopted
- Support streaming for large files via csv-parse's stream API
- Handle BOM markers, various delimiters, quoted fields with embedded newlines
- Support output to stdout or file via -o flag

## Key Decisions

| Topic | Decision | Rationale |
|---|---|---|
| CSV parsing library | csv-parse | Native Node.js streaming, RFC 4180 compliant, excellent TypeScript support, 40M+ weekly downloads |
| CLI framework | commander | Lightweight, simple API, auto help generation, most popular CLI framework for Node.js |
| Processing strategy | Streaming with in-memory fallback for small files | Streaming handles large files without memory issues; simple in-memory approach fine for typical use |

## Next Steps

- Design project architecture and file structure
- Define CLI interface (flags, options, arguments)
- Implement core converter with streaming support
- Add comprehensive error handling for malformed CSV


---

# Architecture Document

## Summary

CSV-to-JSON CLI tool using commander + csv-parse. Clean separation: CLI layer handles args, converter handles parsing, index wires them together. Streaming-first approach for memory efficiency.

## Architecture Decisions

### ADR-1: Project structure

**Context:** Clean separation of concerns, each file under 200 lines

**Decision:** src/index.ts (entry), src/cli.ts (arg parsing), src/converter.ts (CSV logic)

**Rationale:** Clean separation of concerns, each file under 200 lines

**Alternatives considered:**

- Single file
- Monorepo with multiple packages

### ADR-2: CLI interface

**Context:** Simple positional arg for input, optional flags for customization

**Decision:** csv2json <input> [-o output] [-d delimiter] [--pretty]

**Rationale:** Simple positional arg for input, optional flags for customization

**Alternatives considered:**

- Subcommand-based
- Pipe-only stdin/stdout

### ADR-3: Output handling

**Context:** Unix philosophy: composable with pipes, but file output for convenience

**Decision:** Default to stdout, optional -o flag for file output

**Rationale:** Unix philosophy: composable with pipes, but file output for convenience

**Alternatives considered:**

- Always write to file
- Interactive prompts

### ADR-4: Error handling

**Context:** CLI tools should exit with non-zero on error for scripting

**Decision:** Typed errors with meaningful messages, process.exit(1) on failure

**Rationale:** CLI tools should exit with non-zero on error for scripting

**Alternatives considered:**

- Throw and let Node crash
- Return error codes

## File Structure

```
src/index.ts
src/cli.ts
src/converter.ts
tests/converter.test.ts
tests/cli.test.ts
tsconfig.json
package.json
test.csv
```

## Next Steps

- Initialize project and install dependencies
- Implement converter.ts with csv-parse streaming
- Implement cli.ts with commander setup
- Wire together in index.ts
- Write tests with vitest


---

## Getting Started

See individual sections above for setup instructions.
