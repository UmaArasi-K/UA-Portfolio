import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} · ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(160deg,#05070d,#0c1f1a)", color: "#ecf1ef" }}>
        <div style={{ fontSize: 30, color: "#34d399" }}>Welcome, traveller</div>
        <div style={{ fontSize: 84, marginTop: 20 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 16, color: "#a3b0ab" }}>{site.title}</div>
      </div>
    ),
    size,
  );
}
