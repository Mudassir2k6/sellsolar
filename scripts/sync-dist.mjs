import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const root = process.cwd();
const outDir = path.join(root, 'out');
const distDir = path.join(root, 'dist');

if (!fs.existsSync(outDir)) {
  console.error('[deploy] Missing out/ — run next build first.');
  process.exit(1);
}

// 1. Cache and preserve previous chunks to prevent ChunkLoadError (404) for active tabs
const distChunksDir = path.join(distDir, '_next', 'static', 'chunks');
const preservedChunks = new Map();
if (fs.existsSync(distChunksDir)) {
  try {
    const files = fs.readdirSync(distChunksDir);
    for (const f of files) {
      const fullPath = path.join(distChunksDir, f);
      if (fs.statSync(fullPath).isFile() && f.endsWith('.js')) {
        preservedChunks.set(f, fs.readFileSync(fullPath));
      }
    }
  } catch (e) {
    console.warn('[deploy] Could not read previous chunks:', e.message);
  }
}

fs.rmSync(distDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
fs.cpSync(outDir, distDir, { recursive: true });

// 2. Restore previous chunks that are not overwritten by new build
if (preservedChunks.size > 0 && fs.existsSync(distChunksDir)) {
  let restored = 0;
  for (const [filename, content] of preservedChunks.entries()) {
    const dest = path.join(distChunksDir, filename);
    if (!fs.existsSync(dest)) {
      fs.writeFileSync(dest, content);
      restored++;
    }
  }
  if (restored > 0) {
    console.log(`[deploy] Preserved ${restored} previous chunks to eliminate ChunkLoadErrors.`);
  }
}

// 3. Explicitly ensure ALL public assets (favicons, manifests, headers, redirects) overwrite out/ and dist/
const publicDir = path.join(root, 'public');
if (fs.existsSync(publicDir)) {
  const publicFiles = fs.readdirSync(publicDir);
  for (const file of publicFiles) {
    const src = path.join(publicDir, file);
    if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, path.join(outDir, file));
      fs.copyFileSync(src, path.join(distDir, file));
    }
  }
}

// 4. Ensure auth/callback works with both trailing and non-trailing slash
const authCallbackHtml = path.join(distDir, 'auth', 'callback.html');
const authCallbackDir = path.join(distDir, 'auth', 'callback');
if (fs.existsSync(authCallbackHtml)) {
  fs.mkdirSync(authCallbackDir, { recursive: true });
  fs.copyFileSync(authCallbackHtml, path.join(authCallbackDir, 'index.html'));
}

// 4b. Cloudflare Pages: also publish directory/index.html for key SPA routes
// (avoids 404 when edge resolves /path/ as a folder instead of /path.html)
const directoryIndexRoutes = [
  'social-insights',
  'trends',
  'discover-trends',
  'news',
  'solar-news',
  'prices',
  'calculator',
  'dealers',
  'verification',
  'install',
  'blog',
];
for (const route of directoryIndexRoutes) {
  const flatHtml = path.join(distDir, `${route}.html`);
  const dirIndex = path.join(distDir, route, 'index.html');
  if (fs.existsSync(flatHtml)) {
    fs.mkdirSync(path.dirname(dirIndex), { recursive: true });
    fs.copyFileSync(flatHtml, dirIndex);
  }
}

