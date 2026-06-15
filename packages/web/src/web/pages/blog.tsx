import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { hc } from "hono/client";
import type { AppType } from "../../api";

const client = hc<AppType>("/");
const api = client.api;

export default function BlogPage() {
  const blogQuery = useQuery({
    queryKey: ["blog"],
    queryFn: async () => {
      const res = await api.blog.$get();
      return res.json();
    },
  });

  const posts = blogQuery.data?.posts || [];

  return (
    <div style={{ paddingTop: "64px" }}>
      {/* Header */}
      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "80px 40px 60px" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#999", marginBottom: "16px" }}>
          Журнал
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: "clamp(36px, 5vw, 72px)",
        }}>
          Натхнення
        </h1>
      </div>

      <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 40px 120px" }}>
        {blogQuery.isLoading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "60px" }}>
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <div style={{ paddingBottom: "66%", background: "#F0F0F0", marginBottom: "24px" }} />
                <div style={{ height: "24px", background: "#F0F0F0", marginBottom: "12px", width: "80%" }} />
                <div style={{ height: "14px", background: "#F0F0F0", width: "50%" }} />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <p style={{ textAlign: "center", padding: "80px", fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#999" }}>
            Скоро тут буде контент
          </p>
        ) : (
          <>
            {/* Featured first post */}
            {posts[0] && (
              <Link href={`/blog/${posts[0].slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1.4fr 1fr",
                  gap: "60px",
                  alignItems: "center",
                  marginBottom: "100px",
                  cursor: "pointer",
                }}
                className="blog-featured"
                >
                  <div style={{ overflow: "hidden" }}>
                    <img
                      src={posts[0].coverImage || "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"}
                      alt={posts[0].title}
                      style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover", transition: "transform 0.6s ease" }}
                      className="blog-feat-img"
                    />
                  </div>
                  <div>
                    <span style={{
                      display: "inline-block",
                      fontSize: "10px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#999",
                      marginBottom: "20px",
                    }}>
                      {posts[0].category}
                    </span>
                    <h2 style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 300,
                      fontSize: "clamp(28px, 3.5vw, 48px)",
                      marginBottom: "20px",
                      lineHeight: 1.2,
                    }}>
                      {posts[0].title}
                    </h2>
                    <p style={{ fontSize: "15px", color: "#555", lineHeight: 1.7, marginBottom: "32px" }}>
                      {posts[0].excerpt}
                    </p>
                    <span style={{
                      fontSize: "12px",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#111",
                      borderBottom: "1px solid #111",
                      paddingBottom: "2px",
                    }}>
                      Читати
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Rest */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "60px 40px",
            }}>
              {posts.slice(1).map((post: any) => (
                <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div style={{ cursor: "pointer" }} className="blog-card">
                    <div style={{ overflow: "hidden", marginBottom: "24px" }}>
                      <img
                        src={post.coverImage || "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"}
                        alt={post.title}
                        style={{ width: "100%", aspectRatio: "3/2", objectFit: "cover", transition: "transform 0.6s ease" }}
                        className="blog-card-img"
                      />
                    </div>
                    <span style={{
                      display: "inline-block",
                      fontSize: "10px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#999",
                      marginBottom: "12px",
                    }}>
                      {post.category}
                    </span>
                    <h3 style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 300,
                      fontSize: "24px",
                      marginBottom: "12px",
                      lineHeight: 1.3,
                    }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: "14px", color: "#555", lineHeight: 1.6 }}>
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      <style>{`
        .blog-card:hover .blog-card-img { transform: scale(1.04); }
        .blog-featured:hover .blog-feat-img { transform: scale(1.03); }
        @media (max-width: 768px) {
          .blog-featured { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
