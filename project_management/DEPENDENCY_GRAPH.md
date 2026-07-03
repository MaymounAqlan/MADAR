# Dependency Graph

## System-Level Dependencies

```mermaid
graph TD
    A[Web App - Next.js] -->|HTTP/REST| B(API Gateway - NestJS)
    B -->|Async/BullMQ| C(AI Engine - FastAPI)
    B -->|HTTP| C
    B --> D[(MongoDB - Primary)]
    B --> E[(PostgreSQL - Vector)]
    B --> F[(Redis - Cache/Queue)]
    C --> E
```

## Monorepo Dependencies

```mermaid
graph TD
    Root[MADAR Monorepo] --> Web[apps/web]
    Root --> API[apps/api]
    Root --> AI[apps/ai]
    
    Web --> Packages[packages/shared-types]
    API --> Packages
```

## Frontend (apps/web) Core Dependencies
- `next` (16.2.10)
- `react` (19.2.4)
- `@mui/material`, `@emotion/react`
- `@radix-ui/react-*` (shadcn primitives)
- `tailwindcss` v4

## Backend (apps/api) Core Dependencies
- `@nestjs/core`, `@nestjs/common`
- `mongoose`
- `bullmq`
- `passport`, `jsonwebtoken`

## AI Engine (apps/ai) Core Dependencies
- `fastapi`, `uvicorn`
- `sentence-transformers` (all-MiniLM-L6-v2)
- `spacy` (en_core_web_lg)
