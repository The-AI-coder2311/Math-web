// Checks that every lesson video in src/content/en/videos.yaml still exists on YouTube.
// Run it once a year with: npm run videos
// It asks YouTube's public oEmbed address about each video, which needs no key.
// A video that was removed or made private is listed, so you can replace it.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const { lessons } = parse(readFileSync('src/content/en/videos.yaml', 'utf8'));
const videos = Object.entries(lessons).flatMap(([lesson, list]) => list.map((video) => ({ lesson, ...video })));
const missing = [];
let checked = 0;

for (const video of videos) {
  const url = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${video.id}`)}`;
  try {
    const response = await fetch(url);
    if (response.ok) checked++;
    else missing.push({ ...video, reason: `YouTube answered ${response.status}` });
  } catch (error) {
    missing.push({ ...video, reason: `couldn't reach YouTube (${error.message})` });
  }
}

for (const video of missing) console.log(`MISSING  ${video.lesson}: "${video.title}" (${video.id}), ${video.reason}`);
console.log(`\nVideo check: ${checked} of ${videos.length} videos are still on YouTube.`);
if (missing.length) process.exit(1);
