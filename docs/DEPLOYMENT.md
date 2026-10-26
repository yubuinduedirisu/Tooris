# Deployment - Stage 1

## Local Dev
npm install
cp .env.example .env (fill real values)
npx prisma generate
npx prisma migrate dev
npm run dev -> http://localhost:3000

## Env Separation
- Development: .env (local, NOT committed)
- Example: .env.example (committed)
- Production: Vercel / Railway env vars

## Docker (Future Stage 1)
Dockerfile + docker-compose with postgres + redis

## CI (Future)
- Lint + typecheck + test on push
- Block merge if fails
