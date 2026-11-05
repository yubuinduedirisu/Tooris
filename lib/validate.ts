export function requireFields(body: any, fields: string[]): string | null {
  if (!body || typeof body !== "object") return "Body is required";
  for (const f of fields) {
    if (body[f] === undefined || body[f] === null || body[f] === "") {
      return `Field '${f}' is required`;
    }
  }
  return null;
}
