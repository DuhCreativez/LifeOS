// Run from repository root: node tests/branding-smoke.cjs
const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'), manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8')), worker=fs.readFileSync('sw.js','utf8');
assert.equal(manifest.name,'LifeOS \u2014 Life Organizing System');
assert.equal(manifest.short_name,'LifeOS');
assert.equal(manifest.id,'./');
assert.equal(manifest.start_url,'./');
assert.equal(manifest.scope,'./');
assert.match(html,/<title>LifeOS \u2014 Life Organizing System \u00b7 Build 11\.11\.10\.1<\/title>/);
assert.equal((html.match(/Life Organizing System/g)||[]).length,3);
assert.match(html,/Personalize your organizing system/);
assert.match(html,/LifeOS\.live\.v2/);
assert.match(worker,/cacheName=prefix\+'11\.11\.10\.1'/);
assert.doesNotMatch(html+JSON.stringify(manifest),/personal operating system|life operating system|your life\. your resources\. your direction/i);
assert.match(fs.readFileSync('README.md','utf8'),/LifeOS \u2014 Life Organizing System/);
assert.match(fs.readFileSync('PRODUCT_POSITIONING.md','utf8'),/No tagline is approved/);
console.log('PASS branding, PWA identity, storage key, cache, and documentation');
