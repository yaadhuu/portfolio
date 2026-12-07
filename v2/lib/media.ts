import fs from "node:fs";
import path from "node:path";

// Server-only: lists owner-supplied media at build time. Drop files into public/media/<slug>/ and rebuild.
const IMG = /\.(jpe?g|png|webp|avif|gif)$/i;
const VID = /\.(mp4|webm)$/i;

export type Media = { src: string; kind: "image" | "video"; alt: string };

export function projectMedia(slug: string): Media[] {
  const dir = path.join(process.cwd(), "public", "media", slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMG.test(f) || VID.test(f))
    .sort()
    .map((f) => ({
      src: `/media/${slug}/${encodeURIComponent(f)}`,
      kind: VID.test(f) ? "video" : "image",
      // file names double as captions: "01-first-prize.jpg" -> "first prize"
      alt: f.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " "),
    }));
}

export const hasResumePdf = () => fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
