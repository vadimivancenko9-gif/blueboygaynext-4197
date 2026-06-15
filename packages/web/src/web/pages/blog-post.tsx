import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";
import { ArrowLeft } from "lucide-react";

const client = hc<AppType>("/");
const api = client.api;

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();

  const postQuery = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const res = await api.blog[":slug"].$get({ param: { slug: slug! } });
      return res.json();
    },
  });

  const post = postQuery.data?.post;

  if (postQuery.isLoading) return (
    <div style={{ paddingTop: "64px", display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "#999" }}>Завантаження...</p>
    </div>
  );

  if (!post) return (
    <div style={{ paddingTop: "64px", textAlign: "center", padding: "160px 40px" }}>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", color: "#999" }}>Пост не знайдено</p>
    </div>
  );

  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Hero */}
      {post.coverImage && (
        <div style={{ position: "relative", height: "60vh", overflow: "hidden" }}>
          <img
            src={post.coverImage}
            alt={post.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 40%, rgba(255,255,255,0.8) 100%)",
          }} />
        </div>
      )}

      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "80px 40px 120px" }}>
        <Link href="/blog" style={{ textDecoration: "none" }}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#999",
            marginBottom: "48px",
            display: "flex",
          }}>
            <ArrowLeft size={14} strokeWidth={1.5} />
            Натхнення
          </span>
        </Link>

        <span style={{
          display: "inline-block",
          fontSize: "11px",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#999",
          marginBottom: "20px",
        }}>
          {post.category}
        </span>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: "clamp(36px, 5vw, 64px)",
          lineHeight: 1.1,
          marginBottom: "48px",
        }}>
          {post.title}
        </h1>

        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: "22px",
          color: "#555",
          lineHeight: 1.6,
          marginBottom: "48px",
          paddingBottom: "48px",
          borderBottom: "1px solid #E8E8E8",
        }}>
          {post.excerpt}
        </p>

        <div style={{
          fontSize: "16px",
          color: "#333",
          lineHeight: 1.9,
        }}>
          {post.content.split("\n\n").map((para: string, i: number) => (
            <p key={i} style={{ marginBottom: "24px" }}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
