import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";

const client = hc<AppType>("/");
const api = client.api;

export default function ContactsPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = useMutation({
    mutationFn: async () => {
      const res = await api.contacts.$post({ json: form });
      return res.json();
    },
    onSuccess: () => {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    },
  });

  return (
    <div style={{ paddingTop: "64px" }}>
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "120px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "120px" }}>
          {/* Left info */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "20px" }}>
              Контакти
            </p>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(36px, 5vw, 72px)",
              marginBottom: "60px",
              lineHeight: 1.1,
            }}>
              Давай<br />поговоримо
            </h1>

            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              <div>
                <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "12px" }}>
                  Email
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 300 }}>
                  info@bbgn.ua
                </p>
              </div>
              <div>
                <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "12px" }}>
                  Instagram
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 300 }}>
                  @blueboygaynext
                </p>
              </div>
              <div>
                <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "12px" }}>
                  Адреса шоуруму
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 300 }}>
                  Київ, вул. Хрещатик 22
                </p>
                <p style={{ fontSize: "13px", color: "#999", marginTop: "8px" }}>
                  Пн–Пт 10:00–19:00 / Сб 11:00–17:00
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "400px",
                textAlign: "center",
              }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "48px",
                  fontWeight: 300,
                  marginBottom: "16px",
                }}>
                  Дякуємо
                </p>
                <p style={{ fontSize: "15px", color: "#555" }}>
                  Ми відповімо протягом 24 годин.
                </p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); submit.mutate(); }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {[
                    { id: "name", label: "Ім'я", type: "text", placeholder: "Вадим" },
                    { id: "email", label: "Email", type: "email", placeholder: "vadym@example.com" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label style={{
                        display: "block",
                        fontSize: "11px",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#999",
                        marginBottom: "10px",
                      }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        value={(form as any)[field.id]}
                        onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                        required
                        placeholder={field.placeholder}
                        style={{
                          width: "100%",
                          padding: "16px 0",
                          border: "none",
                          borderBottom: "1px solid #E8E8E8",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "16px",
                          outline: "none",
                          transition: "border-color 0.3s",
                          background: "transparent",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#111")}
                        onBlur={(e) => (e.currentTarget.style.borderBottomColor = "#E8E8E8")}
                      />
                    </div>
                  ))}

                  <div>
                    <label style={{
                      display: "block",
                      fontSize: "11px",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#999",
                      marginBottom: "10px",
                    }}>
                      Повідомлення
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      placeholder="Я хочу…"
                      style={{
                        width: "100%",
                        padding: "16px 0",
                        border: "none",
                        borderBottom: "1px solid #E8E8E8",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "16px",
                        outline: "none",
                        resize: "none",
                        transition: "border-color 0.3s",
                        background: "transparent",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#111")}
                      onBlur={(e) => (e.currentTarget.style.borderBottomColor = "#E8E8E8")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submit.isPending}
                    style={{
                      padding: "20px 48px",
                      background: "#111",
                      color: "#fff",
                      border: "none",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "12px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      cursor: submit.isPending ? "default" : "pointer",
                      opacity: submit.isPending ? 0.6 : 1,
                      transition: "opacity 0.3s",
                      alignSelf: "flex-start",
                    }}
                  >
                    {submit.isPending ? "Відправляємо..." : "Відправити"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
