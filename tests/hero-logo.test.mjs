import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import '../scripts/register-ts.mjs';
import {
  codifikaLogoPoints,
  codifikaMaskWidth,
  codifikaMaskHeight,
  codifikaMaskCount,
} from '../lib/webgl/codifika-mask.ts';

test('particle silhouette stays inside the official symbol and fits the geometry budget', async () => {
  const manifest = JSON.parse(await readFile('tests/fixtures/hero-logo-source.json', 'utf8'));
  const source = await readFile('public/images/CodifikaLogo.png');
  assert.equal(createHash('sha256').update(source).digest('hex'), manifest.sourceSha256);
  const { data, info } = await sharp(source)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const points = codifikaLogoPoints();
  assert.equal(points.length, codifikaMaskCount * 2);
  assert.ok(codifikaMaskCount > 5000 && codifikaMaskCount < 9000);
  assert.ok(Math.abs(codifikaMaskWidth / codifikaMaskHeight - info.width / info.height) < 0.005);
  const unique = new Set();
  for (let index = 0; index < points.length; index += 2) {
    const x = points[index],
      y = points[index + 1];
    assert.ok(x > 0 && x < 1 && y > 0 && y < 1);
    const pixel =
      (Math.floor(y * info.height) * info.width + Math.floor(x * info.width)) * info.channels;
    assert.ok(data[pixel + 3] >= 160, 'Particles must stay on opaque branded geometry');
    unique.add(`${x},${y}`);
  }
  assert.equal(unique.size, codifikaMaskCount);
  const svg = await readFile('public/images/hero-codifika-particles.svg');
  assert.equal(createHash('sha256').update(svg).digest('hex'), manifest.svgSha256);
  assert.ok(svg.length < 20000);
  assert.doesNotMatch(
    svg.toString(),
    /<(?:script|image|foreignObject)\b|https?:\/\/(?!www\.w3\.org\/2000\/svg)/i,
  );
});
