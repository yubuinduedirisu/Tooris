import { ok, fail } from "@/lib/api-response";
import { hasRole } from "@/lib/permissions";

export async function GET(req: Request) {
  const role = req.headers.get("x-role");
  // This route needs ADMIN or TEACHER
  if (!hasRole(role, ["ADMIN", "TEACHER"])) {
    return fail("Unauthorized: ADMIN or TEACHER role required", 401);
  }
  return ok({ message: "You are authorized", role });
}
