import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'docs', 'media');
const PORT = 3105;
const BASE_URL = `http://127.0.0.1:${PORT}`;

fs.mkdirSync(OUT_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // server still booting
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function savePng(rawBuffer, outPath, targetWidth) {
  let img = sharp(rawBuffer);
  if (targetWidth) {
    img = img.resize({ width: targetWidth, withoutEnlargement: true });
  }
  await img.png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(outPath);
  const stat = fs.statSync(outPath);
  console.log(`  ✓ ${path.basename(outPath)} (${Math.round(stat.size / 1024)} KB)`);
}

async function setThemeAndGoto(page, route, theme, scrollY = 0) {
  await page.addInitScript((t) => {
    try {
      localStorage.setItem('dsc-theme', t);
      document.documentElement.dataset.theme = t;
    } catch {}
  }, theme);

  await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
  await page.evaluate(async (t) => {
    localStorage.setItem('dsc-theme', t);
    document.documentElement.dataset.theme = t;
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  }, theme);

  // Wait for initial GSAP/Framer reveals to complete cleanly
  await page.waitForTimeout(1050);

  if (scrollY > 0) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrollY);
    await page.waitForTimeout(1050);
  }
}

async function main() {
  console.log(`Starting Next.js production server on ${BASE_URL}...`);
  const nextScript = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [nextScript, 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  server.stdout.on('data', (d) => process.stdout.write(`[next] ${d.toString()}`));
  server.stderr.on('data', (d) => process.stderr.write(`[next err] ${d.toString()}`));

  let browser;
  try {
    await waitForServer(BASE_URL);
    console.log('Server ready! Launching Chromium...');
    browser = await chromium.launch({ headless: true });

    // --- DESKTOP SHOTS (1440x900 @2x, saved at 1920px wide crisp PNG) ---
    const desktopCaptures = [
      { file: 'home-light.png', route: '/', theme: 'light', scrollY: 0 },
      { file: 'home-dark.png', route: '/', theme: 'dark', scrollY: 0 },
      { file: 'home-divisions-dark.png', route: '/', theme: 'dark', scrollY: 740 },
      { file: 'events-light.png', route: '/events', theme: 'light', scrollY: 0 },
      { file: 'events-dark.png', route: '/events', theme: 'dark', scrollY: 0 },
      { file: 'event-detail-dark.png', route: '/events/roblox-studio-virtual-world', theme: 'dark', scrollY: 0 },
      { file: 'event-docs-dark.png', route: '/events/roblox-studio-virtual-world', theme: 'dark', scrollY: 1620 },
      { file: 'divisions-light.png', route: '/divisions', theme: 'light', scrollY: 0 },
      { file: 'divisions-dark.png', route: '/divisions', theme: 'dark', scrollY: 0 },
      { file: 'team-light.png', route: '/team', theme: 'light', scrollY: 0 },
      { file: 'team-dark.png', route: '/team', theme: 'dark', scrollY: 0 },
    ];

    console.log('Capturing Desktop screenshots (1440×900 @2x)...');
    for (const shot of desktopCaptures) {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
        colorScheme: shot.theme,
      });
      const page = await ctx.newPage();
      await setThemeAndGoto(page, shot.route, shot.theme, shot.scrollY);
      const buf = await page.screenshot({ type: 'png' });
      await savePng(buf, path.join(OUT_DIR, shot.file), 1920);
      await ctx.close();
    }

    // --- DESKTOP INTERACTIVE CHATBOT SHOT ---
    console.log('Capturing Ask DSC AI Chatbot screenshot...');
    {
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
        colorScheme: 'dark',
      });
      const page = await ctx.newPage();
      await page.route('**/api/chatbot', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            source: 'ai',
            reply:
              'Bergabung di **DSC UHAMKA** 100% gratis tanpa formulir! Cukup masuk langsung ke kanal resmi kami di [Komunitas Discord DSC UHAMKA](https://discord.com/invite/ew8JcEjr6D) atau [WhatsApp Community](https://linktr.ee/gdsc.uhamka). Kamu bisa eksplor 3 divisi inti: **The Pixels** (UI/UX), **The Vectors** (Web & Mobile), dan **The Cyphers** (Cloud & Security).',
          }),
        });
      });
      await setThemeAndGoto(page, '/', 'dark', 0);
      await page.click('.chat-trigger');
      await page.waitForSelector('#chat-question', { state: 'visible' });
      await page.fill('#chat-question', 'Gimana cara gabung DSC UHAMKA dan ada divisi apa saja?');
      await page.click('.chat-actions button[type="submit"], .chat-actions button.primary');
      await page.waitForSelector('.chat-message:not(.from-you)', { state: 'visible' });
      await page.waitForTimeout(450);
      const buf = await page.screenshot({ type: 'png' });
      await savePng(buf, path.join(OUT_DIR, 'chatbot-dark.png'), 1920);
      await ctx.close();
    }

    // --- MOBILE SHOTS (390x844 @2x -> 780x1688 crisp PNG) ---
    const mobileCaptures = [
      { file: 'mobile-home-light.png', route: '/', theme: 'light', scrollY: 0 },
      { file: 'mobile-home-dark.png', route: '/', theme: 'dark', scrollY: 0 },
      { file: 'mobile-events-dark.png', route: '/events', theme: 'dark', scrollY: 0 },
      { file: 'mobile-team-light.png', route: '/team', theme: 'light', scrollY: 0 },
    ];

    console.log('Capturing Mobile screenshots (390×844 @2x)...');
    for (const shot of mobileCaptures) {
      const ctx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        colorScheme: shot.theme,
      });
      const page = await ctx.newPage();
      await setThemeAndGoto(page, shot.route, shot.theme, shot.scrollY);
      const buf = await page.screenshot({ type: 'png' });
      await savePng(buf, path.join(OUT_DIR, shot.file), 780);
      await ctx.close();
    }

    console.log('All screenshots captured successfully in docs/media/!');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
    if (process.platform === 'win32' && server.pid) {
      spawn('taskkill', ['/pid', String(server.pid), '/f', '/t'], { stdio: 'ignore' });
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
