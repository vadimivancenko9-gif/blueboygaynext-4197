import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const blog = new Hono()
  .get("/", async (c) => {
    const posts = await db.select().from(schema.blogPosts).orderBy(schema.blogPosts.publishedAt);
    return c.json({ posts }, 200);
  })
  .get("/:slug", async (c) => {
    const slug = c.req.param("slug");
    const [post] = await db.select().from(schema.blogPosts).where(eq(schema.blogPosts.slug, slug));
    if (!post) return c.json({ error: "Not found" }, 404);
    return c.json({ post }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [post] = await db.insert(schema.blogPosts).values(body).returning();
    return c.json({ post }, 201);
  });
