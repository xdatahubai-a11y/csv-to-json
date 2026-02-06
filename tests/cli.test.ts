import { describe, it, expect } from "vitest";
import { validateInputFile, parseArgs } from "../src/cli.js";

describe("validateInputFile", () => {
  it("should throw for non-existent file", () => {
    expect(() => validateInputFile("/nonexistent/file.csv")).toThrow(
      "Input file not found"
    );
  });

  it("should not throw for existing file", () => {
    expect(() => validateInputFile("package.json")).not.toThrow();
  });
});

describe("parseArgs", () => {
  it("should parse input file argument", () => {
    const opts = parseArgs(["node", "csv2json", "input.csv"]);
    expect(opts.input).toBe("input.csv");
    expect(opts.delimiter).toBe(",");
    expect(opts.pretty).toBe(false);
  });

  it("should parse all options", () => {
    const opts = parseArgs([
      "node", "csv2json", "input.csv",
      "-o", "output.json",
      "-d", "\t",
      "-p",
    ]);
    expect(opts.input).toBe("input.csv");
    expect(opts.output).toBe("output.json");
    expect(opts.delimiter).toBe("\t");
    expect(opts.pretty).toBe(true);
  });
});
