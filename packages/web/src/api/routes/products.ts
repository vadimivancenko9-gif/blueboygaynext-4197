import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq, like, and } from "drizzle-orm";

export const products = new Hono()
  .get("/", async (c) => {
    const category = c.req.query("category");
    const featured = c.req.query("featured");
    const capsuleWeek = c.req.query("capsuleWeek");

    let query = db.select().from(schema.products);
    const conditions = [];
    if (category) conditions.push(eq(schema.products.category, category));
    if (featured === "true") conditions.push(eq(schema.products.featured, true));
    if (capsuleWeek === "true") conditions.push(eq(schema.products.capsuleWeek, true));

    const items = conditions.length
      ? await db.select().from(schema.products).where(and(...conditions))
      : await db.select().from(schema.products);

    const parsed = items.map((p) => ({
      ...p,
      sizes: JSON.parse(p.sizes),
      images: JSON.parse(p.images),
    }));
    return c.json({ products: parsed }, 200);
  })
  .get("/:id", async (c) => {
    const id = parseInt(c.req.param("id"));
    const [product] = await db.select().from(schema.products).where(eq(schema.products.id, id));
    if (!product) return c.json({ error: "Not found" }, 404);
    return c.json({
      product: {
        ...product,
        sizes: JSON.parse(product.sizes),
        images: JSON.parse(product.images),
      },
    }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [product] = await db.insert(schema.products).values({
      ...body,
      sizes: JSON.stringify(body.sizes || []),
      images: JSON.stringify(body.images || []),
    }).returning();
    return c.json({ product }, 201);
  });
