import { describe, it, expect } from 'vitest';
const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';
async function req(path: string, opts: any = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) }
  });
  return { status: res.status };
}
describe('STAGE 2 - BLOCKED FOR COMPLETE', () => {
  it('B1: /api/courses without token must be 401 NOT 302 redirect', async () => {
    const r = await req('/api/courses');
    expect(r.status).toBe(401);
  });
});
