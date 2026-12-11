import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/prelaunch.css', import.meta.url), 'utf8');

test('pre-launch page offers an email reservation and explicit consent', () => {
  assert.match(app, /Reserve my spot/);
  assert.match(app, /type="email"/);
  assert.match(app, /I agree to receive one email when VEYLO launches/);
  assert.match(app, /consent: true/);
});

test('pre-order submission uses the secure Supabase Edge Function', () => {
  assert.match(app, /functions\.invoke\('preorder-signup'/);
  assert.match(app, /data\?\.ok !== true/);
  assert.match(app, /VITE_SUPABASE_URL/);
  assert.match(app, /VITE_SUPABASE_ANON_KEY/);
});

test('campaign page has no payment, checkout, Google sign-in or APK download flow', () => {
  assert.doesNotMatch(app, /Paytm|create-checkout|verify-paytm-payment|get-app-access/i);
  assert.doesNotMatch(app, /Buy VEYLO|Sign in to buy|\.apk/i);
  assert.doesNotMatch(app, /signInWithOAuth|Continue with Google/i);
});

test('all seven Growth journey features are described', () => {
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
