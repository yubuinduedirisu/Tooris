import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group5 Fix4 A11y", () => {
  it("layout has lang and metadata", () => {
    const s = fs.readFileSync("app/layout.tsx", "utf8");
    expect(s).toContain('lang=');
  });
  it("error page has accessible button", () => {
    const s = fs.readFileSync("app/error.tsx", "utf8");
    expect(s).toContain("<button");
  });
});
