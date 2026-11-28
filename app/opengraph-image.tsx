import { ImageResponse } from "next/og";
import { getContent } from "@/lib/db";
import { themes, type ThemeKey } from "@/lib/themes";

export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when the link is shared on LinkedIn, WhatsApp, X, Slack...
export default async function Image() {
  const { settings: s, skills } = await getContent();
  const p = (themes[s.theme as ThemeKey] ?? themes.blue).p;
  const acc = /^#[0-9a-f]{6}$/i.test(s.accent) ? s.accent : p[4];
  const chips = skills.filter((k) => k.level === "Core").slice(0, 4).map((k) => k.name);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: `linear-gradient(135deg, ${p[0]}, ${p[1]})`, color: p[2] }}>
        <div style={{ display: "flex", fontSize: 30, color: acc }}>{"ak@portfolio:~$"}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>{s.name}</div>
          <div style={{ display: "flex", fontSize: 46, color: acc, marginTop: 18 }}>{s.role}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {chips.map((c) => (
            <div key={c} style={{ display: "flex", fontSize: 26, padding: "10px 22px", borderRadius: 999, border: `2px solid ${acc}`, color: p[2] }}>{c}</div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
