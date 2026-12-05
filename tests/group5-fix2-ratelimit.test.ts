import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group5 Fix2 RateLimit", () => {
  it("rate-limit lib exists", () => {
    expect(fs.existsSync("lib/rate-limit.ts")).toBe(true);
  });
  it("rate-limit has check and limit", () => {
    const s = fs.readFileSync("lib/rate-limit.ts", "utf8");
    expect(s).toContain("checkRateLimit");
    expect(s).toContain("allowed");
  });
});
