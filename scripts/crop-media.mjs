// Cuts individual stand-in images out of the Canva slide thumbnails (source/canva-slides).
// Usage: npm run media. Boxes live in scripts/crop-map.json as [left, top, right, bottom].
// When original high-resolution files arrive, drop them into src/assets/media/<project>/ with the
// same file name and set their status to "final" in src/data/media-status.ts. No layout changes needed.
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';

const map = JSON.parse(await readFile(new URL('./crop-map.json', import.meta.url), 'utf8'));
let count = 0;
for (const [project, items] of Object.entries(map)) {
  if (project.startsWith('_')) continue;
  const dir = new URL(`../src/assets/media/${project}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  for (const [name, [slide, [l, t, r, b]]] of Object.entries(items)) {
    await sharp(new URL(`../source/canva-slides/${slide}.png`, import.meta.url).pathname)
      .extract({ left: l, top: t, width: r - l, height: b - t })
      .png()
      .toFile(new URL(`${name}.png`, dir).pathname);
    count++;
  }
}
console.log(`Cropped ${count} images into src/assets/media/`);
