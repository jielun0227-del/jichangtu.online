import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = fs.readdirSync(root);
const keyFile = files.find(f => /^[a-f0-9]{32}\.txt$/i.test(f));

if (!keyFile) {
  console.error('IndexNow key file not found');
  process.exit(1);
}

const key = fs.readFileSync(path.join(root, keyFile), 'utf8').trim();
const host = 'jichangtu.online';
const keyLocation = `https://${host}/${keyFile}`;

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);

console.log(`Submitting ${urls.length} URLs for ${host} using key file ${keyFile}...`);

const payload = JSON.stringify({
  host,
  key,
  keyLocation,
  urlList: urls
});

const endpoints = [
  'https://api.indexnow.org/IndexNow',
  'https://www.bing.com/indexnow'
];

for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      body: payload
    });
    console.log(`[${res.status}] ${endpoint}: ${res.statusText}`);
  } catch (err) {
    console.error(`Failed to submit to ${endpoint}:`, err);
  }
}
