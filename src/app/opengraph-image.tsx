import { ImageResponse } from "next/og";

export const alt = "PinProof — Under the Brochure";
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
          backgroundColor: "#F4F0E6",
          color: "#14201B",
          padding: "64px",
          border: "12px solid #14201B",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#1F4D3A",
          }}
        >
          <span>PINPROOF · CONCEPT PROTOTYPE</span>
          <span>SAMPLE DATA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Under the Brochure.
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.35,
              color: "#43524B",
              maxWidth: "920px",
            }}
          >
            Know the neighbourhood before you buy the home: what is known, how
            sure we are, and what is still unknown.
          </div>
        </div>

        <div style={{ display: "flex", gap: "18px", fontSize: 20 }}>
          <span
            style={{
              padding: "10px 18px",
              border: "2px solid #1F4D3A",
              backgroundColor: "#E3EAE5",
              color: "#183D2E",
            }}
          >
            GOOD
          </span>
          <span
            style={{
              padding: "10px 18px",
              border: "2px solid #D99A1E",
              backgroundColor: "#F3EAD6",
              color: "#6B4904",
            }}
          >
            CAUTION
          </span>
          <span
            style={{
              padding: "10px 18px",
              border: "2px solid #B3382C",
              backgroundColor: "#EFE0DD",
              color: "#8C271D",
            }}
          >
            RISK
          </span>
          <span
            style={{
              padding: "10px 18px",
              border: "2px solid #5E6662",
              backgroundColor: "#E3DFD4",
              color: "#3B423F",
            }}
          >
            UNKNOWN
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
