import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/media");
const projects = "bliss trueflood fedsentry studymind lyra dithering compparity ozilly primetrade devos ocr-glasses".split(" ");
const files = (await readdir(root, {recursive: true, withFileTypes: true}))
  .filter(entry => entry.isFile())
  .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"));
const expected = ["me/portrait.jpg", "me/avatar.png", ...projects.flatMap(slug =>
  [slug + "/cover.jpg", slug + "/shot-01.png", slug + "/demo.mp4"])];
const missing = expected.filter(slot => !files.includes(slot));
for (const folder of ["interests", "honors"]) {
  if (!files.some(file => file.startsWith(folder + "/") && /\.(png|jpe?g|webp|mp4)$/i.test(file))) missing.push(folder + "/");
}
const temporary = files.filter(file => file.startsWith("_temp/") && /\.(png|jpe?g|webp)$/i.test(file))
  .map(file => file.slice(6)).filter(slot => !files.includes(slot)).sort();
if (temporary.length) console.warn("Temporary media active (" + temporary.length + "):\n" + temporary.join("\n"));
const images = files.filter(file => !file.startsWith("_temp/") && /\.(png|jpe?g|webp)$/i.test(file));
for (const file of images) {
  const destination = path.join("public/media-derived", file);
  await mkdir(path.dirname(destination), { recursive: true });
  const proof = destination + ".webp";
  await sharp(path.join(root, file)).rotate().flatten({ background: "#f7f8f5" })
    .resize({width: 1200, height: 1200, fit: "inside", withoutEnlargement: true})
    .webp({quality: 88}).toFile(proof);
  await sharp(proof).resize({width: 480, withoutEnlargement: true})
    .webp({quality: 90}).toFile(destination + "-small.webp");
}
console.log("Prepared images:", images.length, "| Open media slots:", missing.length);
if (missing.length) console.log(missing.join(", "));

