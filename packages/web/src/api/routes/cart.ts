import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq, and } from "drizzle-orm";

export const cart = new Hono()
  .get("/:sessionId", async (c) => {
    const sessionId = c.req.param("sessionId");
    const items = await db.select().from(schema.cartItems).where(eq(schema.cartItems.sessionId, sessionId));
    const withProducts = await Promise.all(
      items.map(async (item) => {
        const [product] = await db.select().from(schema.products).where(eq(schema.products.id, item.productId));
        return {
          ...item,
          product: product ? { ...product, sizes: JSON.parse(product.sizes), images: JSON.parse(product.images) } : null,
        };
      })
    );
    return c.json({ items: withProducts }, 200);
  })
  .post("/:sessionId", async (c) => {
    const sessionId = c.req.param("sessionId");
    const body = await c.req.json();
    const existing = await db.select().from(schema.cartItems).where(
      and(eq(schema.cartItems.sessionId, sessionId), eq(schema.cartItems.productId, body.productId), eq(schema.cartItems.size, body.size))
    );
    if (existing.length > 0) {
      await db.update(schema.cartItems).set({ quantity: existing[0].quantity + 1 }).where(eq(schema.cartItems.id, existing[0].id));
      return c.json({ message: "Updated" }, 200);
    }
    const [item] = await db.insert(schema.cartItems).values({ sessionId, ...body }).returning();
    return c.json({ item }, 201);
  })
  .delete("/:sessionId/:itemId", async (c) => {
    const itemId = parseInt(c.req.param("itemId"));
    await db.delete(schema.cartItems).where(eq(schema.cartItems.id, itemId));
    return c.json({ message: "Deleted" }, 200);
  })
  .patch("/:sessionId/:itemId", async (c) => {
    const itemId = parseInt(c.req.param("itemId"));
    const body = await c.req.json();
    await db.update(schema.cartItems).set(body).where(eq(schema.cartItems.id, itemId));
    return c.json({ message: "Updated" }, 200);
  });
