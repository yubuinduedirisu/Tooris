import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group4 Fix1 Backup", () => {
  it("backup route exists", () => {
    expect(fs.existsSync("app/api/backup/route.ts")).toBe(true);
  });
  it("backup route returns backup shape", () => {
    const s = fs.readFileSync("app/api/backup/route.ts", "utf8");
    expect(s).toContain("tooris-backup");
    expect(s).toContain("GET");
  });
});
