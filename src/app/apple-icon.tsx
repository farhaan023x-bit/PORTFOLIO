import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#121212",
        color: "#FFFCFB",
        fontSize: 108,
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
