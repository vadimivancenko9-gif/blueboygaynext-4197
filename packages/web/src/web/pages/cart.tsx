import { Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";
import { Trash2, ArrowLeft } from "lucide-react";
import { getSessionId } from "../lib/session";

const client = hc<AppType>("/");
const api = client.api;

export default function CartPage() {
  const sessionId = getSessionId();
  const queryClient = useQueryClient();

  const cartQuery = useQuery({
    queryKey: ["cart", sessionId],
    queryFn: async () => {
      const res = await api.cart[":sessionId"].$get({ param: { sessionId } });
      return res.json();
    },
  });

  const removeItem = useMutation({
    mutationFn: async (itemId: number) => {
      const res = await api.cart[":sessionId"][":itemId"].$delete({
        param: { sessionId, itemId: String(itemId) },
      });
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart", sessionId] }),
  });

  const items = cartQuery.data?.items || [];
  const total = items.reduce((sum: number, item: any) => sum + (item.product?.price || 0) * item.quantity, 0);

  return (
    <div style={{ paddingTop: "64px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px 120px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "80px" }}>
          <Link href="/catalog" style={{ textDecoration: "none" }}>
            <ArrowLeft size={20} strokeWidth={1.5} color="#999" />
          </Link>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(36px, 5vw, 64px)",
          }}>
            Кошик
          </h1>
          <span style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            color: "#999",
            alignSelf: "flex-end",
            paddingBottom: "8px",
          }}>
            {items.length} речей
          </span>
        </div>

        {cartQuery.isLoading ? (
          <div style={{ textAlign: "center", padding: "80px" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "#999" }}>Завантаження...</p>
          </div>
        ) : items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "120px 0" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", fontWeight: 300, marginBottom: "24px" }}>
              Кошик порожній
            </p>
            <p style={{ color: "#999", marginBottom: "40px", fontSize: "15px" }}>
              Час обирати речі, що стануть частиною тебе
            </p>
            <Link href="/catalog">
              <button style={{
                padding: "16px 40px",
                background: "#111",
                color: "#fff",
                border: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}>
                До каталогу
              </button>
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "80px", alignItems: "start" }}>
            {/* Items */}
            <div>
              {items.map((item: any) => (
                <div key={item.id} style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr auto",
                  gap: "28px",
                  alignItems: "start",
                  padding: "32px 0",
                  borderBottom: "1px solid #E8E8E8",
                }}>
                  {/* Image */}
                  <Link href={`/product/${item.productId}`} style={{ textDecoration: "none" }}>
                    <div style={{ paddingBottom: "133%", position: "relative", overflow: "hidden", background: "#F0EEEB" }}>
                      <img
                        src={item.product?.images?.[0]}
                        alt={item.product?.name}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div>
                    <p style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "22px",
                      fontWeight: 300,
                      marginBottom: "8px",
                    }}>
                      {item.product?.name}
                    </p>
                    <p style={{ fontSize: "13px", color: "#999", marginBottom: "4px" }}>Розмір: {item.size}</p>
                    <p style={{ fontSize: "13px", color: "#999", marginBottom: "4px" }}>Кількість: {item.quantity}</p>
                    {item.hemming && (
                      <p style={{ fontSize: "12px", color: "#555", marginTop: "8px" }}>
                        ✓ Підганяння: {item.hemmingLength} см
                      </p>
                    )}
                    <p style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "22px",
                      fontWeight: 300,
                      marginTop: "16px",
                    }}>
                      {((item.product?.price || 0) * item.quantity).toLocaleString("uk-UA")} ₴
                    </p>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeItem.mutate(item.id)}
                    disabled={removeItem.isPending}
                    style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", opacity: 0.4, transition: "opacity 0.2s" }}
                    onMouseOver={(e) => (e.currentTarget.style.opacity = "1")}
                    onMouseOut={(e) => (e.currentTarget.style.opacity = "0.4")}
                  >
                    <Trash2 size={18} strokeWidth={1.5} color="#111" />
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ position: "sticky", top: "84px" }}>
              <div style={{ border: "1px solid #E8E8E8", padding: "40px" }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "24px",
                  fontWeight: 300,
                  marginBottom: "32px",
                }}>
                  Підсумок
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", color: "#555" }}>Товари</span>
                    <span style={{ fontSize: "13px" }}>{total.toLocaleString("uk-UA")} ₴</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", color: "#555" }}>Доставка</span>
                    <span style={{ fontSize: "13px" }}>Безкоштовно</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", color: "#555" }}>Підганяння</span>
                    <span style={{ fontSize: "13px" }}>Безкоштовно</span>
                  </div>
                </div>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "20px 0",
                  borderTop: "1px solid #E8E8E8",
                  marginBottom: "32px",
                }}>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px" }}>Разом</span>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px" }}>
                    {total.toLocaleString("uk-UA")} ₴
                  </span>
                </div>

                <button style={{
                  width: "100%",
                  padding: "20px",
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "opacity 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}>
                  Оформити замовлення
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
