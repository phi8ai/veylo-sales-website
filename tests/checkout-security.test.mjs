import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
test('listed price is a one-time ₹99 and checkout amount is 9900 paise', () => { assert.match(app, /₹99 away/); assert.match(app, /Buy VEYLO — ₹99/); assert.match(app, /amount_paise:\s*9900/); assert.match(app, /ONE-TIME PAYMENT/); });
test('checkout, payment verification and entitlement are server mediated', () => { assert.match(app, /functions\.invoke\(['\"]create-checkout['\"]/); assert.match(app, /functions\.invoke\([\s\S]*?verify-paytm-payment/); assert.match(app, /verification\?\.verified !== true/); assert.match(app, /functions\.invoke\(['\"]get-app-access['\"]/); assert.match(app, /access\?\.entitled === true/); });
test('browser return parameters alone cannot unlock access', () => { const v=app.indexOf('verify-paytm-payment'); const g=app.indexOf("functions.invoke('get-app-access')",v); assert.ok(v>=0 && g>v); assert.match(app.slice(v,g), /verification\?\.verified !== true/); });
test('sales site has no free-web CTA or hardcoded APK download', () => { assert.doesNotMatch(app, /webAppUrl|Open VEYLO app/); assert.doesNotMatch(app, /https?:\/\/[^\s'\"]+\.apk/i); });
test('customer-care email is correct', () => { assert.match(app, /v2eylo1@gmail\.com/); });

test('admin identity is only a candidate until the server authorizes it', () => {
  assert.match(app, /ch4inmay@gmail\.com/);
  assert.match(app, /functions\.invoke\(['\"]admin-dashboard['\"]/);
  assert.match(app, /data\?\.authorized === true/);
  assert.match(app, /const isAdmin = adminStatus === 'authorized'/);
  assert.doesNotMatch(app, /const isAdmin = Boolean\([\s\S]{0,180}ch4inmay@gmail\.com/);
});
test('admin dashboard fails closed when its backend is unavailable or denies access', () => {
  assert.match(app, /setAdminStatus\('unavailable'\)/);
  assert.match(app, /setAdminStatus\('denied'\)/);
  assert.match(app, /No customer or payment data is exposed/);
});
test('admin overview is read-only until protected management actions exist', () => {
  assert.match(app, /Read-only dashboard/);
  assert.match(app, /refund, grant and revoke controls will not appear/);
});

test('sales page explains Old Self, New Self and personal Planet in a dedicated section', () => {
  assert.match(app, /id="your-journey"/);
  assert.match(app, /Your journey/);
  assert.match(app, /Old Self/);
  assert.match(app, /New Self/);
  assert.match(app, /YOUR PERSONAL PLANET/);
  assert.match(app, /not a label that defines you/);
});
