import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#60a5fa",
          fontWeight: 800,
          borderRadius: "8px",
          border: "1px solid rgba(96, 165, 250, 0.3)",
        }}
      >
        H
      </div>
    ),
    {
      ...size,
    }
  );
}
