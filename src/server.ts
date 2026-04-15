import { Elysia } from "elysia";
import { sql } from "drizzle-orm";

import { getDb } from "./db/client";
import { usersRoute } from "./routes/users-route";

const DEFAULT_PORT = 3000;

export function startServer() {
  const port = process.env.PORT ? Number(process.env.PORT) : DEFAULT_PORT;

  const app = new Elysia()
    .use(usersRoute)
    .get("/", () => ({ ok: true, service: "vc-bun-project" }))
    .get("/health", () => ({ ok: true }))
    .get("/db/ping", async () => {
      const db = getDb();
      await db.execute(sql`select 1 as ok`);
      return { ok: true };
    })
    .listen(port);

  console.log(`Listening on http://localhost:${app.server?.port}`);

  return app;
}
