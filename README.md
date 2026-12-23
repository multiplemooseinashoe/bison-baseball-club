# Bison Baseball Club website

Plain HTML and CSS. No build step, no server, no cost. Hosted on GitHub Pages.

## Files
- `index.html` - all page content, one section per part of the site.
- `styles.css` - colors, type, layout. Brand colors are at the top as CSS variables.
- `assets/` - the bison patch (used as-is), favicons, jersey image, social share image.
- `design-archive/` - saved design work (dugout banner, Instagram posts, logo and mascot vectors). Not linked from the site. See its README.

## Common edits
- **Roster:** edit `data/roster.json`. One line per player. Leave `"number": ""` to show a dash. The lineup card lists number and name in two columns, with a `*` after players whose role is "New for 2027" and ", Mgr." after the manager. Add `"position": "SS"` to a player to show it after the name.
- **Schedule:** edit `data/schedule.json`. One line per game. Leave any value as `""` to show a dash. Rows with no details stay hidden. The opening date stands alone until more information is available.
- **From your phone:** open the file on github.com, tap the pencil, edit, and commit. Pages republishes in about a minute.
- Keep the commas and quotes intact. If a file breaks, the opening date and GameChanger link remain available.
- **Sponsors:** tiers live in `sponsor/index.html`. Do not list sponsors until they are secured.
- **Sponsor wall:** edit `data/sponsors.json`. Add a sponsor under its level as `{ "name": "Business Name", "logo": "assets/sponsors/logo.png", "url": "https://...", "category": "Bar and grill, Highlands", "blurb": "One short line." }`. Only `name` is required; without a logo the name is shown. Optional: `"instagram": "handle"` adds website and @handle links under the card, and `"logo_bg": "#2251b8"` puts a colored tile behind a white-on-transparent logo. The name shows under the logo; `"show_name": false` hides it (used for Ridg-U-Rak, whose card already says Barbara & David Minich). `"logo_large": true` shows a supporter logo bigger (used for round crests like Lynn's). Sponsors are shown as program ads, sized by level: the arm patch runs full width, banners are larger than supporters. A "This space available" ad lists the levels still open. In `assets/sponsor-wall.js`, the arm patch is limited to one. Sponsor ($350) and Supporter ($100) have no limit. Keep the `dugout_banner` key for Sponsor entries. Put logo files in `assets/sponsors/`.
- **Opening day:** edit the time element in `#season-date` and the first date in `data/schedule.json`. The heading switches to the regular schedule after opening day in Denver.
- **Colors:** the swatches on the home page and media kit copy their hex code when tapped (`assets/colors.js`). Change a color in the button's `data-hex`, its `style` and its `<code>` text.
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
- The arm patch deadline is in the arm patch row on the sponsor page.
- When a sponsor signs, add them to `data/sponsors.json`. The wall on both the home page and the sponsor page fills in automatically.
- **Sign-up form:** the sponsor inquiry form opens an email to Randy with the answers filled in. Nothing to set up.
- **Payment link:** in `sponsor/index.html`, search for `PAYMENT-LINK`, paste your Venmo, PayPal or Stripe link, and delete the word `hidden` on that line.
- **Testimonial:** search for `TESTIMONIAL` in `sponsor/index.html`, fill in the quote and name, and delete the word `hidden`.
- **Season recap:** every level promises an end-of-season recap. Through the season, save photos of each sponsor's patch or banner at games and note the reach of each post that tags them (Instagram Insights on each post).
- `sponsor/sheet.html` is the printable one-pager. `assets/bison-sponsor-sheet.pdf` is the PDF version. To regenerate the PDF, open sheet.html in Chrome, print, and save as PDF with margins set to None and background graphics on.

## Cost page
- `cost/index.html` is the team cost calculator at denverbisonbaseball.com/cost. It is linked from the sponsor section and the footer of the home page.
- The Bison 2027 numbers are the `value="..."` on each field in `cost/index.html`. "Reset to Bison 2027" restores whatever is there. If you change one, also update the dollar amounts written in the intro, "The math" and the sponsor line at the bottom.
- Visitors can remove any cost line with its × and put it back. A removed line counts as $0 and disappears from the results.
- The formulas are in `compute()` in `assets/cost.js`. Deposits split the rounded dues $50 / $160 / $165 and scale if the costs change. Deposit dates are plain text in the page.

## Elements page
- `elements/index.html` (denverbisonbaseball.com/elements) shows every color, type style and building block on one page, for admins. It is not linked, not in the sitemap and marked noindex. It uses the live `styles.css`, so it stays current.

## Media kit
- `media/index.html` is the press page at denverbisonbaseball.com/media. Send this link to reporters, leagues and partners.
- `assets/media-kit/` holds the downloads: `bison-media-kit.zip` (everything), the one-page overview PDF, the brand guidelines PDF, and three logo versions used on the page.
- The zip has every logo version (SVG, PDF, PNG), lockups, boilerplate, fact sheet, jersey image, site screenshots and the sponsor sheet. If the roster, season facts or contact change, update the media page and rebuild the zip and overview PDF.
