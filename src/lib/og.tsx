import { ImageResponse } from "next/og";

// Share cards (what LinkedIn, iMessage and Slack show when the link is pasted).
// Styled like a hang tag: paper background, black type, the price in red.
export const ogSize = { width: 1200, height: 630 };

const PAPER = "#f6f5f1";
const INK = "#111111";
const MUTED = "#6b6a66";
const ACCENT = "#9c2b1f";

export function tagCard({
  eyebrow,
  title,
  price,
  footer,
  number,
}: {
  eyebrow: string;
  title: string;
  price?: string;
  footer: string;
  number?: string;
}) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PAPER, color: INK, padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 12, fontWeight: 700 }}>JKC</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: MUTED, textTransform: "uppercase" }}>{eyebrow}</div>
            <div style={{ display: "flex", fontSize: title.length > 32 ? 60 : 76, lineHeight: 1.05, marginTop: 16, maxWidth: 760 }}>{title}</div>
            {price && <div style={{ display: "flex", fontSize: 34, color: ACCENT, marginTop: 28 }}>{price}</div>}
          </div>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: MUTED, textTransform: "uppercase" }}>{footer}</div>
        </div>
        {number && (
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end", width: 330, background: "#e9e7e0", padding: 28, fontSize: 150, fontWeight: 300, letterSpacing: -6 }}>
            {number}
          </div>
        )}
      </div>
    ),
    ogSize,
  );
}
