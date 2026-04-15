import { Elysia, t } from "elysia";

import { registerUser } from "../services/users-service";

export const usersRoute = new Elysia({ prefix: "/api" }).post(
  "/users",
  async ({ body, set }) => {
    const result = await registerUser(body);

    if (!result.ok) {
      set.status = 409;
      return { error: result.error };
    }

    return { data: "OK" };
  },
  {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ minLength: 3 }),
      password: t.String({ minLength: 1 }),
    }),
  }
);

