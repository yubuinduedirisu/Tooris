import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group5 Fix5 SEO", () => {
  it("sitemap and robots exist", () => {
    expect(fs.existsSync("app/sitemap.ts")).toBe(true);
    expect(fs.existsSync("app/robots.ts")).toBe(true);
  });
  it("layout has metadata", () => {
    const s = fs.readFileSync("app/layout.tsx", "utf8");
    expect(s).toContain("metadata");
  });
});
