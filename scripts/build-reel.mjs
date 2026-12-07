/**
 * Builds the Work page reel frames: one 1920x1200 "slide" per discipline (and per featured client) in a COMCO colour,
 * with three of its photos laid on it as tilted paper prints. The stand-ins are tiny, so a print is never
 * enlarged past 4x its source; the colour carries the full screen. Prints sit in a central column so a phone
 * (which shows only the middle of the frame) still sees the front print whole.
 *
 * Run: npm run reel   (writes src/assets/media/reel/<frame>.jpg)
 * When high-res originals arrive, a frame can simply be replaced by one real photo.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const W = 1920, H = 1200;
const MEDIA = 'src/assets/media';
const OUT = `${MEDIA}/reel`;
const COLORS = { red: '#b3201f', burgundy: '#7a1716', ink: '#1d1c1b' };
const PAPER = { r: 251, g: 248, b: 243, alpha: 1 };

const frames = {
  social: { bg: COLORS.red, photos: ['hospitality/feed-pidekeai', 'monarca/feed-monarca', 'hospitality/feed-misraices'] },
  monarca: { bg: COLORS.ink, photos: ['monarca/spin', 'monarca/cable-row', 'monarca/owners'] },
  photo: { bg: COLORS.burgundy, photos: ['portraits/heist', 'hospitality/chef-plate', 'portraits/white-suit'] },
  activations: { bg: COLORS.red, photos: ['activations/dewars-bottle', 'activations/bartenders', 'activations/bacardi-wall'] },
  video: { bg: COLORS.ink, photos: ['hospitality/reel-brasas', 'hospitality/reel-trompos', 'hospitality/reel-misraices'] },
  events: { bg: COLORS.burgundy, photos: ['events/jameson', 'events/pudges-night', 'artists/red-stage-duo'] },
  design: { bg: COLORS.red, photos: ['design/food-promo', 'design/midnight-crisis', 'design/billboard'] },
};
// back-left, back-right, front: offset from centre, tilt, and how big each may be (px, on the 1920 canvas).
const slots = [
  { dx: -250, dy: 30, tilt: -7, max: 640 },
  { dx: 250, dy: -20, tilt: 6, max: 640 },
  { dx: 0, dy: 10, tilt: -1.5, max: 760 },
];

async function print(key, slot) {
  const file = sharp(`${MEDIA}/${key}.png`);
  const { width, height } = await file.metadata();
  const scale = Math.min(4, slot.max / width, slot.max / height);
  const w = Math.round(width * scale), h = Math.round(height * scale);
  const side = Math.round(Math.max(12, w * 0.045)), bottom = side * 3;
  const photo = await file.resize(w, h, { kernel: 'lanczos3' }).toBuffer();
  const paper = await sharp(photo)
    .extend({ top: side, left: side, right: side, bottom, background: PAPER })
    .png().toBuffer();
  const pw = w + side * 2, ph = h + side + bottom;
  const pad = 70;
  const shadow = await sharp({ create: { width: pw, height: ph, channels: 4, background: { r: 30, g: 0, b: 0, alpha: 0.5 } } })
    .extend({ top: pad, left: pad, right: pad, bottom: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .blur(26).png().toBuffer();
  const layer = await sharp(shadow)
    .composite([{ input: paper, top: pad - 18, left: pad }]) // the print sits above its shadow
    .png().toBuffer();
  const turned = await sharp(layer).rotate(slot.tilt, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const m = await sharp(turned).metadata();
  return { input: turned, left: Math.round(W / 2 + slot.dx - m.width / 2), top: Math.round(H / 2 + slot.dy - m.height / 2) };
}

await mkdir(OUT, { recursive: true });
for (const [name, f] of Object.entries(frames)) {
  const layers = [];
  for (let i = 0; i < 3; i++) layers.push(await print(f.photos[i], slots[i]));
  await sharp({ create: { width: W, height: H, channels: 3, background: f.bg } })
    .composite(layers)
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(`${OUT}/${name}.jpg`);
  console.log('wrote', `${OUT}/${name}.jpg`);
}
