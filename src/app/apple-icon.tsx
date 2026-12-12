import { ImageResponse } from "next/og";

// Home-screen icon for iPhone and iPad (and the PNG in the web manifest).
// Same monogram as icon.svg; replace both with the client's logo when it arrives.
// Colours are the globals.css tokens written out (royal-deep, gold-bright).
export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e1f5c",
          color: "#d4af5a",
        }}
      >
        <div style={{ fontSize: 84, letterSpacing: 4, lineHeight: 1 }}>AK</div>
        <div style={{ marginTop: 14, width: 80, height: 4, background: "#d4af5a" }} />
      </div>
    ),
    size,
  );
}
