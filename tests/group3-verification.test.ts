import { describe, it, expect } from "vitest";
import fs from "fs";
describe("GROUP 3 - 100%", () => {
  it("agents route exists", () => { expect(fs.existsSync("app/api/agents/route.ts")).toBe(true); });
  it("lessons route exists", () => { expect(fs.existsSync("app/api/lessons/route.ts")).toBe(true); });
  it("exams route exists", () => { expect(fs.existsSync("app/api/exams/route.ts")).toBe(true); });
  it("grading exists", () => { expect(fs.existsSync("app/api/grading")).toBe(true); });
  it("ai-lesson exists", () => { expect(fs.existsSync("app/quiz/ai/lesson")).toBe(true); });
  it("agents route exports GET", () => { expect(fs.readFileSync("app/api/agents/route.ts","utf8")).toMatch(/export async function GET/); });
});
