export default function AboutPage() {
  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Hero */}
      <div style={{
        position: "relative",
        height: "70vh",
        overflow: "hidden",
        background: "#111",
      }}>
        <img
          src="https://images.unsplash.com/photo-1558618047-3c8d75e0d9d7?w=1600&q=80"
          alt="about hero"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 20%",
            opacity: 0.45,
          }}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px",
        }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            marginBottom: "16px",
          }}>
            Про бренд
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "clamp(48px, 6vw, 88px)",
            color: "#fff",
            lineHeight: 1,
            maxWidth: "600px",
          }}>
            Ми робимо рами<br />для тебе
          </h1>
        </div>
      </div>

      {/* Manifesto */}
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "120px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "120px", alignItems: "center" }}>
          <div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "clamp(22px, 2.5vw, 34px)",
              fontWeight: 300,
              lineHeight: 1.5,
              color: "#111",
              marginBottom: "40px",
            }}>
              «Мода — це не про одяг. Це про те, ким ти стаєш, коли його одягаєш.»
            </p>
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: "15px", marginBottom: "24px" }}>
              Blue boy gay next — це про свободу бути собою. Ми не диктуємо образ — ми створюємо інструменти для його вираження. Кожна річ у нашій колекції є частиною більшого полотна.
            </p>
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: "15px" }}>
              Заснований у Києві 2021 року, бренд будується на трьох принципах: мінімалізм форми, якість матеріалу та прозорість виробництва.
            </p>
          </div>
          <div style={{ position: "relative" }}>
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
              alt="about"
              style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div style={{ background: "#F8F8F8", padding: "120px 40px" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "60px", textAlign: "center" }}>
            Три принципи
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "60px" }}>
            {[
              {
                num: "01",
                title: "Мінімалізм",
                text: "Ми прибираємо зайве. Кожна деталь виправдана. Кожна лінія має мету. Форма без шуму.",
              },
              {
                num: "02",
                title: "Матеріал",
                text: "Ми знаємо звідки кожна нитка. Партнерство з виробниками, а не безликі постачальники.",
              },
              {
                num: "03",
                title: "Прозорість",
                text: "Відкрите виробництво, чесні ціни. Ти платиш за якість, не за маркетинг.",
              },
            ].map((v) => (
              <div key={v.num} style={{ borderTop: "1px solid #E8E8E8", paddingTop: "32px" }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "52px", fontWeight: 300, color: "#E8E8E8", marginBottom: "16px", lineHeight: 1 }}>
                  {v.num}
                </p>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 300, marginBottom: "16px" }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#555", lineHeight: 1.7 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team / Production */}
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "120px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
          <img
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=80"
            alt="production"
            style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover" }}
          />
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "20px" }}>
              Виробництво
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(28px, 3.5vw, 48px)",
              marginBottom: "24px",
            }}>
              Київська майстерня
            </h2>
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: "15px", marginBottom: "24px" }}>
              Наше виробництво знаходиться в Києві. Команда з 12 кравців, кожен з яких спеціалізується на конкретних техніках. Ми не масовий продукт.
            </p>
            <p style={{ color: "#555", lineHeight: 1.8, fontSize: "15px" }}>
              Кожен виріб проходить фінальну перевірку якості вручну перед відправленням.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", marginTop: "48px" }}>
              {[
                { num: "2021", label: "Рік заснування" },
                { num: "12", label: "Кравців у команді" },
                { num: "8", label: "Країн-постачальників" },
                { num: "100%", label: "Ручна перевірка якості" },
              ].map((stat) => (
                <div key={stat.num}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", fontWeight: 300 }}>{stat.num}</p>
                  <p style={{ fontSize: "12px", color: "#999", letterSpacing: "0.08em" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
