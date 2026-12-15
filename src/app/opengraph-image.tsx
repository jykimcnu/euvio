import { ImageResponse } from "next/og";

export const alt = "EuVio Inc. | Akkermansia muciniphila: Beyond Probiotics, Toward Therapeutics";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(160deg, #12345c 0%, #0b1d37 45%, #081321 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, color: "#a5f3fc", display: "flex" }}>
          Akkermansia muciniphila · Precision Neurobiome
        </div>
        <div style={{ fontSize: 100, fontWeight: 800, marginTop: 24, display: "flex" }}>EuVio Inc.</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#dbeafe", display: "flex" }}>
          Beyond Probiotics, Toward Therapeutics
        </div>
      </div>
    ),
    { ...size }
  );
}
