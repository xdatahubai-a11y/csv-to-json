import { describe, it, expect } from "vitest";
import { parseCsvString, convertString } from "../src/converter.js";

describe("parseCsvString", () => {
  it("should parse basic CSV", async () => {
    const csv = "name,age\nAlice,30\nBob,25";
    const result = await parseCsvString(csv);
    expect(result).toEqual([
      { name: "Alice", age: "30" },
      { name: "Bob", age: "25" },
    ]);
  });

  it("should handle empty CSV (headers only)", async () => {
    const csv = "name,age\n";
    const result = await parseCsvString(csv);
    expect(result).toEqual([]);
  });

  it("should handle quoted fields with commas", async () => {
    const csv = 'name,city\nAlice,"New York, NY"';
    const result = await parseCsvString(csv);
    expect(result).toEqual([{ name: "Alice", city: "New York, NY" }]);
  });

  it("should handle custom delimiter", async () => {
    const csv = "name\tage\nAlice\t30";
    const result = await parseCsvString(csv, "\t");
    expect(result).toEqual([{ name: "Alice", age: "30" }]);
  });

  it("should trim whitespace", async () => {
    const csv = "name , age\n Alice , 30 ";
    const result = await parseCsvString(csv);
    expect(result).toEqual([{ name: "Alice", age: "30" }]);
  });

  it("should handle special characters in values", async () => {
    const csv = 'name,note\nAlice,"has ""quotes"" inside"';
    const result = await parseCsvString(csv);
    expect(result).toEqual([{ name: "Alice", note: 'has "quotes" inside' }]);
  });
});

describe("convertString", () => {
  it("should return JSON string and record count", async () => {
    const csv = "name,age\nAlice,30\nBob,25";
    const result = await convertString(csv);
    expect(result.recordCount).toBe(2);
    expect(JSON.parse(result.json)).toHaveLength(2);
  });

  it("should pretty-print when requested", async () => {
    const csv = "name\nAlice";
    const result = await convertString(csv, { pretty: true });
    expect(result.json).toContain("\n");
  });

  it("should produce compact JSON by default", async () => {
    const csv = "name\nAlice";
    const result = await convertString(csv);
    expect(result.json).not.toContain("\n");
  });
});
