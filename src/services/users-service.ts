import { eq } from "drizzle-orm";
import * as bcrypt from "bcryptjs";

import { getDb } from "../db/client";
import { users } from "../db/schema";

export type RegisterUserInput = {
  name: string;
  email: string;
  password: string;
};

export type RegisterUserResult =
  | { ok: true }
  | { ok: false; error: "email sudah terdaftar" };

export async function registerUser(
  input: RegisterUserInput
): Promise<RegisterUserResult> {
  const db = getDb();
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    return { ok: false, error: "email sudah terdaftar" };
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  try {
    await db.insert(users).values({
      name,
      email,
      password: passwordHash,
    });
  } catch (error) {
    const maybeMysqlError = error as { code?: string; errno?: number } | null;
    if (
      maybeMysqlError?.code === "ER_DUP_ENTRY" ||
      maybeMysqlError?.errno === 1062
    ) {
      return { ok: false, error: "email sudah terdaftar" };
    }
    throw error;
  }

  return { ok: true };
}
