import { ImageResponse } from "next/og";

// Branded 1200×630 share card for any page: /api/og?title=...&sub=...
// Used as the Open Graph / Twitter image so every link preview looks on-brand.
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || "We build software that ships.").slice(0, 110);
  const sub = (searchParams.get("sub") || "Web · Mobile · AI · Cloud").slice(0, 80);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#060608",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(255,107,0,0.55), transparent 45%), radial-gradient(circle at 10% 100%, rgba(139,92,246,0.35), transparent 45%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "linear-gradient(135deg,#ff6b00,#8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            P
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>ProDevOpz</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: title.length > 60 ? 58 : 76, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, maxWidth: 1000 }}>
            {title}
          </div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.6)" }}>{sub}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,0.5)" }}>
          <span>prodevopz.jobsio.in</span>
          <span style={{ color: "#ff8a3d" }}>Product engineering studio · India</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
