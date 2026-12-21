import { ImageResponse } from "next/og";
import { locales } from "@/content/i18n";

export const alt = "Tran Quoc — Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// One image for every locale. ImageResponse cannot read the CSS theme tokens
// and its default font has no Vietnamese or Japanese glyphs, so the text is
// plain ASCII and the colors mirror `bg`, `fg`, `muted` and `accent` (dark).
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
          padding: 96,
          background: "#1a1b21",
          color: "#e4e4e8",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -2 }}>
          Tran Quoc
        </div>
        <div style={{ marginTop: 16, fontSize: 52, color: "#7aa7ff" }}>
          Fullstack Developer
        </div>
        <div style={{ marginTop: 40, fontSize: 32, color: "#a1a1aa" }}>
          Danang, Vietnam
        </div>
      </div>
    ),
    size,
  );
}
