// Gera public/img/<foto>-<largura>.webp para a publicação no GitHub Pages.
import { mkdir, readFile, readdir } from "node:fs/promises";
import { parse } from "node:path";
import sharp from "sharp";

const widths = JSON.parse(await readFile("src/lib/image-widths.json", "utf8"));
await mkdir("public/img", { recursive: true });

for (const file of await readdir("public/images")) {
  if (!file.endsWith(".jpg")) continue;
  await Promise.all(
    widths.map((width) =>
      sharp(`public/images/${file}`)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(`public/img/${parse(file).name}-${width}.webp`),
    ),
  );
}
