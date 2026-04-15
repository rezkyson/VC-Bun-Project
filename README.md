# VC Bun Project

Backend API skeleton using Bun + ElysiaJS + Drizzle ORM + MySQL.

## Prerequisites

- Bun installed
- A running MySQL instance

## Setup

1. Install dependencies:

```bash
bun install
```

2. Create `.env` from `.env.example` and set `DATABASE_URL`:

```bash
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DB_NAME"
PORT=3000
```

## Run

Dev (watch mode):

```bash
bun run dev
```

Production-style:

```bash
bun run start
```

## Database (Drizzle)

Generate migrations from `src/db/schema.ts`:

```bash
bun run db:generate
```

Apply migrations to the database:

```bash
bun run db:migrate
```

Optional: open Drizzle Studio:

```bash
bun run db:studio
```
