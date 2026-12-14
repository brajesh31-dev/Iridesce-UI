// Capture deterministically stepped frames with documented, typed actions.
// node look.mjs URL TAG OUT.png "0:e.setHolding(true)" "0,0.5,1"
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const tags = new Set(['iridesce-slider', 'iridesce-dial', 'iridesce-hold-button', 'iridesce-menu',
  'iridesce-fab', 'iridesce-notifications', 'iridesce-pull-refresh', 'iridesce-tags']);
const [url, tag, out, script = '', frames = '0,0.5,1,1.5,2'] = process.argv.slice(2);
const reject = (message) => { throw new Error(message); };
if (!url || !tags.has(tag) || !out || !out.endsWith('.png')) reject('Expected a trusted HTTP(S) preview URL, a supported Iridesce tag, and a PNG output.');
const target = new URL(url);
if (!['http:', 'https:'].includes(target.protocol) || target.username || target.password) reject('Use an HTTP(S) URL without credentials.');
const width = Number(process.env.W || 760);
if (!Number.isInteger(width) || width < 280 || width > 1600) reject('W must be an integer from 280 to 1600.');
const timestamp = (text) => {
  const value = Number(text);
  if (!/^\d+(?:\.\d+)?$/.test(text) || !Number.isFinite(value) || value < 0 || value > 30) reject('Frame and action times must be in [0, 30] seconds.');
  return value;
};
const times = frames.split(',').map((t) => timestamp(t.trim()));
if (!times.length || times.length > 24 || times.some((t, i) => i && t < times[i - 1])) reject('Request 1–24 ordered frame times.');
const actions = script.split(';').map((s) => s.trim()).filter(Boolean).map((part) => {
  const match = /^(\d+(?:\.\d+)?)\s*:\s*e\.setHolding\((true|false)\)$/.exec(part);
  if (!match || tag !== 'iridesce-hold-button') reject('Unsupported action. Use e.setHolding(true|false) on iridesce-hold-button.');
  return { t: timestamp(match[1]), holding: match[2] === 'true' };
}).sort((a, b) => a.t - b.t);
if (actions.length > 24) reject('Request at most 24 actions.');

const require = createRequire(process.env.PW || import.meta.url);
const { chromium } = require('playwright-core');
const dir = mkdtempSync(join(tmpdir(), 'iridesce-look-'));
const errors = [];
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium', args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2, serviceWorkers: 'block', acceptDownloads: false });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(target.toString(), { waitUntil: 'load' });
  await page.waitForFunction((name) => Boolean(document.querySelector(name)?.engine), tag);
  await page.evaluate(() => { window.IridesceUI.clock.manual = true; });
  const step = (count) => page.evaluate((n) => { for (let i = 0; i < n; i++) window.IridesceUI.clock.advance(1 / 60); }, count);
  let frame = 0;
  const moveTo = async (t) => { const next = Math.round(t * 60); await step(next - frame); frame = next; };
  const files = [];
  let index = 0;
  for (const t of times) {
    while (index < actions.length && actions[index].t <= t) {
      const action = actions[index++];
      await moveTo(action.t);
      await page.evaluate(({ name, holding }) => {
        const engine = document.querySelector(name)?.engine;
        if (typeof engine?.setHolding !== 'function') throw new Error('Hold action unavailable.');
        engine.setHolding(holding);
      }, { name: tag, holding: action.holding });
    }
    await moveTo(t);
    const file = join(dir, `frame-${files.length}.png`);
    await page.locator(tag).screenshot({ path: file });
    files.push(file);
  }
  if (errors.length) throw new Error(errors.join(' | '));
  execFileSync('magick', ['montage', ...files.flatMap((file, i) => ['-label', `${times[i]}s`, file]), '-tile', `${Math.min(files.length, 4)}x`, '-geometry', '+6+6', '-background', '#ffffff', resolve(out)]);
  console.log(`${out}: ${files.length} frames`);
} finally {
  try { await browser?.close(); } finally { rmSync(dir, { recursive: true, force: true }); }
}
