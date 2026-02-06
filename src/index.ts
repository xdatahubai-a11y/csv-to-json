#!/usr/bin/env node

import { writeFile } from "node:fs/promises";
import { parseArgs, validateInputFile } from "./cli.js";
import { convertFile } from "./converter.js";

/**
 * Main entry point for the CSV-to-JSON CLI tool.
 */
async function main(): Promise<void> {
  try {
    const options = parseArgs(process.argv);
    validateInputFile(options.input);

    const result = await convertFile(options.input, {
      delimiter: options.delimiter,
      pretty: options.pretty,
    });

    if (options.output) {
      await writeFile(options.output, result.json + "\n", "utf-8");
      process.stderr.write(
        `Converted ${result.recordCount} records to ${options.output}\n`
      );
    } else {
      process.stdout.write(result.json + "\n");
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    process.stderr.write(`Error: ${message}\n`);
    process.exit(1);
  }
}

main();
