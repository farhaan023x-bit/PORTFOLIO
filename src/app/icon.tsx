import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#121212",
        borderRadius: "7px",
        border: "1px solid rgba(255, 252, 251, 0.2)",
        color: "#FFFCFB",
        fontSize: 20,
        fontWeight: 700,
        fontStyle: "italic",
        letterSpacing: "-0.04em",
      }}
    >
      <span>F</span>
    </div>,
    {
      ...size,
    }
  );
}
