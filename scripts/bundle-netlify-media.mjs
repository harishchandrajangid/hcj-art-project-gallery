import { mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// Finite original public media, copied into the immutable paths used by the app.
const media = JSON.parse(readFileSync(new URL('./netlify-media.json', import.meta.url), 'utf8'));
const root = resolve(process.env.NETLIFY_MEDIA_OUTPUT || 'dist/client');
async function copy(item) {
  if (!item.path.startsWith('/__l5e/assets-v1/') || item.path.includes('..')) throw new Error('Invalid media path');
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(item.source, { signal: AbortSignal.timeout(60000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const type = response.headers.get('content-type') || '';
      if (type.includes('text/html')) throw new Error('Expected media, received HTML');
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (!bytes.length) throw new Error('Empty media response');
      const destination = resolve(root, '.' + item.path);
      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, bytes);
      return;
    } catch (error) {
      if (attempt === 2) throw new Error(`Cannot bundle ${item.source}: ${error.message}`);
    }
  }
}
for (let index = 0; index < media.length; index += 4) {
  await Promise.all(media.slice(index, index + 4).map(copy));
}
console.log(`Bundled ${media.length} images and fonts for Netlify.`);