import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/prelaunch.css', import.meta.url), 'utf8');
const workflow = await readFile(new URL('../.github/workflows/build.yml', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('sales page presents VEYLO as a ₹99 one-time purchase', () => {
  assert.match(app, /Buy VEYLO · ₹99/);
  assert.match(app, /Get VEYLO — ₹99/);
  assert.match(app, /One-time price · ₹99/);
  assert.match(html, /one-time price of ₹99/);
  assert.doesNotMatch(app, /Reserve my spot|Reserve your launch spot|preorder-signup/);
});

test('UPI checkout redirects only when an approved hosted link is configured', () => {
  assert.match(app, /VITE_CASHFREE_PAYMENT_LINK/);
  assert.match(app, /if \(!cashfreePaymentLink\)/);
  assert.match(app, /window\.location\.assign\(cashfreePaymentLink\)/);
  assert.match(app, /UPI checkout is not active yet\. No payment has been taken\./);
  assert.match(workflow, /VITE_CASHFREE_PAYMENT_LINK: \$\{\{ secrets\.CASHFREE_PAYMENT_LINK \}\}/);
});

test('merchant credentials are never embedded in client code', () => {
  assert.doesNotMatch(app, /CASHFREE_APP_ID|CASHFREE_SECRET_KEY|x-client-secret/i);
  assert.doesNotMatch(workflow, /CASHFREE_APP_ID|CASHFREE_SECRET_KEY|x-client-secret/i);
});

test('all seven Growth journey features remain described', () => {
  for (const feature of ['Old Self', 'Turning Points', 'Reflections', 'New Self', 'Time Capsule', 'Unsent Letter', 'The Evolution']) {
    assert.ok(app.includes(feature), feature + ' should be present');
  }
});

test('the real VEYLO walkthrough video remains embedded', () => {
  assert.match(app, /VEYLO-feature-walkthrough-web\.mp4/);
  assert.match(app, /<video controls playsInline/);
});

test('mobile and reduced-motion styles are included', () => {
  assert.match(styles, /@media\(max-width:680px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});
