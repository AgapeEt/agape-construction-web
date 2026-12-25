// Shrinks the project photos in public/sectors for the web. Run with
// `npm run images` after adding photos; ones already processed are skipped.
//
//   name.jpg      full view (hero, project page, lightbox), max 1920px
//   name-800.jpg  small version for cards and gallery thumbnails
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.join(import.meta.dirname, '..', 'public', 'sectors');
const SMALL = /-800\.jpg$/;

const files = (await readdir(ROOT, { recursive: true }))
  .filter((f) => f.endsWith('.jpg') && !SMALL.test(f))
  .map((f) => path.join(ROOT, f));

let done = 0;
for (const file of files) {
  const smallFile = file.replace(/\.jpg$/, '-800.jpg');
  if (await stat(smallFile).catch(() => null)) continue;

  const original = await readFile(file);
  // rotate() bakes in the camera orientation, which is otherwise lost with
  // the rest of the metadata (location included).
  const encode = (size) =>
    sharp(original)
      .rotate()
      .resize({ ...size, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 74, mozjpeg: true })
      .toBuffer();

  const large = await encode({ width: 1920, height: 1920 });
  const small = await encode({ width: 800 });
  if (large.length < original.length) await writeFile(file, large);
  await writeFile(smallFile, small);
  done += 1;
}
console.log(`${done} photo(s) optimised, ${files.length - done} already done`);