// ============================================================================
// PERFORMANCE & HTTP REQUEST REDUCTION OPTIMIZER (< 20 HTTP requests threshold)
// & ELIMINATE RENDER-BLOCKING RESOURCES (Google PageSpeed / Lighthouse 100%)
// ============================================================================
function optimizeHtmlDirectory(targetBaseDir) {
  if (!fs.existsSync(targetBaseDir)) return;

  const mediaDir = path.join(targetBaseDir, '_next', 'static', 'media');
  let primaryFontFile = null;
  if (fs.existsSync(mediaDir)) {
    const mediaFiles = fs.readdirSync(mediaDir);
    primaryFontFile = mediaFiles.find((f) => f.includes('.p.woff2')) || mediaFiles.find((f) => f.endsWith('.woff2'));
  }

  // Detect font CSS file to inline directly into HTML (<style data-font="plus-jakarta">)
  const cssDir = path.join(targetBaseDir, '_next', 'static', 'css');
  let fontCssFile = null;
  let fontCssContent = '';
  if (fs.existsSync(cssDir)) {
    const cssFiles = fs.readdirSync(cssDir);
    for (const f of cssFiles) {
      const fullPath = path.join(cssDir, f);
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('@font-face') && content.length < 10000) {
        fontCssFile = f;
        fontCssContent = content;
        break;
      }
    }
  }

  const chunksDir = path.join(targetBaseDir, '_next', 'static', 'chunks');

  // Chunks that make up the SellSolarApp entry itself (loaded immediately on mount via SellSolarClient).
  // Read strictly from Next.js's react-loadable-manifest.json for `-> @/SellSolarApp` so lazy sub-routes
  // like AdminSuperDashboard (893.*.js), TodayPricesPage, LoadCalculatorPage, etc. are NEVER preloaded on `/`.
  const freshChunksDir = path.join(outDir, '_next', 'static', 'chunks');
  const appChunkFiles = [];
  const loadableManifestPath = path.join(root, '.next', 'react-loadable-manifest.json');
  if (fs.existsSync(loadableManifestPath) && fs.existsSync(freshChunksDir)) {
    try {
      const manifest = JSON.parse(fs.readFileSync(loadableManifestPath, 'utf8'));
      for (const [entryKey, entryVal] of Object.entries(manifest)) {
        if (entryKey.endsWith('-> @/SellSolarApp') && Array.isArray(entryVal?.files)) {
          for (const relFile of entryVal.files) {
            const base = path.basename(String(relFile || ''));
            if (base.endsWith('.js') && fs.existsSync(path.join(freshChunksDir, base)) && !appChunkFiles.includes(base)) {
              appChunkFiles.push(base);
            }
          }
        }
      }
    } catch (e) {
      console.warn('[perf] Could not parse react-loadable-manifest.json:', e.message);
    }
  }

  const streamlinedFavicons = [
    '<link rel="icon" type="image/x-icon" href="/favicon.ico" sizes="any"/>',
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg"/>',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>'
  ].join('');

  // Critical minimal CSS inlined so SellSolarBootShell & .sr-only render cleanly with zero FOUC
  // while the full stylesheet loads asynchronously without blocking First Contentful Paint.
  const criticalShellCss = [
    '*,::before,::after{box-sizing:border-box;border:0 solid #e5e7eb}',
    'html{line-height:1.5;-webkit-text-size-adjust:100%;overflow-x:clip}',
    'body{margin:0;font-family:var(--font-plus-jakarta),system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fff;color:#111827;overflow-x:clip}',
    '.dark body{background:#030712;color:#f3f4f6}',
    '.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
    '.container-page{margin-left:auto;margin-right:auto;width:100%;max-width:80rem;padding-left:1rem;padding-right:1rem}',
    '@media(min-width:640px){.container-page{padding-left:1.5rem;padding-right:1.5rem}}',
    '@media(min-width:1024px){.container-page{padding-left:2rem;padding-right:2rem}}',
    'a{color:inherit;text-decoration:inherit}',
    '.min-h-screen{min-height:100vh}.bg-slate-50{background-color:#f8fafc}.dark .dark\\:bg-slate-950{background-color:#020617}',
    '.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}',
    '@media(min-width:768px){.md\\:flex{display:flex}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.md\\:block{display:block}}',
    '.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.gap-1{gap:.25rem}.gap-2{gap:.5rem}.gap-3{gap:.75rem}',
    '.items-center{align-items:center}.justify-between{justify-content:space-between}.justify-center{justify-content:center}',
    '.h-14{height:3.5rem}.h-8{height:2rem}.w-8{width:2rem}.h-14.w-full{height:3.5rem}.h-44{height:11rem}.w-full{width:100%}',
    '.mx-auto{margin-left:auto;margin-right:auto}.max-w-3xl{max-width:48rem}.max-w-xl{max-width:36rem}',
    '.pt-12{padding-top:3rem}.pb-8{padding-bottom:2rem}.px-3{padding-left:.75rem;padding-right:.75rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.mt-8{margin-top:2rem}.pt-2{padding-top:.5rem}',
    '.space-y-3>:not([hidden])~:not([hidden]){margin-top:.75rem}.text-center{text-align:center}.text-balance{text-wrap:balance}',
    '.rounded-lg{border-radius:.5rem}.rounded-full{border-radius:9999px}.rounded-2xl{border-radius:1rem}',
    '.bg-amber-400{background-color:#fbbf24}.bg-amber-50{background-color:#fffbeb}.text-amber-500{color:#f59e0b}.text-amber-800{color:#92400e}',
    '.bg-slate-100{background-color:#f1f5f9}.bg-slate-200\\/80{background-color:rgba(226,232,240,.8)}.text-slate-900{color:#0f172a}.text-slate-600{color:#475569}',
    '.font-black{font-weight:900}.font-extrabold{font-weight:800}.font-bold{font-weight:700}.text-2xl{font-size:1.5rem;line-height:2rem}.text-xs{font-size:.75rem}.text-sm{font-size:.875rem}'
  ].join('');

  let processedCount = 0;

  function walk(currentDir) {
    const items = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const item of items) {
      const fullPath = path.join(currentDir, item.name);
      if (item.isDirectory()) {
        walk(fullPath);
      } else if (item.isFile() && item.name.endsWith('.html')) {
        let html = fs.readFileSync(fullPath, 'utf8');
        let modified = false;

        // 1. Preload primary font subset to accelerate LCP & FCP
        if (primaryFontFile && !html.includes(primaryFontFile)) {
          const fontPreloadTag = `<link rel="preload" href="/_next/static/media/${primaryFontFile}" as="font" type="font/woff2" crossorigin="anonymous"/>`;
          html = html.replace('<head>', `<head>${fontPreloadTag}`);
          modified = true;
        }

        // 1b. Preload the lazy app chunks (skip any already referenced by a <script> tag in this page)
        const appPreloads = appChunkFiles
          .filter((f) => !html.includes(`/_next/static/chunks/${f}`))
          .map((f) => `<link rel="preload" href="/_next/static/chunks/${f}" as="script"/>`)
          .join('');
        if (appPreloads) {
          html = html.replace('<head>', `<head>${appPreloads}`);
          modified = true;
        }

        // 2. Inline small font CSS to eliminate render-blocking external request
        if (fontCssFile && fontCssContent) {
          const fontLinkRegex = new RegExp(`<link[^>]*href=["']/_next/static/css/${fontCssFile}["'][^>]*>`, 'gi');
          if (fontLinkRegex.test(html)) {
            const inlinedStyle = `<style data-font="plus-jakarta">${fontCssContent}</style>`;
            html = html.replace(fontLinkRegex, inlinedStyle);
            modified = true;
          }
        }

        // 3. Defer main stylesheet (eliminate render-blocking CSS) while inlining critical boot-shell CSS for zero FOUC
        const blockingCssRegex = /<link\s+rel="stylesheet"\s+href="(\/_next\/static\/css\/[^"]+\.css)"(?:\s+data-precedence="next")?\s*\/?>/gi;
        if (blockingCssRegex.test(html)) {
          html = html.replace(blockingCssRegex, (match, href) => {
            if (fontCssFile && href.endsWith(`/${fontCssFile}`)) return match;
            return `<link rel="preload" href="${href}" as="style" onload="this.onload=null;this.rel='stylesheet'"/><noscript><link rel="stylesheet" href="${href}"/></noscript>`;
          });
          if (!html.includes('data-critical="sellsolar"')) {
            html = html.replace('<head>', `<head><style data-critical="sellsolar">${criticalShellCss}</style>`);
          }
          modified = true;
        }

        // 3b. Ensure at most one canonical link tag exists in static HTML
        const canonicalTagRegex = /<link\b[^>]*rel=["']canonical["'][^>]*\/?>/gi;
        const canonicalMatches = html.match(canonicalTagRegex);
        if (canonicalMatches && canonicalMatches.length > 1) {
          let keptFirst = false;
          html = html.replace(canonicalTagRegex, (tag) => {
            if (!keptFirst) {
              keptFirst = true;
              return tag;
            }
            return '';
          });
          modified = true;
        }

        // 4. Remove IE11 polyfills script tag (saves 1 HTTP request)
        const polyfillRegex = /<script\s+src="\/_next\/static\/chunks\/polyfills-[^"]+\.js"[^>]*><\/script>/gi;
        if (polyfillRegex.test(html)) {
          html = html.replace(polyfillRegex, '');
          modified = true;
        }

        // 5. Remove redundant preload for webpack runtime script (saves 1 HTTP request)
        const webpackPreloadRegex = /<link\s+rel="preload"\s+as="script"\s+[^>]*href="\/_next\/static\/chunks\/webpack-[^"]+\.js"[^>]*\/?>/gi;
        if (webpackPreloadRegex.test(html)) {
          html = html.replace(webpackPreloadRegex, '');
          modified = true;
        }


        // 7. Deduplicate & streamline favicons to 3 high-impact standards
        const iconRegex = /<link\s+[^>]*rel=["'](?:shortcut\s+)?icon["'][^>]*\/?>|<link\s+[^>]*rel=["']apple-touch-icon["'][^>]*\/?>/gi;
        const iconMatches = html.match(iconRegex);
        if (iconMatches && iconMatches.length > 3) {
          html = html.replace(iconRegex, '');
          html = html.replace('<head>', `<head>${streamlinedFavicons}`);
          modified = true;
        }

        if (modified) {
          fs.writeFileSync(fullPath, html, 'utf8');
          processedCount++;
        }
      }
    }
  }

  walk(targetBaseDir);
  console.log(`[perf] Optimized ${processedCount} HTML files in ${targetBaseDir} (Eliminated render-blocking CSS & bundled runtime).`);
}

try {
  optimizeHtmlDirectory(outDir);
  optimizeHtmlDirectory(distDir);
} catch (perfErr) {
  console.warn('[perf] Note during optimization:', perfErr.message);
}

// 8. Publish build id so open tabs (incl. embedded browsers) auto-reload after deploy
function resolveBuildId() {
  if (process.env.GITHUB_SHA) return String(process.env.GITHUB_SHA).slice(0, 12);
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  } catch {
    return `local-${Date.now()}`;
  }
}

const buildVersion = {
  buildId: resolveBuildId(),
  builtAt: new Date().toISOString(),
};
const buildVersionJson = JSON.stringify(buildVersion, null, 2);
for (const dir of [outDir, distDir]) {
  if (fs.existsSync(dir)) {
    fs.writeFileSync(path.join(dir, 'build-version.json'), buildVersionJson, 'utf8');
  }
}

console.log('[deploy] Synced out/ → dist/ for Cloudflare/Netlify publish compatibility.');
console.log(`[deploy] build-version.json → ${buildVersion.buildId}`);
