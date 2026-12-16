import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/prelaunch.css', import.meta.url), 'utf8');
const workflow = await readFile(new URL('../.github/workflows/build.yml', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('sales page offers a free Android APK install', () => {
  assert.match(app, /id="install"/);
  assert.match(app, /Install VEYLO/);
  assert.match(app, /Free to download · Free to use/);
  assert.equal((app.match(/href={apkDownloadUrl}/g) || []).length, 3);
  assert.doesNotMatch(app, /goTo\('install'\)/);
  assert.match(app, /const apkDownloadUrl = '\.\/VEYLO\.apk'/);
  assert.match(workflow, /Add VEYLO APK to website files/);
  assert.match(workflow, /public\/VEYLO\.apk/);
  assert.doesNotMatch(app, /₹99|Cashfree|VITE_CASHFREE_PAYMENT_LINK|beginCheckout|id="buy"/i);
  assert.match(html, /Download the free Android app/);
});

test('pre-launch email registration has been removed', () => {
  assert.doesNotMatch(app, /Reserve my spot|Reserve your spot|preorder-signup|setEmail|setConsent/);
  assert.doesNotMatch(app, /type="email"/);
  assert.doesNotMatch(app, /I agree to receive one email when VEYLO launches/);
});

test('footer shows the requested VEYLO and after.pxel contacts', () => {
  assert.match(app, /mailto:v1eylo2@gmail\.com/);
  assert.match(app, /mailto:after\.pxel@gmail\.com/);
  assert.match(app, /Built by team after\.pxel/);
  assert.match(app, /Need a project\? We build websites and launch apps/);
});

test('all seven Growth journey features remain on the page', () => {
  for (const feature of ['Old Self', 'Turning Points', 'Reflections', 'New Self', 'Time Capsule', 'Unsent Letter', 'The Evolution']) {
    assert.ok(app.includes(feature), feature + ' should be present');
  }
});

test('walkthrough video and accessible motion preferences remain', () => {
  assert.match(app, /VEYLO-feature-walkthrough-web\.mp4/);
  assert.match(app, /<video controls playsInline/);
  assert.match(styles, /@media\(max-width:680px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});
