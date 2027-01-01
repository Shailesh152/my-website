import { ImageResponse } from "next/og";
import { siteContent } from "@/content/site";

export const alt =
  siteContent.mode === "demo" ? "SHANIQ GROUP India website demo" : "SHANIQ GROUP India";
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
          justifyContent: "space-between",
          padding: "72px",
          background: "#315BE8",
          color: "white",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 700, color: "#FFFFFF" }}>
          {siteContent.brand.slogan}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 70, fontWeight: 700 }}>{siteContent.brand.name}</div>
          <div style={{ fontSize: 32, color: "#EDF1FE" }}>
            {siteContent.brand.message}
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>
          {siteContent.mode === "demo" ? "DEMO ONLY · NOT FOR PRODUCTION" : "INDIA"}
        </div>
      </div>
    ),
    { ...size },
  );
}
