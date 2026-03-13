import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = siteConfig.ogImageAlt;
export const contentType = "image/png";
export const size = {
  width: 1200,
  height: 630,
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          backgroundColor: "#fffef8",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.09) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          color: "#0d0d0d",
          display: "flex",
          height: "100%",
          padding: "48px",
          width: "100%",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffd84d",
            border: "8px solid #000",
            borderRadius: "28px",
            boxShadow: "18px 18px 0 0 #000",
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "40px",
          }}
        >
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: "16px",
            }}
          >
            <div
              style={{
                alignItems: "center",
                backgroundColor: "#ff5a36",
                border: "8px solid #000",
                borderRadius: "20px",
                display: "flex",
                fontSize: "36px",
                fontWeight: 800,
                height: "88px",
                justifyContent: "center",
                width: "88px",
              }}
            >
              BD
            </div>
            <div
              style={{
                border: "8px solid #000",
                borderRadius: "999px",
                backgroundColor: "#00c2ff",
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                padding: "14px 22px",
                textTransform: "uppercase",
              }}
            >
              Package-first starter
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                fontSize: "76px",
                fontWeight: 900,
                lineHeight: 0.95,
                maxWidth: "880px",
              }}
            >
              Loud design. Clean Next.js stack.
            </div>
            <div
              style={{
                fontSize: "28px",
                lineHeight: 1.35,
                maxWidth: "900px",
              }}
            >
              Tailwind tokens, self-hosted fonts, Motion, Radix primitives, validated forms, and SEO-ready metadata in one production-friendly starter.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "18px",
            }}
          >
            {["Next.js", "Tailwind", "Motion", "Radix", "Zod"].map((label, index) => (
              <div
                key={label}
                style={{
                  backgroundColor: ["#ffffff", "#ff8ed8", "#7cf29a", "#ffffff", "#00c2ff"][index],
                  border: "6px solid #000",
                  borderRadius: "999px",
                  fontSize: "22px",
                  fontWeight: 700,
                  padding: "12px 18px",
                  textTransform: "uppercase",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
