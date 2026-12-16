import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/config";

export const alt = `${siteConfig.doctor.name.fr} — ${siteConfig.doctor.title.fr}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Social sharing image (Latin script only, so no font download is needed). */
export default function OpengraphImage() {
  const { doctor, contact } = siteConfig;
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
          background: "#faf7f2",
          color: "#2a2725",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 999, background: "#ecd5cd", display: "flex" }} />
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#4f5f49" }}>
            Gynécologie · Obstétrique
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 1.05 }}>{doctor.name.fr}</div>
          <div style={{ fontSize: 40, marginTop: 20, color: "#9c5a4f" }}>{doctor.title.fr}</div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#625b55" }}>
          {contact.address.city ? `${contact.address.city}, Tunisie` : "Tunisie"}
        </div>
      </div>
    ),
    size,
  );
}
