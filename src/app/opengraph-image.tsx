import { ImageResponse } from "next/og";

/**
 * Link-preview image (WhatsApp, LinkedIn, X, Slack…), generated at build time.
 * To use a designed image instead, delete this file and drop `opengraph-image.png`
 * (1200×630) into src/app/.
 */
export const alt = "Kyra — AI CRM, WhatsApp, chatbots and unified inbox in one dashboard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["Unified Inbox", "AI Chatbots", "WhatsApp Marketing", "Lead Centre", "Email Marketing"];

export default function Image() {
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
          background: "linear-gradient(135deg, #FFF0F6 0%, #FFFFFF 55%, #FFE3EC 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#D6336C",
              color: "white",
              fontSize: 44,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            K
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#1F2937" }}>Kyra</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#111827", lineHeight: 1.1, display: "flex", flexWrap: "wrap" }}>
            <span>Turn every conversation into&nbsp;</span>
            <span style={{ color: "#D6336C" }}>revenue</span>
          </div>
          <div style={{ fontSize: 30, color: "#4B5563" }}>
            One AI-powered CRM for WhatsApp, Instagram, website chat and email.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {chips.map((c) => (
            <div
              key={c}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid #FCC2D7",
                background: "white",
                color: "#A61E4D",
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
