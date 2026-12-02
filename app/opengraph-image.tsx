import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F8F8F5", color: "#17191F", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 2, color: "#4A4F5C" }}>V1 · PROFESSIONAL   /   V2 · PERSONAL</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 40, marginTop: 16, color: "#0D2B6B" }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", position: "relative", height: 64, border: "2px solid #17191F22" }}>
          <div style={{ position: "absolute", left: 12, top: 10, width: 300, height: 40, background: "#0D2B6B" }} />
          <div style={{ position: "absolute", left: 324, top: 10, width: 220, height: 40, background: "#0D2B6B" }} />
          <div style={{ position: "absolute", left: 556, top: 10, width: 260, height: 40, background: "#0D2B6B" }} />
          <div style={{ position: "absolute", left: 700, top: -10, width: 4, height: 84, background: "#E8432E" }} />
        </div>
      </div>
    ),
    size,
  );
}
