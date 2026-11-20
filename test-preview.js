import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ['--enable-webgl', '--use-gl=angle', '--use-angle=default']
  });

  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 }
  });

  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[PAGE ERROR] ${err.message}`));

  console.log('Navigating to http://localhost:5173/...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });

  // Wait 2.8s for GSAP opening animation to complete
  await page.waitForTimeout(3000);

  // Take screenshot 1: Hero fully revealed
  const screenshot1 = path.resolve('public/assets/hero-desktop.png');
  await page.screenshot({ path: screenshot1, fullPage: true });
  console.log('Desktop screenshot saved to:', screenshot1);

  // Simulate mouse movement across the center to test Three.js fisheye shader and parallax
  await page.mouse.move(960, 540);
  await page.waitForTimeout(500);
  await page.mouse.move(1100, 480);
  await page.waitForTimeout(600);

  const screenshot2 = path.resolve('public/assets/hero-fisheye-hover.png');
  await page.screenshot({ path: screenshot2, fullPage: true });
  console.log('Fisheye hover screenshot saved to:', screenshot2);

  // Test mobile viewport
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1000);
  const screenshotMobile = path.resolve('public/assets/hero-mobile.png');
  await page.screenshot({ path: screenshotMobile, fullPage: true });
  console.log('Mobile screenshot saved to:', screenshotMobile);

  console.log('--- CONSOLE LOGS ---');
  consoleLogs.forEach(log => console.log(log));

  await browser.close();
}

run().catch(err => {
  console.error('Test preview failed:', err);
  process.exit(1);
});

