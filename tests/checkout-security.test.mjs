import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
test('listed price is a one-time ₹99 and checkout amount is 9900 paise', () => { assert.match(app, /₹99 away/); assert.match(app, /Buy VEYLO — ₹99/); assert.match(app, /amount_paise:\s*9900/); assert.match(app, /ONE-TIME PAYMENT/); });
test('checkout, payment verification and entitlement are server mediated', () => { assert.match(app, /functions\.invoke\(['\"]create-checkout['\"]/); assert.match(app, /functions\.invoke\([\s\S]*?verify-paytm-payment/); assert.match(app, /verification\?\.verified !== true/); assert.match(app, /functions\.invoke\(['\"]get-app-access['\"]/); assert.match(app, /access\?\.entitled === true/); });
test('browser return parameters alone cannot unlock access', () => { const v=app.indexOf('verify-paytm-payment'); const g=app.indexOf("functions.invoke('get-app-access')",v); assert.ok(v>=0 && g>v); assert.match(app.slice(v,g), /verification\?\.verified !== true/); });
test('sales site has no free-web CTA or hardcoded APK download', () => { assert.doesNotMatch(app, /webAppUrl|Open VEYLO app/); assert.doesNotMatch(app, /https?:\/\/[^\s'\"]+\.apk/i); });
test('customer-care email is correct', () => { assert.match(app, /v2eylo1@gmail\.com/); });
