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
