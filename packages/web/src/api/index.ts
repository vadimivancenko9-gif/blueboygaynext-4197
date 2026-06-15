import { Hono } from "hono";
import { cors } from "hono/cors";
import { products } from "./routes/products";
import { cart } from "./routes/cart";
import { blog } from "./routes/blog";
import { contacts } from "./routes/contacts";
import { seed } from "./routes/seed";

const app = new Hono()
  .basePath("api")
  .use(cors({ origin: "*" }))
  .get("/health", (c) => c.json({ status: "ok" }, 200))
  .route("/products", products)
  .route("/cart", cart)
  .route("/blog", blog)
  .route("/contacts", contacts)
  .route("/seed", seed);

export type AppType = typeof app;
export default app;
