import sharp from "sharp";
import pattern from "../components/proof/pattern.json" with { type: "json" };

// Use the encoded proof as source so both renderers see the same pixels.
export async function preparePlate(proof, destination) {
  const { data, info } = await sharp(proof).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const offset = (y * info.width + x) * 3;
      const tone = (data[offset] * 0.2126 + data[offset + 1] * 0.7152 + data[offset + 2] * 0.0722) / 255;
      const row = Math.floor(y / pattern.cell) % 4;
      const column = Math.floor(x / pattern.cell) % 4;
      const threshold = (pattern.thresholds[row * 4 + column] + 0.5) / 16;
      data.set(tone >= threshold ? pattern.paper : pattern.ink, offset);
    }
  }
  await sharp(data, {raw: info}).png({palette: true, colours: 2, dither: 0}).toFile(destination);
}

