import { ImageResponse } from "next/og";

export const alt = "Tathagata Saha, AI researcher and product builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #070b16 0%, #0f172a 60%, #1e1b4b 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          Tathagata Saha
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          AI researcher and product builder
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 32,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 960,
          }}
        >
          How AI agents and people work together on real software, and open tools to check that work.
        </div>
        <div style={{ display: "flex", marginTop: 48, gap: 16 }}>
          {["AI agents", "Code review", "Citefind", "Frontier Outpost"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(34,211,238,0.45)",
                fontSize: 24,
                color: "rgba(255,255,255,0.8)",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
