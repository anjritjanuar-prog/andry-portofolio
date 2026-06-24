import { ImageResponse } from "next/og";

export const alt = "Andry Januar / A26 design portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          background: "#f4f1e8",
          color: "#111111",
          padding: 48,
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            fontSize: 24,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <span>Andry Januar / A26</span>
          <span>Portfolio 2026</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                fontSize: 132,
                fontWeight: 900,
                lineHeight: 0.82,
                letterSpacing: -4,
                textTransform: "uppercase",
                maxWidth: 820,
              }}
            >
              Design with a point of view.
            </div>
            <div
              style={{
                display: "flex",
                gap: 16,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              <span>Brand Identity</span>
              <span>/</span>
              <span>UI/UX</span>
              <span>/</span>
              <span>Illustration</span>
            </div>
          </div>

          <div
            style={{
              width: 210,
              height: 210,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#111111",
              color: "#d7ff38",
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: -4,
            }}
          >
            A26
          </div>
        </div>
      </div>
    ),
    size,
  );
}
