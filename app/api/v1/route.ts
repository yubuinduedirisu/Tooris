import { ok, fail } from "@/lib/api-response";
import { requireFields } from "@/lib/validate";

export async function GET() {
  return ok({ version: "v1", message: "TOORIS API v1 is active. Old /api/* routes remain working." });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const err = requireFields(body, ["test"]);
  if (err) return fail(err, 400);
  return ok({ received: body.test });
}
