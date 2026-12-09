import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = process.cwd();
const MEDIA_DIR = path.join(ROOT, 'docs', 'media');

function toDataUri(filePath, mime = 'image/png') {
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function buildBannerHtml({ mode, width, height, isSocial }) {
  const isDark = mode === 'dark';
  const fontDisplay = toDataUri(
    path.join(ROOT, 'node_modules', '@fontsource-variable', 'plus-jakarta-sans', 'files', 'plus-jakarta-sans-latin-wght-normal.woff2'),
    'font/woff2'
  );
  const fontSans = toDataUri(
    path.join(ROOT, 'node_modules', '@fontsource-variable', 'inter', 'files', 'inter-latin-wght-normal.woff2'),
    'font/woff2'
  );
  const logoUri = toDataUri(path.join(ROOT, 'public', 'images', 'Logo-Dsc-Uhamka-HD.png'), 'image/png');
  const desktopShot = toDataUri(path.join(MEDIA_DIR, isDark ? 'home-dark.png' : 'home-light.png'), 'image/png');
  const mobileShot = toDataUri(path.join(MEDIA_DIR, isDark ? 'mobile-home-dark.png' : 'mobile-home-light.png'), 'image/png');

  const bg = isDark ? '#0B0F17' : '#FAFBFC';
  const cardBg = isDark ? 'rgba(18, 24, 36, 0.85)' : 'rgba(255, 255, 255, 0.92)';
  const ink = isDark ? '#F1F5F9' : '#111827';
  const muted = isDark ? '#94A3B8' : '#4B5563';
  const border = isDark ? 'rgba(255, 255, 255, 0.11)' : 'rgba(15, 23, 42, 0.09)';
  const dotColor = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(15, 23, 42, 0.075)';
  const pillBg = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(15, 23, 42, 0.045)';
  const blueText = isDark ? '#8AB4F8' : '#1A73E8';
  const shadow = isDark
    ? '0 28px 70px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.09)'
    : '0 24px 60px rgba(15, 23, 42, 0.14), 0 0 0 1px rgba(15,23,42,0.08)';

  const padX = isSocial ? 64 : 76;
  const h1Size = isSocial ? 58 : 68;
  const subSize = isSocial ? 17 : 18.5;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<style>
  @font-face {
    font-family: 'Plus Jakarta Sans';
    src: url('${fontDisplay}') format('woff2');
    font-weight: 200 800;
    font-display: block;
  }
  @font-face {
    font-family: 'Inter';
    src: url('${fontSans}') format('woff2');
    font-weight: 100 900;
    font-display: block;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${width}px;
    height: ${height}px;
    overflow: hidden;
    background: ${bg};
    color: ${ink};
    font-family: 'Inter', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    position: relative;
    width: 100%;
    height: 100%;
    padding: 0 ${padX}px;
    display: grid;
    grid-template-columns: 1.04fr 0.96fr;
    align-items: center;
    gap: 36px;
    border-radius: ${isSocial ? '0px' : '24px'};
    border: ${isSocial ? 'none' : `1px solid ${border}`};
    background-color: ${bg};
    background-image:
      radial-gradient(circle at 82% 18%, rgba(66, 133, 244, ${isDark ? '0.22' : '0.13'}), transparent 45%),
      radial-gradient(circle at 64% 88%, rgba(52, 168, 83, ${isDark ? '0.16' : '0.10'}), transparent 44%),
      radial-gradient(circle at 12% 84%, rgba(234, 67, 53, ${isDark ? '0.11' : '0.07'}), transparent 38%),
      radial-gradient(circle at 26% 12%, rgba(251, 188, 4, ${isDark ? '0.09' : '0.08'}), transparent 35%),
      radial-gradient(${dotColor} 1.25px, transparent 1.25px);
    background-size: 100% 100%, 100% 100%, 100% 100%, 100% 100%, 24px 24px;
    overflow: hidden;
  }
  /* Crisp 4-color top architectural datum bar */
  .top-bar {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
  }
  .top-bar i:nth-child(1) { background: #4285F4; }
  .top-bar i:nth-child(2) { background: #EA4335; }
  .top-bar i:nth-child(3) { background: #FBBC04; }
  .top-bar i:nth-child(4) { background: #34A853; }

  .left {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .brand-row {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 8px 16px 8px 10px;
    border-radius: 999px;
    background: ${cardBg};
    border: 1px solid ${border};
    margin-bottom: 24px;
  }
  .brand-row img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
  .brand-row span {
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${muted};
  }
  .brand-row strong {
    color: ${ink};
    font-weight: 700;
  }
  h1 {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: ${h1Size}px;
    font-weight: 800;
    line-height: 1.04;
    letter-spacing: -0.048em;
    color: ${ink};
  }
  h1 .accent {
    color: ${blueText};
  }
  .subtitle {
    margin-top: 18px;
    font-size: ${subSize}px;
    line-height: 1.6;
    color: ${muted};
    max-width: 560px;
    font-weight: 450;
  }
  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;
    margin-top: 26px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    border-radius: 999px;
    background: ${pillBg};
    border: 1px solid ${border};
    font-size: 12.5px;
    font-weight: 600;
    color: ${ink};
  }
  .dot { width: 7px; height: 7px; border-radius: 50%; }
  .dot.b { background: #4285F4; }
  .dot.r { background: #EA4335; }
  .dot.y { background: #FBBC04; }
  .dot.g { background: #34A853; }

  .meta-line {
    margin-top: 26px;
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
    font-weight: 600;
    color: ${muted};
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .meta-line .url {
    color: ${blueText};
  }

  .right {
    position: relative;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .browser-frame {
    position: relative;
    width: ${isSocial ? '540px' : '640px'};
    border-radius: 16px;
    overflow: hidden;
    background: ${isDark ? '#121824' : '#FFFFFF'};
    box-shadow: ${shadow};
    transform: translate(-12px, -8px) rotate(-1.2deg);
  }
  .browser-chrome {
    height: 30px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: ${isDark ? '#171F2E' : '#F3F4F6'};
    border-bottom: 1px solid ${border};
  }
  .chrome-dots {
    display: flex;
    gap: 6px;
  }
  .chrome-dots i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .chrome-dots i:nth-child(1) { background: #EA4335; }
  .chrome-dots i:nth-child(2) { background: #FBBC04; }
  .chrome-dots i:nth-child(3) { background: #34A853; }
  .chrome-url {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10.5px;
    color: ${muted};
    background: ${isDark ? 'rgba(0,0,0,0.28)' : 'rgba(255,255,255,0.85)'};
    padding: 3px 16px;
    border-radius: 99px;
    border: 1px solid ${border};
  }
  .browser-frame img {
    display: block;
    width: 100%;
    height: auto;
  }

  .phone-frame {
    position: absolute;
    right: ${isSocial ? '-6px' : '-8px'};
    bottom: ${isSocial ? '38px' : '32px'};
    width: ${isSocial ? '150px' : '174px'};
    border-radius: 22px;
    padding: 5px;
    background: ${isDark ? '#1E293B' : '#111827'};
    box-shadow: ${isDark
      ? '0 26px 55px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.16)'
      : '0 24px 50px rgba(15,23,42,0.26), 0 0 0 1px rgba(255,255,255,0.35)'};
    transform: rotate(2.5deg);
  }
  .phone-screen {
    border-radius: 17px;
    overflow: hidden;
    background: ${isDark ? '#0B0F17' : '#FFFFFF'};
    aspect-ratio: 390 / 760;
  }
  .phone-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    display: block;
  }

  .float-stat {
    position: absolute;
    left: ${isSocial ? '-18px' : '-26px'};
    bottom: ${isSocial ? '52px' : '48px'};
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 16px;
    border-radius: 14px;
    background: ${cardBg};
    backdrop-filter: blur(14px);
    border: 1px solid ${border};
    box-shadow: ${isDark ? '0 16px 36px rgba(0,0,0,0.5)' : '0 16px 36px rgba(15,23,42,0.12)'};
    z-index: 4;
  }
  .stat-dots {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
  }
  .stat-dots i { width: 8px; height: 8px; border-radius: 50%; }
  .stat-dots i:nth-child(1) { background: #4285F4; }
  .stat-dots i:nth-child(2) { background: #EA4335; }
  .stat-dots i:nth-child(3) { background: #FBBC04; }
  .stat-dots i:nth-child(4) { background: #34A853; }
  .float-stat strong {
    display: block;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    color: ${ink};
  }
  .float-stat small {
    display: block;
    font-size: 11px;
    color: ${muted};
    margin-top: 1px;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="top-bar"><i></i><i></i><i></i><i></i></div>
    <div class="left">
      <div class="brand-row">
        <img src="${logoUri}" alt="DSC UHAMKA" />
        <span><strong>DSC UHAMKA</strong> · FTII Community Platform</span>
      </div>
      <h1>Learn. Build.<br /><span class="accent">Belong.</span></h1>
      <p class="subtitle">
        Editorial community web platform for Developer Student Clubs UHAMKA — powered by Next.js 15 Dynamic SSR, Strict CSP Nonce, Gemini AI Assistant, and 4-Layer Motion.
      </p>
      <div class="pills">
        <span class="pill"><i class="dot b"></i>Next.js 15 + React 19</span>
        <span class="pill"><i class="dot r"></i>Gemini AI "Ask DSC"</span>
        <span class="pill"><i class="dot y"></i>Lenis + GSAP + Motion</span>
        <span class="pill"><i class="dot g"></i>Strict Nonce CSP</span>
      </div>
      <div class="meta-line">
        <span class="url">dsc-uhamka.vercel.app</span>
        <span>•</span>
        <span>3 Divisions</span>
        <span>•</span>
        <span>7 Event Archives</span>
      </div>
    </div>
    <div class="right">
      <div class="browser-frame">
        <div class="browser-chrome">
          <span class="chrome-dots"><i></i><i></i><i></i></span>
          <span class="chrome-url">https://dsc-uhamka.vercel.app</span>
          <span style="width: 34px;"></span>
        </div>
        <img src="${desktopShot}" alt="DSC UHAMKA Website Preview" />
      </div>
      <div class="phone-frame">
        <div class="phone-screen">
          <img src="${mobileShot}" alt="DSC UHAMKA Mobile Preview" />
        </div>
      </div>
      <div class="float-stat">
        <span class="stat-dots"><i></i><i></i><i></i><i></i></span>
        <div>
          <strong>272+ Active Members</strong>
          <small>29 Events · 100% Free to Join</small>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const specs = [
      { file: 'banner-light.png', mode: 'light', width: 1600, height: 620, isSocial: false },
      { file: 'banner-dark.png', mode: 'dark', width: 1600, height: 620, isSocial: false },
      { file: 'social-preview.png', mode: 'dark', width: 1280, height: 640, isSocial: true },
    ];

    for (const spec of specs) {
      const ctx = await browser.newContext({
        viewport: { width: spec.width, height: spec.height },
        deviceScaleFactor: 2,
      });
      const page = await ctx.newPage();
      await page.setContent(buildBannerHtml(spec), { waitUntil: 'load' });
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
      });
      await page.waitForTimeout(200);
      const buf = await page.screenshot({ type: 'png' });
      const outPath = path.join(MEDIA_DIR, spec.file);
      await sharp(buf)
        .resize({ width: spec.width, height: spec.height })
        .png({ compressionLevel: 9, adaptiveFiltering: true })
        .toFile(outPath);
      const kb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`✓ Generated ${spec.file} (${spec.width}×${spec.height}, ${kb} KB)`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
