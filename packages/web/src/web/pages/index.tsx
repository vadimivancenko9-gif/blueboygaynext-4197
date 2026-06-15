import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";
import { ArrowRight } from "lucide-react";

const client = hc<AppType>("/");
const api = client.api;

export default function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  const capsuleQuery = useQuery({
    queryKey: ["capsule-week"],
    queryFn: async () => {
      const res = await api.products.$get({ query: { capsuleWeek: "true" } });
      return res.json();
    },
  });

  const capsuleProducts = capsuleQuery.data?.products?.slice(0, 4) || [];

  const categories = [
    { id: "outerwear", label: "Верхній одяг", image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80", description: "Архітектурні силуети" },
    { id: "daily", label: "Денна база", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80", description: "Без компромісів" },
    { id: "knitwear", label: "Трикотаж", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80", description: "Природна текстура" },
    { id: "accessories", label: "Аксесуари", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", description: "Остаточна точка" },
  ];

  return (
    <div>
      {/* Screen 1: Manifesto */}
      <section style={{
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "#111",
      }}>
        <img
          src="https://images.unsplash.com/photo-1558618047-3c8d75e0d9d7?w=1920&q=90"
          alt="hero"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
            opacity: heroVisible ? 0.55 : 0,
            transition: "opacity 1.2s cubic-bezier(0.4,0,0.2,1)",
          }}
        />

        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 60px 100px",
          maxWidth: "1440px",
          margin: "0 auto",
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
        }}>
          <div style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4,0,0.2,1) 0.4s",
          }}>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.6)",
              marginBottom: "20px",
            }}>
              Колекція 2024 — Київ
            </p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(52px, 7vw, 100px)",
              color: "#fff",
              lineHeight: 1.0,
              marginBottom: "40px",
              maxWidth: "700px",
            }}>
              Ти — полотно.<br />
              <em>Ми — лише рама.</em>
            </h1>

            <Link href="/catalog">
              <button style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.6)",
                color: "#fff",
                padding: "16px 36px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "#fff";
                (e.currentTarget as HTMLButtonElement).style.color = "#111";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#fff";
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.6)";
              }}>
                Дивитися колекцію
                <ArrowRight size={14} strokeWidth={1.5} />
              </button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute",
          bottom: "40px",
          right: "40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: heroVisible ? 0.5 : 0,
          transition: "opacity 1s ease 1s",
        }}>
          <div style={{
            width: "1px",
            height: "60px",
            background: "#fff",
            animation: "scrollLine 2s ease-in-out infinite",
          }} />
        </div>
      </section>

      {/* Screen 2: The Core */}
      <section style={{ padding: "160px 40px", maxWidth: "1440px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "80px" }}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(36px, 4vw, 64px)",
          }}>
            The Core
          </h2>
          <Link href="/catalog" style={{ textDecoration: "none" }}>
            <span style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#555",
              borderBottom: "1px solid #555",
              paddingBottom: "2px",
            }}>
              Весь каталог
            </span>
          </Link>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "2px",
        }}>
          {categories.map((cat) => (
            <Link key={cat.id} href={`/catalog?category=${cat.id}`} style={{ textDecoration: "none" }}>
              <div style={{ position: "relative", overflow: "hidden", cursor: "pointer" }}
                className="category-card">
                <div style={{ paddingBottom: "140%", position: "relative", overflow: "hidden" }}>
                  <img
                    src={cat.image}
                    alt={cat.label}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                    }}
                    className="cat-img"
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(17,17,17,0.7) 0%, transparent 50%)",
                  }} />
                  <div style={{
                    position: "absolute",
                    bottom: "28px",
                    left: "24px",
                  }}>
                    <p style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 300,
                      fontSize: "24px",
                      color: "#fff",
                      marginBottom: "4px",
                    }}>{cat.label}</p>
                    <p style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.6)",
                      letterSpacing: "0.1em",
                    }}>{cat.description}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Screen 3: Capsule of the Week */}
      <section style={{ padding: "0 40px 160px", maxWidth: "1440px", margin: "0 auto" }}>
        <div style={{
          background: "#F8F8F8",
          padding: "80px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "60px" }}>
            <div>
              <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "12px" }}>
                Капсула тижня
              </p>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "clamp(32px, 3.5vw, 52px)",
              }}>
                Готовий образ<br />в один клік
              </h2>
            </div>
            {capsuleProducts.length > 0 && (
              <button
                style={{
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "16px 36px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "opacity 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.8")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Купити весь образ
              </button>
            )}
          </div>

          {capsuleQuery.isLoading ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "24px" }}>
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ paddingBottom: "140%", background: "#eee" }} />
              ))}
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "24px",
            }}>
              {capsuleProducts.map((p: any) => (
                <Link key={p.id} href={`/product/${p.id}`} style={{ textDecoration: "none" }}>
                  <div>
                    <div style={{ position: "relative", paddingBottom: "140%", overflow: "hidden", marginBottom: "16px", background: "#e8e8e8" }}>
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "18px", marginBottom: "4px" }}>{p.name}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#555" }}>{p.price.toLocaleString("uk-UA")} ₴</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Screen 4: Transparency */}
      <section style={{ padding: "0 40px 160px", maxWidth: "1440px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "120px", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "20px" }}>
              Прозорість
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(32px, 3.5vw, 52px)",
              marginBottom: "32px",
            }}>
              Ми знаємо,<br />звідки кожна нитка
            </h2>
            <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "48px", fontSize: "15px" }}>
              Кожен матеріал обирається вручну. Ми працюємо напряму з виробниками тканин — від японського габардину до іспанського льону. Жодних посередників, жодних таємниць.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {[
                { origin: "Японія", fabric: "Вовняний габардин", use: "Верхній одяг" },
                { origin: "Франція", fabric: "Льон Safilin", use: "Штани та сорочки" },
                { origin: "Австралія", fabric: "Мериносова вовна", use: "Трикотаж" },
              ].map((item) => (
                <div key={item.origin} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "20px 0",
                  borderBottom: "1px solid #E8E8E8",
                }}>
                  <div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", marginBottom: "4px" }}>{item.fabric}</p>
                    <p style={{ fontSize: "12px", color: "#999", letterSpacing: "0.08em" }}>{item.use}</p>
                  </div>
                  <p style={{ fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#111" }}>{item.origin}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
              alt="fabric"
              style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover" }}
            />
            <div style={{
              position: "absolute",
              bottom: "-24px",
              left: "-24px",
              background: "#111",
              color: "#fff",
              padding: "32px",
              width: "60%",
            }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", fontWeight: 300, lineHeight: 1 }}>100%</p>
              <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: "8px", color: "rgba(255,255,255,0.6)" }}>
                Прозорість походження
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .category-card:hover .cat-img {
          transform: scale(1.05);
        }
        @keyframes scrollLine {
          0%, 100% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
        }
        @media (max-width: 900px) {
          section > div { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          section > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
