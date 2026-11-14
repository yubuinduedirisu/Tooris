export function requireFields(body: any, fields: string[]): string | null {
  if (!body || typeof body !== "object") return "Body is required";
  for (const f of fields) {
    if (body[f] === undefined || body[f] === null || body[f] === "") {
      return `Field '${f}' is required`;
    }
  }
  return null;
}

import { z } from "zod";
export const gatewayVerifySchema = z.object({ code: z.string().min(4).max(32) });
export const gatewayGenerateSchema = z.object({ role: z.string().optional() });
