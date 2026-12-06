import { describe, it, expect } from "vitest";
import fs from "fs";
describe("Group5 Fix1 Errors", () => {
  it("not-found exists and has 404", () => {
    const s = fs.readFileSync("app/not-found.tsx", "utf8");
    expect(s).toContain("404");
  });
  it("error exists and has retry and no stack leak", () => {
    const s = fs.readFileSync("app/error.tsx", "utf8");
    expect(s).toContain("Try again");
    expect(s).not.toContain("error.stack");
  });
});
