import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Krishna Patil: Backend Systems, Telemetry Pipelines, and Applied AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const line = "#1F232D";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#090A0D",
          color: "#F3F4F6",
          padding: 64,
          border: `1px solid ${line}`,
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8B92A0", letterSpacing: 2 }}>
          <span>KRISHNA_PATIL // SYS.ENG</span>
          <span style={{ color: "#00E5FF" }}>krishnapatil.dev</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1, letterSpacing: -3, maxWidth: 980 }}>
            Backend Systems, Telemetry Pipelines, and Applied AI.
          </div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 24, color: "#8B92A0", gap: 32 }}>
            <span>3 IEEE PAPERS</span>
            <span>2 PATENTS</span>
            <span>12x NATIONAL FINALIST</span>
            <span>VIT PUNE</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
