import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";
import { getSessionId } from "../lib/session";

const client = hc<AppType>("/");
const api = client.api;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sessionId = typeof window !== "undefined" ? getSessionId() : "";
  const cartQuery = useQuery({
    queryKey: ["cart", sessionId],
    queryFn: async () => {
      const res = await api.cart[":sessionId"].$get({ param: { sessionId } });
      return res.json();
    },
    enabled: !!sessionId,
  });

  const cartCount = cartQuery.data?.items?.reduce((a: number, i: any) => a + i.quantity, 0) || 0;

  const links = [
    { href: "/catalog", label: "Каталог" },
    { href: "/about", label: "Про нас" },
    { href: "/blog", label: "Натхнення" },
    { href: "/contacts", label: "Контакти" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          borderBottom: scrolled ? "1px solid #E8E8E8" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
          padding: "0 40px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "18px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#111",
          }}>
            Blue boy gay next
          </span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }} className="hidden-mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{ textDecoration: "none" }}>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: isActive(l.href) ? "#111" : "#555",
                borderBottom: isActive(l.href) ? "1px solid #111" : "1px solid transparent",
                paddingBottom: "2px",
                transition: "all 0.3s ease",
              }}>
                {l.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Cart + Burger */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <Link href="/cart" style={{ textDecoration: "none", position: "relative" }}>
            <ShoppingBag size={20} color="#111" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span style={{
                position: "absolute",
                top: "-6px",
                right: "-6px",
                background: "#111",
                color: "#fff",
                borderRadius: "50%",
                width: "16px",
                height: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "10px",
                fontFamily: "'DM Sans', sans-serif",
              }}>
                {cartCount}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "none", border: "none", padding: 0, display: "none" }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={20} color="#111" strokeWidth={1.5} /> : <Menu size={20} color="#111" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "40px",
        }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{ textDecoration: "none" }}>
              <span style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "36px",
                color: "#111",
              }}>
                {l.label}
              </span>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
