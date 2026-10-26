# TOORIS Architecture v2.1 - Stage 1

## Overview
Secure, intelligent, multilingual, offline-capable global learning ecosystem.

## Target Monorepo Structure
tooris/
  apps/web (Next.js 14 - current app/ folder)
  apps/mobile (React Native - future)
  apps/api (NestJS - future)
  packages/shared, ui, validation
  prisma/ (DB + migrations)
  lib/ (helpers)
  docs/ (this folder)
  tests/

## Tech Stack - Stage 1
- TypeScript, Next.js 14 App Router, Tailwind CSS
- PostgreSQL + Prisma ORM
- NextAuth + JWT
- Redis (Stage 2), S3 (Stage 3), Service Worker (Stage 5)

## Core Principles
1. Institution Isolation: School A cannot access School B data
2. Verified Learning: Time-on-page != learning
3. Offline-First: Works with weak internet (Africa-first)
4. Security: Server-side checks for every protected operation

## Stage 1 Acceptance
- npm install works
- npm run dev works
- Docs exist
- .env.example exists, .env NOT committed
