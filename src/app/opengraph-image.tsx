import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Built once at build time (also required by the GitHub Pages static export).
export const dynamic = "force-static";

// Site-wide share image (link previews on WhatsApp, LinkedIn, X and so on).
// Generated at build time. Pages with their own photo override it via pageMetadata().
// Colours are the globals.css tokens written out, because ImageResponse cannot read CSS variables.
export const alt = `${site.name}, architects in Lucknow`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0e1f5c",
          color: "#f5f2ec",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, textTransform: "uppercase", color: "#d4af5a" }}>
          Architecture · Interiors · Planning
        </div>
        <div style={{ marginTop: 28, fontSize: 96, lineHeight: 1.05 }}>{site.name}</div>
        <div style={{ marginTop: 36, width: 160, height: 2, background: "#d4af5a" }} />
        <div style={{ marginTop: 36, fontSize: 36, color: "rgba(245, 242, 236, 0.8)" }}>Architects in Lucknow</div>
      </div>
    ),
    size,
  );
}
