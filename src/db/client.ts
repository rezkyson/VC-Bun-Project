import mysql from "mysql2/promise";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";

import * as schema from "./schema";

let cachedDb: MySql2Database<typeof schema> | null = null;

export function getDb(): MySql2Database<typeof schema> {
  if (cachedDb) return cachedDb;

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error(
      "Missing DATABASE_URL. Create a .env file (see .env.example)."
    );
  }

  const pool = mysql.createPool(databaseUrl);
  cachedDb = drizzle(pool, { schema, mode: "default" });
  return cachedDb;
}
