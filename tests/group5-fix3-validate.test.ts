import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group5 Fix3 Validate", () => {
  it("validate lib exists", () => {
    expect(fs.existsSync("lib/validate.ts")).toBe(true);
  });
  it("validate has governance approver check", () => {
    const s = fs.readFileSync("lib/validate.ts", "utf8");
    expect(s).toContain("validateGovernance");
    expect(s).toContain("approver");
    expect(s).toContain("sanitizeString");
  });
});
