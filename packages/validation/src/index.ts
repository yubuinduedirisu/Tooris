import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  institutionId: z.string(),
  role: z.enum(["STUDENT", "TEACHER", "INSTITUTION_ADMIN"])
});
