import { mkdir, copyFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// Finite original public media, copied into the immutable paths used by the app.
const media = JSON.parse(readFileSync(new URL('./netlify-media.json', import.meta.url), 'utf8'));
const root = resolve(process.env.NETLIFY_MEDIA_OUTPUT || 'dist/client');
async function copy(item) {
  if (!item.path.startsWith('/__l5e/assets-v1/') || item.path.includes('..')) throw new Error('Invalid media path');
  const source = resolve('public', '.' + item.path);
  if (!(await stat(source)).size) throw new Error(`Empty repository media: ${item.path}`);
  const destination = resolve(root, '.' + item.path);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}
for (let index = 0; index < media.length; index += 4) {
  await Promise.all(media.slice(index, index + 4).map(copy));
}
console.log(`Bundled ${media.length} images and fonts for Netlify.`);