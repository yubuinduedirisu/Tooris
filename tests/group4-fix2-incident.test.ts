import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group4 Fix2 Incident", () => {
  it("incident route exists", () => {
    expect(fs.existsSync("app/api/incident/route.ts")).toBe(true);
  });
  it("incident route has GET and POST", () => {
    const s = fs.readFileSync("app/api/incident/route.ts", "utf8");
    expect(s).toContain("GET");
    expect(s).toContain("POST");
    expect(s).toContain("tooris-incident");
  });
});
