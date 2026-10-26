# TOORIS - Global Learning Ecosystem

> Secure, intelligent, multilingual, offline-capable education platform.

**Date:** 26 Oct 2026 | **Stage:** 1 Foundation Patch

## Tech Stack (Stage 1.3)
- Next.js 14 + TypeScript
- Node.js + Prisma
- PostgreSQL + Redis
- S3 Storage
- Docker

## Quick Start (Stage 1.8)

```bash
git clone <repo>
cd tooris
cp .env.example .env
# Edit .env with real values

# With Docker (recommended)
docker-compose up -d

# Without Docker
npm install
npx prisma migrate dev
npx prisma generate
npm run dev
