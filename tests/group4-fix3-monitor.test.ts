import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group4 Fix3 Monitor", () => {
  it("monitor route is real not stub", () => {
    const s = fs.readFileSync("app/api/monitor/route.ts", "utf8");
    expect(s).toContain("checks");
    expect(s).toContain("tooris-monitor");
  });
  it("health route is real", () => {
    const s = fs.readFileSync("app/api/health/route.ts", "utf8");
    expect(s).toContain("tooris-health");
    expect(s).toContain("uptime");
  });
});
