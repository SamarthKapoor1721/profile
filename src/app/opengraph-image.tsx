import { ImageResponse } from "next/og";

export const alt = "Samarth Kapoor — AI Product Manager · Data Science · Fintech";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#101010",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(222,219,200,0.15), transparent 45%), radial-gradient(circle at 90% 100%, rgba(222,219,200,0.07), transparent 40%)",
          color: "#E1E0CC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(222,219,200,0.08)",
              border: "1px solid rgba(222,219,200,0.3)",
              color: "#DEDBC8",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ fontSize: 22, color: "#B5B3A7", letterSpacing: 2 }}>
            PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            Samarth Kapoor
          </div>
          <div style={{ fontSize: 38, color: "#DEDBC8", marginTop: 16 }}>
            AI Product Manager · Data Science &amp; Fintech
          </div>
        </div>

        <div style={{ fontSize: 24, color: "#B5B3A7", display: "flex", gap: 24 }}>
          <span>Agentic ML</span>
          <span style={{ color: "#5D5B52" }}>/</span>
          <span>Payments &amp; markets</span>
          <span style={{ color: "#5D5B52" }}>/</span>
          <span>Data products</span>
        </div>
      </div>
    ),
    size,
  );
}
