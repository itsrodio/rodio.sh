import { ImageResponse } from "next/og";
import { PROJECTS, SITE } from "../lib/constants";

export const ogAlt = SITE.title;
export const ogSize = {
  width: 1200,
  height: 630,
};
export const ogContentType = "image/png";

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: SITE.themeColor,
          color: SITE.accentColor,
          padding: "72px 80px",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(45, 104, 196, 0.22) 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            {/* Mini logo mark matching favicon */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                padding: "10px",
                borderRadius: "12px",
                backgroundColor: "rgba(45, 104, 196, 0.08)",
              }}
            >
              {[0, 1, 2].map((row) => (
                <div key={row} style={{ display: "flex", gap: "5px" }}>
                  {[0, 1, 2].map((col) => {
                    const isCenter = row === 1 && col === 1;
                    const isCorner =
                      (row === 0 && col === 0) || (row === 2 && col === 2);
                    return (
                      <div
                        key={col}
                        style={{
                          width: isCenter ? 8 : 6,
                          height: isCenter ? 8 : 6,
                          borderRadius: "50%",
                          backgroundColor: SITE.accentColor,
                          opacity: isCenter ? 1 : isCorner ? 0.65 : 0.3,
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: 28,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                opacity: 0.9,
              }}
            >
              {SITE.domain}
            </div>
          </div>

          <div
            style={{
              fontSize: 24,
              fontWeight: 500,
              opacity: 0.7,
              letterSpacing: "-0.01em",
            }}
          >
            {SITE.role}
          </div>
        </div>

        {/* Center / Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              lineHeight: 1.0,
            }}
          >
            Figuring things out.
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.35,
              maxWidth: "900px",
              opacity: 0.85,
            }}
          >
            {SITE.shortDescription}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(45, 104, 196, 0.25)",
            fontSize: 24,
            opacity: 0.85,
          }}
        >
          <div style={{ display: "flex", gap: "20px", fontWeight: 500 }}>
            <span>{SITE.name}</span>
            {PROJECTS.map((project) => (
              <div key={project.url} style={{ display: "flex", gap: "20px" }}>
                <span style={{ opacity: 0.4 }}>·</span>
                <span>{project.title}</span>
              </div>
            ))}
          </div>
          <div style={{ fontWeight: 500, opacity: 0.75 }}>
            {`@${SITE.githubHandle}`}
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
