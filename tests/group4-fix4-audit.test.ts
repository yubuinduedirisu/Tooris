import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group4 Fix4 Server Audit", () => {
  it("server audit route exists", () => {
    expect(fs.existsSync("app/api/audit/route.ts")).toBe(true);
  });
  it("server audit has POST and does not use localStorage", () => {
    const s = fs.readFileSync("app/api/audit/route.ts", "utf8");
    expect(s).toContain("POST");
    expect(s).toContain("tooris-audit-server");
    expect(s).not.toContain("localStorage");
  });
  it("old lib audit still exists - no delete", () => {
    expect(fs.existsSync("lib/audit.ts")).toBe(true);
  });
});
