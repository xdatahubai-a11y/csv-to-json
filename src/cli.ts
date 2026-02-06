import { Command } from "commander";
import { existsSync } from "node:fs";

/** Parsed CLI options */
export interface CliOptions {
  /** Input file path */
  input: string;
  /** Output file path (undefined = stdout) */
  output?: string;
  /** Column delimiter */
  delimiter: string;
  /** Pretty-print JSON */
  pretty: boolean;
}

/**
 * Validate that the input file exists.
 * @param filePath - Path to validate
 * @throws Error if file does not exist
 */
export function validateInputFile(filePath: string): void {
  if (!existsSync(filePath)) {
    throw new Error(`Input file not found: ${filePath}`);
  }
}

/**
 * Create and configure the CLI program.
 * @returns Configured Commander program
 */
export function createProgram(): Command {
  const program = new Command();

  program
    .name("csv2json")
    .description("Convert CSV files to JSON")
    .version("1.0.0")
    .argument("<input>", "Path to the CSV input file")
    .option("-o, --output <path>", "Output file path (default: stdout)")
    .option("-d, --delimiter <char>", "Column delimiter", ",")
    .option("-p, --pretty", "Pretty-print JSON output", false);

  return program;
}

/**
 * Parse CLI arguments and return validated options.
 * @param argv - Process arguments array
 * @returns Validated CLI options
 */
export function parseArgs(argv: string[]): CliOptions {
  const program = createProgram();
  program.parse(argv);

  const input = program.args[0];
  if (!input) {
    throw new Error("Input file argument is required");
  }

  const opts = program.opts<{
    output?: string;
    delimiter: string;
    pretty: boolean;
  }>();

  return {
    input,
    output: opts.output,
    delimiter: opts.delimiter,
    pretty: opts.pretty,
  };
}
