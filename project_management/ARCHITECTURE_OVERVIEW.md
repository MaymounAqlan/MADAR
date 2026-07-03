# MADAR Architecture Overview

## Executive Summary
MADAR (Guidance/Career Compass) is an Enterprise Academic Intelligence Platform. It bridges the gap between academic education and labor market requirements through AI-powered skill analysis, intelligent job matching, and data-driven career guidance.

## Target Architecture Stack
- **Frontend**: Next.js 15 + React 19 + TypeScript (App Router, Tailwind CSS 4)
- **Backend API**: NestJS + TypeScript (Modular architecture)
- **Database**: MongoDB + Mongoose (Document model)
- **AI Engine**: Python + FastAPI + Transformers (Isolated AI layer)
- **Vector Store**: PostgreSQL + pgvector (Embedding similarity search)
- **Cache**: Redis
- **Message Queue**: BullMQ (Redis)

## Monorepo Structure
The codebase uses a `pnpm` monorepo workspace for clear separation of concerns:
- `apps/web`: The Next.js frontend application.
- `apps/api`: The NestJS backend application.
- `apps/ai`: The FastAPI Python service for AI embeddings and NLP processing.
- `packages/`: Shared libraries and types (future extraction).
- `project_management/`: Centralized documentation and tracking.

## Deployment Architecture
- Deployed via Docker + Docker Compose.
- Cloudflare CDN / WAF at the edge.
- Load Balancer (Nginx/ALB) routing traffic between Next.js (port 3000), NestJS API (port 3001), and FastAPI (port 8000).

This architecture implements Clean Architecture, SOLID principles, and a Feature-Based approach to UI/UX and API design.
