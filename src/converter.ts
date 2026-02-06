import { parse } from "csv-parse";
import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";

/** Options for CSV to JSON conversion */
export interface ConvertOptions {
  /** Column delimiter (default: comma) */
  delimiter?: string;
  /** Pretty-print JSON output */
  pretty?: boolean;
}

/** Result of a conversion */
export interface ConvertResult {
  /** The JSON string output */
  json: string;
  /** Number of records parsed */
  recordCount: number;
}

/**
 * Parse CSV content string into an array of record objects.
 * @param csvContent - Raw CSV string
 * @param delimiter - Column delimiter
 * @returns Array of parsed record objects
 */
export function parseCsvString(
  csvContent: string,
  delimiter: string = ","
): Promise<Record<string, string>[]> {
  return new Promise((resolve, reject) => {
    parse(
      csvContent,
      { columns: true, trim: true, delimiter, skip_empty_lines: true },
      (err, records: Record<string, string>[]) => {
        if (err) {
          reject(new Error(`CSV parse error: ${err.message}`));
        } else {
          resolve(records);
        }
      }
    );
  });
}

/**
 * Convert a CSV file to a JSON string.
 * @param filePath - Path to the CSV file
 * @param options - Conversion options
 * @returns Conversion result with JSON string and record count
 */
export async function convertFile(
  filePath: string,
  options: ConvertOptions = {}
): Promise<ConvertResult> {
  const { delimiter = ",", pretty = false } = options;

  const content = await readFile(filePath, "utf-8");
  const records = await parseCsvString(content, delimiter);
  const indent = pretty ? 2 : 0;
  const json = JSON.stringify(records, null, indent);

  return { json, recordCount: records.length };
}

/**
 * Convert a CSV string to a JSON string.
 * @param csvContent - Raw CSV content
 * @param options - Conversion options
 * @returns Conversion result with JSON string and record count
 */
export async function convertString(
  csvContent: string,
  options: ConvertOptions = {}
): Promise<ConvertResult> {
  const { delimiter = ",", pretty = false } = options;

  const records = await parseCsvString(csvContent, delimiter);
  const indent = pretty ? 2 : 0;
  const json = JSON.stringify(records, null, indent);

  return { json, recordCount: records.length };
}
