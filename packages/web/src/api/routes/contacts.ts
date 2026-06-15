import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";

export const contacts = new Hono()
  .post("/", async (c) => {
    const body = await c.req.json();
    const [contact] = await db.insert(schema.contacts).values(body).returning();
    return c.json({ contact }, 201);
  });
