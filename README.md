# Bison Baseball Club website

Plain HTML and CSS. No build step, no server, no cost. Hosted on GitHub Pages.

## Files
- `index.html` - all page content, one section per part of the site.
- `styles.css` - colors, type, layout. Brand colors are at the top as CSS variables.
- `assets/` - the bison patch (used as-is), favicons, jersey image, social share image.
- `design-archive/` - saved design work (dugout banner, Instagram posts, logo and mascot vectors). Not linked from the site. See its README.

## Common edits
- **Roster:** edit `data/roster.json`. One line per player. Leave `"number": ""` to show TBD.
- **Schedule:** edit `data/schedule.json`. One line per game. Leave any value as `""` to show TBD. The placeholder note hides itself once every game has a date, opponent and field.
- **From your phone:** open the file on github.com, tap the pencil, edit, and commit. Pages republishes in about a minute.
- Keep the commas and quotes intact. If a file breaks, the site shows "coming soon" for that section instead of crashing.
- **Sponsors:** tiers live in the `#sponsors` section. Do not list sponsors until they are secured.
- **Sponsor wall:** edit `data/sponsors.json`. Add a sponsor under its level as `{ "name": "Business Name", "logo": "assets/sponsors/logo.png", "url": "https://...", "category": "Bar and grill, Highlands", "blurb": "One short line." }`. Only `name` is required; without a logo the name is shown. Optional: `"instagram": "handle"` adds website and @handle links under the card, and `"logo_bg": "#2251b8"` puts a colored tile behind a white-on-transparent logo. The full name shows under the logo; `"show_name": false` hides it (used for Ridg-U-Rak, whose card already says Barbara & David Minich). `"logo_large": true` shows a supporter logo bigger (used for round crests like Lynn's). Sponsor levels are labeled "2027 Sponsor"; the $100 level is labeled "2027 Supporter". Open spots fill in automatically. Put logo files in `assets/sponsors/`.
- **Opening day countdown:** the date is the `data-opening` attribute on `#countdown` in `index.html` (midnight Denver time). On the day it says so, and after that it points to GameChanger.
- **Photos:** put images in `assets/photos/` and list them in `data/photos.json` as `{ "src": "assets/photos/file.jpg", "alt": "What the photo shows", "caption": "Optional" }`. The "On the field" section on the home and sponsor pages stays hidden until the list has a photo. Real team photos beat graphics, and shots of the patch and banner at games sell sponsorships.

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
- The arm patch deadline is in the "How it works" card on the sponsor page.
- When a sponsor signs, add them to `data/sponsors.json`. The wall on both the home page and the sponsor page fills in automatically.
- **Sign-up form:** the "Claim your spot" form opens an email to Randy with the answers filled in. Nothing to set up.
- **Payment link:** in `sponsor/index.html`, search for `PAYMENT-LINK`, paste your Venmo, PayPal or Stripe link, and delete the word `hidden` on that line.
- **Testimonial:** search for `TESTIMONIAL` in `sponsor/index.html`, fill in the quote and name, and delete the word `hidden`.
- **Season recap:** every level promises an end-of-season recap. Through the season, save photos of each sponsor's patch or banner at games and note the reach of each post that tags them (Instagram Insights on each post).
- `sponsor/sheet.html` is the printable one-pager. `assets/bison-sponsor-sheet.pdf` is the PDF version. To regenerate the PDF, open sheet.html in Chrome, print, and save as PDF with margins set to None and background graphics on.

## Media kit
- `media/index.html` is the press page at denverbisonbaseball.com/media. Send this link to reporters, leagues and partners.
- `assets/media-kit/` holds the downloads: `bison-media-kit.zip` (everything), the one-page overview PDF, the brand guidelines PDF, and three logo versions used on the page.
- The zip has every logo version (SVG, PDF, PNG), lockups, boilerplate, fact sheet, jersey image, site screenshots and the sponsor sheet. If the roster, season facts or contact change, update the media page and rebuild the zip and overview PDF.
