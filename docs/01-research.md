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
