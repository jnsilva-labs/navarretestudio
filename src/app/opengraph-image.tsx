import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Navarrete Studio - Architecture & Design";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px",
          backgroundColor: "#0F0F0F",
          color: "#F5F5F3",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Subtle grid overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.06,
            backgroundImage:
              "linear-gradient(rgba(200,169,126,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,126,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Accent line */}
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 80,
            width: 60,
            height: 3,
            backgroundColor: "#C8A97E",
          }}
        />

        {/* Studio name */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 0.9,
              textTransform: "uppercase" as const,
            }}
          >
            Navarrete
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 0.9,
              textTransform: "uppercase" as const,
              color: "#C8A97E",
            }}
          >
            Studio
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 20,
            marginTop: 32,
            color: "rgba(245, 245, 243, 0.6)",
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
          }}
        >
          Architecture rooted in place, designed for life
        </div>

        {/* Bottom annotation */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 80,
            fontSize: 12,
            color: "rgba(245, 245, 243, 0.3)",
            letterSpacing: "0.2em",
            textTransform: "uppercase" as const,
          }}
        >
          California &middot; Since 2010
        </div>
      </div>
    ),
    { ...size }
  );
}
