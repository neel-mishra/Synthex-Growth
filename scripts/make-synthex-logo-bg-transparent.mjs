import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const inputPath = join(root, 'public/images/synthex-logo.png');
const outputPath = join(root, 'public/images/synthex-logo.png');

const image = sharp(inputPath);
const { data, info } = await image.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
// Dark pixels (black background) → transparent
const darkThreshold = 95;
// Light pixels (white borders) → transparent
const whiteThreshold = 240;

for (let i = 0; i < data.length; i += channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const isDark = r <= darkThreshold && g <= darkThreshold && b <= darkThreshold;
  const isWhite = r >= whiteThreshold && g >= whiteThreshold && b >= whiteThreshold;
  if (isDark || isWhite) {
    data[i + 3] = 0;
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .trim({ threshold: 1 }) // crop to bounding box of non-transparent pixels
  .toFile(outputPath);

console.log('Updated synthex-logo.png: cropped to blue logo only (no black/white)');
