import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";
import { ArrowLeft, Sun, Briefcase, Moon, Ruler, ShoppingBag, Plus, Minus } from "lucide-react";
import { getSessionId } from "../lib/session";

const client = hc<AppType>("/");
const api = client.api;

const LIGHTING_MODES = [
  { id: "day", label: "День", icon: Sun, filter: "brightness(1.05) contrast(1.02) saturate(1.05)" },
  { id: "office", label: "Офіс", icon: Briefcase, filter: "brightness(0.95) contrast(0.95) saturate(0.85) hue-rotate(-5deg)" },
  { id: "night", label: "Нічне місто", icon: Moon, filter: "brightness(0.7) contrast(1.1) saturate(0.7) hue-rotate(10deg)" },
];

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const sessionId = getSessionId();

  const [activeImage, setActiveImage] = useState(0);
  const [lighting, setLighting] = useState("day");
  const [selectedSize, setSelectedSize] = useState("");
  const [hemming, setHemming] = useState(false);
  const [hemmingLength, setHemmingLength] = useState(0);
  const [height, setHeight] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [sizeResult, setSizeResult] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  const productQuery = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await api.products[":id"].$get({ param: { id: id! } });
      return res.json();
    },
  });

  const product = productQuery.data?.product;

  const addToCart = useMutation({
    mutationFn: async () => {
      const res = await api.cart[":sessionId"].$post({
        param: { sessionId },
        json: {
          productId: parseInt(id!),
          size: selectedSize,
          quantity: 1,
          hemming,
          hemmingLength: hemming ? hemmingLength : null,
        },
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", sessionId] });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    },
  });

  const calculateSize = () => {
    const h = parseInt(height);
    const c = parseInt(chest);
    const w = parseInt(waist);
    if (!h || !c) return;

    if (c < 82) setSizeResult("XS — вільно");
    else if (c < 88) setSizeResult("S — ідеально");
    else if (c < 94) setSizeResult("M — ідеально");
    else if (c < 100) setSizeResult("L — ідеально");
    else if (c < 106) setSizeResult("XL — вільно");
    else setSizeResult("XXL — в обтяжку");
  };

  const activeFilter = LIGHTING_MODES.find((m) => m.id === lighting)?.filter || "";

  if (productQuery.isLoading) return (
    <div style={{ paddingTop: "64px", display: "flex", alignItems: "center", justifyContent: "center", height: "80vh" }}>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "#999", fontWeight: 300 }}>
        Завантаження...
      </p>
    </div>
  );

  if (!product) return (
    <div style={{ paddingTop: "64px", textAlign: "center", padding: "160px 40px" }}>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", color: "#999", fontWeight: 300 }}>
        Товар не знайдено
      </p>
    </div>
  );

  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Back */}
      <div style={{ padding: "32px 40px", maxWidth: "1440px", margin: "0 auto" }}>
        <Link href="/catalog" style={{ textDecoration: "none" }}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#999",
          }}>
            <ArrowLeft size={14} strokeWidth={1.5} />
            Каталог
          </span>
        </Link>
      </div>

      {/* Main Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "0",
        maxWidth: "1440px",
        margin: "0 auto",
        padding: "0 40px 120px",
        alignItems: "start",
      }}>
        {/* Images */}
        <div style={{ position: "sticky", top: "84px" }}>
          {/* Lighting Controls */}
          <div style={{
            display: "flex",
            gap: "0",
            marginBottom: "16px",
            borderBottom: "1px solid #E8E8E8",
          }}>
            {LIGHTING_MODES.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => setLighting(mode.id)}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "12px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: lighting === mode.id ? "#111" : "#999",
                    borderBottom: lighting === mode.id ? "1px solid #111" : "1px solid transparent",
                    transition: "all 0.3s ease",
                    marginBottom: "-1px",
                  }}
                >
                  <Icon size={14} strokeWidth={1.5} />
                  {mode.label}
                </button>
              );
            })}
          </div>

          {/* Main Image */}
          <div style={{ position: "relative", paddingBottom: "125%", overflow: "hidden", background: "#F0EEEB" }}>
            <img
              src={product.images[activeImage]}
              alt={product.name}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: activeFilter,
                transition: "filter 0.5s ease",
              }}
            />
            <div style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              background: "rgba(255,255,255,0.85)",
              padding: "8px 12px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#555",
            }}>
              {LIGHTING_MODES.find(m => m.id === lighting)?.label}
            </div>
          </div>

          {/* Thumbnails */}
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            {product.images.map((img: string, i: number) => (
              <div
                key={i}
                onClick={() => setActiveImage(i)}
                style={{
                  width: "80px",
                  height: "100px",
                  overflow: "hidden",
                  cursor: "pointer",
                  border: activeImage === i ? "1px solid #111" : "1px solid transparent",
                  transition: "border 0.2s ease",
                  flexShrink: 0,
                }}
              >
                <img src={img} alt={`${i}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
            {product.textureImage && (
              <div
                onClick={() => {}}
                style={{
                  width: "80px",
                  height: "100px",
                  overflow: "hidden",
                  cursor: "pointer",
                  border: "1px solid #E8E8E8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                <img src={product.textureImage} alt="texture" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(255,255,255,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <p style={{ fontSize: "8px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#111", textAlign: "center" }}>Текстура</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div style={{ padding: "0 0 0 80px" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "16px" }}>
            {product.category}
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(36px, 4vw, 56px)",
            marginBottom: "16px",
            lineHeight: 1.1,
          }}>
            {product.name}
          </h1>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "32px",
            fontWeight: 300,
            marginBottom: "32px",
          }}>
            {product.price.toLocaleString("uk-UA")} ₴
          </p>

          <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "40px", fontSize: "15px" }}>
            {product.description}
          </p>

          {/* Fabric info */}
          <div style={{ padding: "24px 0", borderTop: "1px solid #E8E8E8", borderBottom: "1px solid #E8E8E8", marginBottom: "40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span style={{ fontSize: "12px", color: "#999", letterSpacing: "0.08em" }}>Склад</span>
              <span style={{ fontSize: "13px", color: "#111" }}>{product.fabric}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: "12px", color: "#999", letterSpacing: "0.08em" }}>Походження</span>
              <span style={{ fontSize: "13px", color: "#111" }}>{product.fabricOrigin}</span>
            </div>
          </div>

          {/* Size selector */}
          <div style={{ marginBottom: "32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <p style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Розмір</p>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {product.sizes.map((size: string) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    width: "52px",
                    height: "52px",
                    background: selectedSize === size ? "#111" : "transparent",
                    border: selectedSize === size ? "1px solid #111" : "1px solid #E8E8E8",
                    color: selectedSize === size ? "#fff" : "#111",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Smart Size Calculator */}
          <div style={{
            border: "1px solid #E8E8E8",
            padding: "28px",
            marginBottom: "32px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <Ruler size={16} strokeWidth={1.5} color="#555" />
              <p style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Smart Size</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              {[
                { label: "Зріст (см)", val: height, set: setHeight },
                { label: "Груди (см)", val: chest, set: setChest },
                { label: "Талія (см)", val: waist, set: setWaist },
              ].map((field) => (
                <div key={field.label}>
                  <label style={{ display: "block", fontSize: "10px", color: "#999", letterSpacing: "0.08em", marginBottom: "6px" }}>
                    {field.label}
                  </label>
                  <input
                    type="number"
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid #E8E8E8",
                      background: "#fff",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      outline: "none",
                    }}
                    placeholder="—"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={calculateSize}
              style={{
                width: "100%",
                padding: "12px",
                background: "transparent",
                border: "1px solid #111",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                marginBottom: sizeResult ? "16px" : "0",
                transition: "all 0.3s ease",
              }}
            >
              Розрахувати посадку
            </button>
            {sizeResult && (
              <p style={{
                textAlign: "center",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "22px",
                color: "#111",
                paddingTop: "12px",
                borderTop: "1px solid #E8E8E8",
              }}>
                {sizeResult}
              </p>
            )}
          </div>

          {/* Hemming option */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 20px",
            background: "#F8F8F8",
            marginBottom: "32px",
            cursor: "pointer",
          }} onClick={() => setHemming(!hemming)}>
            <div>
              <p style={{ fontSize: "13px", marginBottom: "4px" }}>Безкоштовне підганяння довжини</p>
              <p style={{ fontSize: "11px", color: "#999" }}>Вкажіть бажаний внутрішній шов</p>
            </div>
            <div style={{
              width: "24px",
              height: "24px",
              border: "1px solid #111",
              background: hemming ? "#111" : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              flexShrink: 0,
            }}>
              {hemming && <svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="1.5"/></svg>}
            </div>
          </div>

          {hemming && (
            <div style={{ marginBottom: "32px" }}>
              <label style={{ display: "block", fontSize: "12px", letterSpacing: "0.08em", marginBottom: "10px", color: "#555" }}>
                Довжина внутрішнього шва (см)
              </label>
              <input
                type="number"
                value={hemmingLength || ""}
                onChange={(e) => setHemmingLength(parseInt(e.target.value))}
                style={{
                  width: "120px",
                  padding: "12px 16px",
                  border: "1px solid #E8E8E8",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "16px",
                  outline: "none",
                }}
                placeholder="74"
              />
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={() => !addedToCart && selectedSize && addToCart.mutate()}
            disabled={!selectedSize || addToCart.isPending}
            style={{
              width: "100%",
              padding: "20px",
              background: selectedSize ? "#111" : "#E8E8E8",
              color: selectedSize ? "#fff" : "#999",
              border: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: selectedSize ? "pointer" : "default",
              transition: "all 0.3s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "16px",
            }}
          >
            <ShoppingBag size={16} strokeWidth={1.5} />
            {addedToCart ? "Додано до кошика ✓" : addToCart.isPending ? "Додаємо..." : selectedSize ? "Додати до кошика" : "Оберіть розмір"}
          </button>

          {/* Style in frame */}
          <button style={{
            width: "100%",
            padding: "20px",
            background: "transparent",
            border: "1px solid #E8E8E8",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            cursor: "pointer",
            color: "#555",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = "#111";
            e.currentTarget.style.color = "#111";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = "#E8E8E8";
            e.currentTarget.style.color = "#555";
          }}>
            Стилізувати в раму →
          </button>
        </div>
      </div>
    </div>
  );
}
