import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/prelaunch.css', import.meta.url), 'utf8');
const workflow = await readFile(new URL('../.github/workflows/build.yml', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('sales page offers VEYLO for a one-time ₹99 purchase', () => {
  assert.match(app, /Buy VEYLO[^\n]*₹99/);
  assert.match(app, /Get VEYLO[^\n]*₹99/);
  assert.match(app, /One-time price · ₹99 · No recurring subscription/);
  assert.match(app, /id="buy"/);
  assert.match(html, /one-time price of ₹99/);
});

test('pre-launch email registration has been removed', () => {
  assert.doesNotMatch(app, /Reserve my spot|Reserve your spot|preorder-signup|setEmail|setConsent/);
  assert.doesNotMatch(app, /type="email"/);
  assert.doesNotMatch(app, /I agree to receive one email when VEYLO launches/);
});

test('checkout redirects only to a configured hosted Cashfree payment link', () => {
  assert.match(app, /VITE_CASHFREE_PAYMENT_LINK/);
  assert.match(app, /window\.location\.assign\(cashfreePaymentLink\)/);
  assert.match(app, /if \(!cashfreePaymentLink\)/);
  assert.match(app, /UPI checkout is not active yet/);
  assert.match(workflow, /VITE_CASHFREE_PAYMENT_LINK: \$\{\{ secrets\.CASHFREE_PAYMENT_LINK \}\}/);
  assert.doesNotMatch(app, /cashfree_secret|app_secret|api_secret|client_secret/i);
});

test('checkout clearly states that payment is inactive until setup is complete', () => {
  assert.match(app, /Checkout is not active yet\. No payment is collected/);
  assert.match(app, /verified and the Android release is ready/);
  assert.match(app, /UPI-only Cashfree checkout/);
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
