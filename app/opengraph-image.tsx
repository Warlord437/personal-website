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
          background: "#EEF1F4",
          color: "#18202E",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#5B6576",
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
            color: "#4A5466",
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
                border: "1.5px solid #2F45C8",
                fontSize: 24,
                color: "#24369F",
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
