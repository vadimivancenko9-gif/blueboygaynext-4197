import { Link } from "wouter";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid #E8E8E8",
      padding: "80px 40px 40px",
      background: "#fff",
    }}>
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "60px",
          marginBottom: "80px",
        }}>
          {/* Brand */}
          <div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "22px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>
              Blue boy gay next
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "16px",
              color: "#555",
              lineHeight: 1.5,
              maxWidth: "280px",
            }}>
              «Ти — полотно. Ми — лише рама.»
            </p>
          </div>

          {/* Колекції */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "24px", color: "#999" }}>Колекції</p>
            {["Верхній одяг", "Базовий денний", "Трикотаж", "Аксесуари"].map((item) => (
              <div key={item} style={{ marginBottom: "12px" }}>
                <Link href="/catalog" style={{ textDecoration: "none" }}>
                  <span style={{ fontSize: "14px", color: "#555", transition: "color 0.3s" }}>{item}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Бренд */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "24px", color: "#999" }}>Бренд</p>
            {[
              { href: "/about", label: "Про нас" },
              { href: "/blog", label: "Натхнення" },
              { href: "/contacts", label: "Контакти" },
            ].map((item) => (
              <div key={item.href} style={{ marginBottom: "12px" }}>
                <Link href={item.href} style={{ textDecoration: "none" }}>
                  <span style={{ fontSize: "14px", color: "#555" }}>{item.label}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Контакти */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "24px", color: "#999" }}>Зв'язок</p>
            <p style={{ fontSize: "14px", color: "#555", marginBottom: "8px" }}>info@bbgn.ua</p>
            <p style={{ fontSize: "14px", color: "#555", marginBottom: "8px" }}>@blueboygaynext</p>
            <p style={{ fontSize: "14px", color: "#555" }}>Київ, Україна</p>
          </div>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #E8E8E8",
          paddingTop: "32px",
        }}>
          <p style={{ fontSize: "12px", color: "#999" }}>© 2024 Blue boy gay next. Всі права захищено.</p>
          <p style={{ fontSize: "12px", color: "#999" }}>Зроблено в Україні</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-of-type {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer > div > div:first-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
