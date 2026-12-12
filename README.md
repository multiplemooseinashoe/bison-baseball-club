# Bison Baseball Club website

Plain HTML and CSS. No build step, no server, no cost. Hosted on GitHub Pages.

## Files
- `index.html` - all page content, one section per part of the site.
- `styles.css` - colors, type, layout. Brand colors are at the top as CSS variables.
- `assets/` - the bison patch (used as-is), favicons, jersey image, social share image.

## Common edits
- **Roster:** edit `data/roster.json`. One line per player. Leave `"number": ""` to show TBD.
- **Schedule:** edit `data/schedule.json`. One line per game. Leave any value as `""` to show TBD. The placeholder note hides itself once every game has a date, opponent and field.
- **From your phone:** open the file on github.com, tap the pencil, edit, and commit. Pages republishes in about a minute.
- Keep the commas and quotes intact. If a file breaks, the site shows "coming soon" for that section instead of crashing.
- **Sponsors:** tiers live in the `#sponsors` section. Do not list sponsors until they are secured.
- **Sponsor wall:** edit `data/sponsors.json`. Add a sponsor under its level as `{ "name": "Business Name", "logo": "assets/sponsors/logo.png", "url": "https://..." }`. `logo` and `url` are optional; without a logo the name is shown. Open spots fill in automatically. Put logo files in `assets/sponsors/`.
- **Opening day countdown:** the date is the `data-opening` attribute on `#countdown` in `index.html` (midnight Denver time). On the day it says so, and after that it points to GameChanger.
- **Photos:** drop images in `assets/` and add an `<img>` where you want them. Real team photos beat graphics.

## Preview locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Publish
Push to `main`. GitHub Pages serves the repo root (Settings > Pages > Deploy from branch > main / root).

## SEO
- `robots.txt` allows all crawlers and points to `sitemap.xml`.
- `sitemap.xml` lists the home page. Update `<lastmod>` when you make a big content change, and add a `<url>` entry if you ever add a page.
- Team details for search engines are in the `application/ld+json` block in the `<head>` of `index.html`. Keep it in sync if the email, Instagram or league changes.
- `404.html` is shown for any missing page.

## Sponsor page
- `sponsor/index.html` is the shareable page at denverbisonbaseball.com/sponsor. Send this link to businesses.
- Set the arm patch deadline by replacing the `TBD` in the "How it works" card.
- When a sponsor signs, add them to `data/sponsors.json` (home page wall) and replace the "Your logo here" block on the sponsor page.
- `sponsor/sheet.html` is the printable one-pager. `assets/bison-sponsor-sheet.pdf` is the PDF version. To regenerate the PDF, open sheet.html in Chrome, print, and save as PDF with margins set to None and background graphics on.

## Media kit
- `media/index.html` is the press page at denverbisonbaseball.com/media. Send this link to reporters, leagues and partners.
- `assets/media-kit/` holds the downloads: `bison-media-kit.zip` (everything), the one-page overview PDF, the brand guidelines PDF, and three logo versions used on the page.
- The zip has every logo version (SVG, PDF, PNG), lockups, boilerplate, fact sheet, jersey image, site screenshots and the sponsor sheet. If the roster, season facts or contact change, update the media page and rebuild the zip and overview PDF.
