import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteTitle } from "@/lib/site";

export const alt = siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public", "logo.png"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 64, background: "#f8f8f6", color: "#1f1f1f" }}>
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "white", borderRadius: 38, padding: "46px 64px", border: "1px solid #e8e7e4" }}>
        <img width={272} height={94} alt="Growgle" src={`data:image/png;base64,${logo.toString("base64")}`} style={{ marginLeft: -18, marginBottom: 16 }} />
        <div style={{ display: "flex", fontSize: 65, letterSpacing: -3.1, fontWeight: 700, lineHeight: 1.1 }}>
          Your AI-powered career compass
        </div>
        <div style={{ display: "flex", fontSize: 27, marginTop: 24, lineHeight: 1.4, color: "#444746" }}>
          Build skills, grow in your role, or explore a new direction with a personalised roadmap.
        </div>
      </div>
    </div>,
    size,
  );
}
