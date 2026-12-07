import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {ImageResponse} from "next/og";
import {person} from "@/lib/home-content";

export const alt = `${person.name}: ${person.line}`;
export const size = {width: 1200, height: 630};
export const contentType = "image/png";

// Share card: paper, ink, the name in the display face, the blue index. No photo until the owner supplies one.
export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff"));
  return new ImageResponse(
    <div style={{width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#eeece6", color: "#121212", fontFamily: "Barlow"}}>
      <div style={{fontSize: 28, letterSpacing: 4, color: "#233abb"}}>PORTFOLIO</div>
      <div style={{display: "flex", flexDirection: "column"}}>
        <div style={{fontSize: 190, lineHeight: 0.86, textTransform: "uppercase", letterSpacing: -4}}>{person.name}</div>
        <div style={{fontSize: 44, marginTop: 28}}>{person.line}</div>
      </div>
    </div>,
    {...size, fonts: [{name: "Barlow", data: font, weight: 600, style: "normal"}]},
  );
}
