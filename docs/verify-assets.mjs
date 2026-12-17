// Production browser audit using the installed Edge and its DevTools endpoint.
// Start `npm start -- --port 3000` and headless Edge with --remote-debugging-port=9333.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
const base = process.env.ASSET_AUDIT_URL || 'http://localhost:3000';
const endpoint = process.env.ASSET_AUDIT_CDP || 'http://localhost:9333';
const routes = ['/', '/about', '/industries', '/solutions', '/network-security', '/services', '/media', '/technology-partners', '/career', '/contact', '/job-details/asset-audit-unavailable'];
const widths = [320, 390, 768, 1024, 1440];
const screenshots = path.join(os.tmpdir(), 'macaws-asset-review', 'screenshots');
fs.mkdirSync(screenshots, { recursive: true });
const tab = await (await fetch(`${endpoint}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const waiting = new Map();
let events = [];
ws.onmessage = event => {
  const data = JSON.parse(event.data);
  if (data.id) {
    const pending = waiting.get(data.id);
    waiting.delete(data.id);
    if (data.error) pending.reject(Error(JSON.stringify(data.error)));
    else pending.resolve(data.result);
  } else events.push(data);
};
function send(method, params = {}) {
  return new Promise((resolve, reject) => { const call = ++id; waiting.set(call, { resolve, reject }); ws.send(JSON.stringify({ id: call, method, params })); });
}
async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
const results = [];
const interactionChecks = [];
async function inspect() {
  return evaluate(`(async () => {
    for (const img of document.images) { img.loading = 'eager'; img.setAttribute('fetchpriority', 'high'); }
    await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
    const backgrounds = new Set();
    for (const el of document.querySelectorAll('*')) for (const pseudo of [null, '::before', '::after']) {
      const value = getComputedStyle(el, pseudo).backgroundImage;
      for (const m of value.matchAll(/url\\(["']?([^"')]+)["']?\\)/g)) backgrounds.add(m[1]);
    }
    const backgroundResults = await Promise.all([...backgrounds].map(src => new Promise(resolve => {
      const img = new Image(); img.onload = () => resolve({ src, loaded: true }); img.onerror = () => resolve({ src, loaded: false }); img.src = src;
    })));
    const videos = await Promise.all([...document.querySelectorAll('video')].map(video => new Promise(resolve => {
      const result = () => resolve({ src: video.currentSrc || video.src, readyState: video.readyState, width: video.videoWidth, height: video.videoHeight, error: video.error?.message || null });
      if (video.readyState >= 1 || video.error) return result();
      video.addEventListener('loadedmetadata', result, { once: true }); video.addEventListener('error', result, { once: true }); setTimeout(result, 12000);
    })));
    return {
      title: document.title,
      imageCount: document.images.length,
      brokenImages: [...document.images].filter(img => !img.complete || !img.naturalWidth).map(img => ({ src: img.currentSrc || img.src, alt: img.alt })),
      placeholders: [...document.images].map(img => img.currentSrc || img.src).concat([...backgrounds]).filter(src => src.includes('/placeholders/') || src.includes('placeholder.webm')),
      backgrounds: backgroundResults,
      videos,
      overflow: document.documentElement.scrollWidth > innerWidth,
      viewport: innerWidth, documentWidth: document.documentElement.scrollWidth
    };
  })()`);
}
for (const route of routes) {
  for (const width of widths) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    events = [];
    await send('Page.navigate', { url: base + route });
    await evaluate(`new Promise(resolve => { const check = () => document.readyState === 'complete' && location.pathname === ${JSON.stringify(route)} ? resolve(true) : setTimeout(check, 100); check(); })`);
    const data = await inspect();
    data.route = route;
    data.width = width;
    data.runtimeErrors = events.filter(e => e.method === 'Runtime.exceptionThrown').map(e => e.params.exceptionDetails.text);
    data.httpErrors = events.filter(e => e.method === 'Network.responseReceived' && e.params.response.status >= 400).map(e => ({ url: e.params.response.url, status: e.params.response.status, type: e.params.type }));
    results.push(data);
    if (width === 390 || width === 1440) {
      const metrics = await send('Page.getLayoutMetrics');
      const capture = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: metrics.cssContentSize.height, scale: 1 } });
      fs.writeFileSync(path.join(screenshots, `${route.replaceAll('/', '_') || 'home'}-${width}.png`), Buffer.from(capture.data, 'base64'));
    }
    if (route === '/' && width === 1440) {
      const groups = [];
      for (let i = 0; i < 5; i++) {
        groups.push(await inspect());
        await evaluate(`document.querySelector('.solution-navigation button').click(); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
      }
      await evaluate(`document.querySelector('.diagram-button').click()`);
      const lightbox = await inspect();
      const full = await evaluate(`document.querySelector('.image-lightbox img').getAttribute('src')`);
      await evaluate(`document.querySelector('.lightbox-close').click()`);
      interactionChecks.push({ name: 'All five homepage solution groups and original full-size diagram', groups, full, lightbox });
    }
    if (route === '/media' && width === 1440) {
      await evaluate(`document.querySelector('main button[aria-label^="Open "]').click(); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
      interactionChecks.push({ name: 'Media lightbox', data: await inspect() });
      await evaluate(`document.querySelector('dialog[open]').close()`);
    }
    if (route === '/services' && width === 1440) {
      await evaluate(`document.querySelector('main button[aria-label^="Open "]').click(); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`);
      interactionChecks.push({ name: 'Services full-size diagram', data: await inspect() });
      await evaluate(`document.querySelector('dialog[open]').close()`);
    }
    console.log(`${route} ${width}: images=${data.imageCount}, broken=${data.brokenImages.length}, backgroundFailures=${data.backgrounds.filter(b => !b.loaded).length}, overflow=${data.overflow}`);
  }
}
const mapping = JSON.parse(fs.readFileSync('docs/asset-mapping.json'));
const directAssets = [];
for (const target of [...new Set([...mapping.map(m => m.target), '/downloads/corporate-profile.pdf'])]) {
  const response = await fetch(base + target);
  const bytes = Buffer.from(await response.arrayBuffer());
  const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  const expected = crypto.createHash('sha256').update(fs.readFileSync('public' + target)).digest('hex');
  directAssets.push({ path: target, status: response.status, contentType: response.headers.get('content-type'), bytes: bytes.length, sha256, byteMatch: sha256 === expected });
}
fs.writeFileSync('docs/asset-verification.json', JSON.stringify({ base, browser: await send('Browser.getVersion'), widths, results, interactionChecks, directAssets, screenshots }, null, 2) + '\n');
ws.close();
console.log(`Saved ${results.length} route/viewport checks, ${directAssets.length} direct-asset checks, and screenshots to ${screenshots}`);
