import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = portfolio.site.title;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px",
        backgroundColor: "#121212",
        color: "#FFFCFB",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 34,
            fontWeight: 600,
            fontStyle: "italic",
            letterSpacing: "-0.03em",
          }}
        >
          <span>FARHAN</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 20px",
            borderRadius: "999px",
            border: "1px solid rgba(255, 252, 251, 0.2)",
            fontSize: 18,
            color: "#FFFCFB",
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "999px",
              backgroundColor: "#E9281F",
            }}
          />
          <span>{portfolio.hero.status}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "980px",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 0.98,
            letterSpacing: "-0.025em",
          }}
        >
          FULL-STACK SOFTWARE DEVELOPER
        </div>
        <div
          style={{
            fontSize: 24,
            lineHeight: 1.4,
            color: "rgba(255, 252, 251, 0.72)",
          }}
        >
          B.Tech CSE (CGPA 9.03) · MERN Stack, TypeScript &amp; Python · 200+
          LeetCode · Martinovation Hackathon Winner
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(255, 252, 251, 0.16)",
          paddingTop: "24px",
          fontSize: 20,
          color: "rgba(255, 252, 251, 0.7)",
        }}
      >
        <span>{portfolio.site.name}</span>
        <span>{portfolio.contact.email}</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
