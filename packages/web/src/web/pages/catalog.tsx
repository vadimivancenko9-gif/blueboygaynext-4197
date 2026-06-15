import { useState } from "react";
import { Link, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";
import { SlidersHorizontal } from "lucide-react";

const client = hc<AppType>("/");
const api = client.api;

const CATEGORIES = [
  { id: "", label: "Все" },
  { id: "outerwear", label: "Верхній одяг" },
  { id: "daily", label: "Денна база" },
  { id: "knitwear", label: "Трикотаж" },
  { id: "accessories", label: "Аксесуари" },
];

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  images: string[];
  textureImage: string | null;
  sizes: string[];
};

function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ cursor: "pointer" }}
      >
        {/* Image */}
        <div style={{
          position: "relative",
          paddingBottom: "133%",
          overflow: "hidden",
          background: "#F0EEEB",
          marginBottom: "20px",
        }}>
          <img
            src={hovered && product.textureImage ? product.textureImage : (hovered && product.images[1] ? product.images[1] : product.images[0])}
            alt={product.name}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "opacity 0.4s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1)",
              transform: hovered ? "scale(1.03)" : "scale(1)",
            }}
          />

          {/* Hover overlay */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: "rgba(17,17,17,0.03)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }} />

          {/* Quick sizes tag */}
          <div style={{
            position: "absolute",
            bottom: "16px",
            left: "16px",
            display: "flex",
            gap: "6px",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
            transition: "all 0.3s ease",
          }}>
            {product.sizes.slice(0, 5).map((s) => (
              <span key={s} style={{
                background: "rgba(255,255,255,0.9)",
                padding: "4px 8px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.1em",
              }}>{s}</span>
            ))}
          </div>
        </div>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: "20px",
          marginBottom: "6px",
          transition: "color 0.3s",
          color: hovered ? "#111" : "#222",
        }}>
          {product.name}
        </p>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "13px",
          color: "#555",
        }}>
          {product.price.toLocaleString("uk-UA")} ₴
        </p>
      </div>
    </Link>
  );
}

export default function CatalogPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const [activeCategory, setActiveCategory] = useState(params.get("category") || "");
  const [filterOpen, setFilterOpen] = useState(false);

  const productsQuery = useQuery({
    queryKey: ["products", activeCategory],
    queryFn: async () => {
      const query: Record<string, string> = {};
      if (activeCategory) query.category = activeCategory;
      const res = await api.products.$get({ query });
      return res.json();
    },
  });

  const products: Product[] = productsQuery.data?.products || [];

  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Header */}
      <div style={{
        padding: "80px 40px 60px",
        maxWidth: "1440px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
      }}>
        <div>
          <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "12px" }}>
            Колекція 2024
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(36px, 5vw, 72px)",
          }}>
            Каталог
          </h1>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#999" }}>
          {products.length} речей
        </p>
      </div>

      {/* Filters */}
      <div style={{
        borderTop: "1px solid #E8E8E8",
        borderBottom: "1px solid #E8E8E8",
        padding: "0 40px",
        maxWidth: "1440px",
        margin: "0 auto",
      }}>
        <div style={{ display: "flex", gap: "0", alignItems: "center" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                background: "none",
                border: "none",
                padding: "20px 24px 18px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                color: activeCategory === cat.id ? "#111" : "#999",
                borderBottom: activeCategory === cat.id ? "2px solid #111" : "2px solid transparent",
                transition: "all 0.3s ease",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: "60px 40px 120px", maxWidth: "1440px", margin: "0 auto" }}>
        {productsQuery.isLoading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px 32px" }}>
            {[...Array(6)].map((_, i) => (
              <div key={i}>
                <div style={{ paddingBottom: "133%", background: "#F0EEEB", marginBottom: "20px", animation: "pulse 1.5s ease infinite" }} />
                <div style={{ height: "20px", background: "#F0F0F0", marginBottom: "8px", width: "70%" }} />
                <div style={{ height: "14px", background: "#F0F0F0", width: "40%" }} />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: "center", padding: "120px 0" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 300, color: "#999" }}>
              Поки порожньо
            </p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "80px 40px",
          }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        @media (max-width: 900px) {
          .catalog-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .catalog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
