# Tooris

Education platform — Courses, Exams, AI Tutor, Guardian, Institution, Safety, Offline.

Built with Next.js 14, React 18, Prisma, Neon Postgres, NextAuth.

## Quick Start

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL and secrets
npx prisma db push
npm run seed
npm run dev

Open http://localhost:3000

## Scripts

See package.json - dev, build, start, seed, lint, typecheck, test

## Env Vars

See .env.example

## API

Legacy: /api/... - 46 routes
New: /api/v1/... - see app/api/v1/route.ts
