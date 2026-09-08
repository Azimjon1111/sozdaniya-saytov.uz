import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = "Создание сайтов в Узбекистане — Innosoft Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #084E81 0%, #041F34 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "16px 16px 6px 16px",
              background: "#fff",
              color: "#084E81",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ fontSize: 26, letterSpacing: -0.5, color: "#C0E2F8" }}>
            {SITE.domain}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.5 }}>
            Создание сайтов
          </div>
          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -2.5,
              color: "#8AC9F0",
            }}
          >
            в Узбекистане
          </div>
          <div style={{ marginTop: 26, fontSize: 30, color: "#C0E2F8" }}>
            Под ключ · от 4 млн сум · 7–30 дней · гарантия 12 месяцев
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            fontSize: 22,
            color: "#8AC9F0",
          }}
        >
          {["React", "Next.js", "Node.js", "150+ проектов"].map((t) => (
            <div
              key={t}
              style={{
                border: "1px solid rgba(255,255,255,0.28)",
                borderRadius: 999,
                padding: "10px 22px",
                display: "flex",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
