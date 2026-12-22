import { ImageResponse } from "next/og";
import { SITE } from "../lib/constants";

export const contentType = "image/png";

interface IconOptions {
  size: { width: number; height: number };
  isRounded?: boolean;
}

export function createIconResponse({ size, isRounded = true }: IconOptions) {
  const dot = Math.round(size.height * 0.14);
  const gap = Math.round(size.height * 0.11);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap,
        backgroundColor: SITE.themeColor,
        borderRadius: isRounded ? "26%" : "0px",
      }}
    >
      {[0, 1, 2].map((row) => (
        <div key={row} style={{ display: "flex", gap }}>
          {[0, 1, 2].map((col) => {
            const isCenter = row === 1 && col === 1;
            const isCorner = (row === 0 && col === 0) || (row === 2 && col === 2);
            return (
              <div
                key={col}
                style={{
                  width: isCenter ? dot * 1.35 : dot,
                  height: isCenter ? dot * 1.35 : dot,
                  borderRadius: "50%",
                  backgroundColor: SITE.accentColor,
                  opacity: isCenter ? 1 : isCorner ? 0.65 : 0.3,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>,
    { ...size },
  );
}
