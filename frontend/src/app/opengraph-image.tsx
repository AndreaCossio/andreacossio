import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview shown when the site is shared. Drawn at build time; CSS variables do not reach it, so colors repeat. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#050d1d",
        color: "#f8fafc",
      }}
    >
      <div style={{ fontSize: 96 }}>{site.name}</div>
      <div style={{ width: 96, height: 6, margin: "32px 0", background: "#fb923c" }} />
      <div style={{ fontSize: 44 }}>Software Engineer in Zurich</div>
      <div style={{ marginTop: 16, fontSize: 32, color: "#94a3b8" }}>This page lives on a tiny computer in my home</div>
    </div>,
    size,
  );
}
