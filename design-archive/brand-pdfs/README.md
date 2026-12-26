# Brand PDFs

Sources for the two media kit PDFs:

- `guidelines.html` → `assets/media-kit/Bison-Brand-Guidelines.pdf` (4 pages)
- `overview.html` → `assets/media-kit/Bison-Media-Kit-Overview.pdf` (1 page)

Both share `brand.css` (letter pages, charcoal bars, stripes, Graduate headings) and the logo files in `logos/`, copied from the media kit zip.

## Rebuild

1. From the repo root, serve the site: `python3 -m http.server 8001`
2. Print each page to PDF with Playwright (Chromium), letter size, no margins, backgrounds on:

```js
const { chromium } = require('playwright');
(async () => {
  const [,, url, out] = process.argv;
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'Letter', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  await b.close();
})();
```

`node pdf.js http://localhost:8001/design-archive/brand-pdfs/overview.html assets/media-kit/Bison-Media-Kit-Overview.pdf`

3. Copy both PDFs into `assets/media-kit/bison-media-kit.zip` (top level of `bison-media-kit/`).

Chrome's Print to PDF works too: open the page, choose Letter, margins None, and tick Background graphics.
