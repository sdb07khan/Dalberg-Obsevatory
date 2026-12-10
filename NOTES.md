# Dalberg Observatory: CSS/JS audit and build notes

Audited 2026-12-07. Nothing was changed on the live site.

Sources: live `final.css` (677 KB, 31,013 lines, 3,189 rules; identical size to the cPanel copy at `/home/dalbergadmin/public_html/wp-content/themes/dalberg/assets/css/final.css`), theme JS, and the rendered HTML of four pages. All saved under `reference/`.

| File in `reference/` | Page |
|---|---|
| `ddi.html` | /what-we-do/dalberg-data-insights/ (header pattern) |
| `listing.html` | /insights-and-ideas/ (listing cards) |
| `single.html` | /our-ideas/what-if-the-next-sdgs-governed-delivery-not-just-ambition/ (single) |
| `observatory.html` | /the-dalberg-observatory/ (current page) |
| `final.css`, `newDesign.js`, `functions.js`, `custom.js` | theme assets |
| `extracted/header.css`, `footer.css`, `listing.css`, `single.css`, `observatory.css` | rules from final.css whose classes appear in that markup (flat, unmodified) |

## 1. What loads on dalberg.com (so what we must not fight)

CSS, in order: Contact Form 7, Quiz Master Next (5 files), Font Awesome 5.4.2, ajaxstatus, Bootstrap 4.1.3 (CDN), **final.css**, slick + slick-theme, highlight-and-share, plus Google Fonts (Funnel Display 300-800, Plus Jakarta Sans 200-800).

JS (theme): `custom.js`, `functions.js`, `newDesign.js`, `ajaxstatus.js`, `ajaxform.js`, `sharepopup.js`, plus jQuery, jQuery UI, Slick and 19 inline scripts per page.

Because the theme CSS is already on the page in production, **the live deliverable is only one namespaced stylesheet and one small script**. Locally we need a stand-in for the theme base so the page looks the same.

## 2. Design tokens (final.css `:root`, 36 variables)

Real brand tokens:
- `--color-primary #881946` (wine), `--color-secondary #00A7CC`, `--color-theme-1 #F3B11C`, `--color-theme-2 #FEEFD2`, `--color-light-grey #F4F4F4`, `--color-border #C4C4C4`, `--color-white`
- `--font-funnel 'Funnel Display'` (headings), `--font-plus 'Plus Jakarta Sans'` (body, UI)
- Breakpoints (Bootstrap): 575 / 768 / 991 / 1200

Leftover tokens from other features, which are generic names that will collide: `--line`, `--paper`, `--shadow` (also `--paper2, --ink, --muted, --magenta, --magenta2, --blue, --blue2, --track, --card, --r`). **Never define or rely on these.** The mockup defines `--line`, `--paper` and `--shadow`, which would override the theme's on the live page. Every new variable must be prefixed `--do-`.

Hard-coded colours used by the cards and single page (not variables): wine `#881946`, text `#414244`, grey tag text `#5E6062`, tag bg `#F3F5F9`, tag border `#C1C4C7`, card hover `#F5D59A` (cream), single banner `#F8EACE` (cream), shadow `0 0 18.6px rgba(0,0,0,.15)`.

## 3. Header: "same as Data Insights, different nav CTAs"

The Data Insights page is body class `page-template-business`. It has two layers:

**A. Global white header** (the normal theme `<header role="banner">`, 59px, fixed)
- `.page-template-business` makes it hamburger-only: `h1 {display:none}` hides the logo, `.hamburguer {display:inline-block !important}`, and the mega menu becomes a 340px dropdown. The body gets `padding-top:110px` (100px at <=1200).
- This markup is the full global menu (Home, Our Story, Impact Delivered, Insights & Ideas > Our Ideas / The Dalberg Observatory, Join our Team, Press & Media, Contact Us, Subscribe button, Search, languages). It comes from the theme `header.php`, so **we don't rebuild it live**. Locally I will paste the real markup as a partial.
- JS: `custom.js` toggles `header.open` on `.hamburguer` click and closes it on window scroll.

**B. Sub-brand bar `section.wrapper.sub-page-nav-wrapper`**, the part we customise
- Markup: `.container > .brand-container > .page-branding (img logo) + a.expand-page-nav (chevron, mobile) + nav.page-nav > ul > li > a[href="#sectionX"]`.
- Fixed bar: background `var(--color-primary)`, `top:56px` (54px at <=1200), z-index 999, 55px tall, logo max 240px left, `.page-nav` floated right, links `capitalize`, 80% size, `letter-spacing .5px`, weight 400, 55px line height, 4px under-bar on hover.
- Hover and active colour is cyan `--color-secondary`.
- JS in `functions.js` (global, not page-scoped): `.expand-page-nav` toggles `.is-expand`, and a nav link click removes `is-expand` and sets `li.is-active`.
- For the Observatory: the same `sub-page-nav-wrapper` markup, with the Observatory logo and CTAs (Provocations, Perspectives, About, Subscribe). **Reusing these exact class names gives identical behaviour with zero new JS**, since `functions.js` already handles them. Plan: keep the structure, add a modifier class (e.g. `.do-subnav`) to restyle colours.
- Open: the global JS marks a clicked link `li.is-active` but only toggles in-page anchors. If the CTAs link to separate pages, that is fine; if they link to anchors, they work like Data Insights.

## 4. Listing card (Insights & Ideas) = the Observatory card

Markup (one card):
```
a.single-post-item
  figure
    div.post-img > div.img-holder > img
    figcaption
      div.postTags > span.postTag
      h4.post-title
      p.readBtn  "Read More" + span.icon-arrow-right > svg
```
Grid: `.ideasListingWrapper .ideasPostContainer .ideasPosts` is `display:grid; repeat(4,1fr); gap:1rem`, then 3, 2, 1 columns by breakpoint.

**Important: all card CSS is scoped under `.ideasListingWrapper .ideasPostContainer .ideasPosts .single-post-item`.** The class `.single-post-item` alone has no styling, so a new page can't just reuse the card markup. We re-declare the card in our own nested file.

Card spec:
- Card: white, `border-radius:11px`, `box-shadow:0 0 18.6px rgba(0,0,0,.15)`, `overflow:hidden`, `transition: background-color .3s`; hover bg `#F5D59A` (**becomes the pink for us**), image scale 1.05; `.postTag` hover turns wine fill with white text.
- Image: `aspect-ratio:16/9.5`, `object-fit:cover`, `.img-holder {overflow:hidden}`, 0.3s transform.
- `figcaption`: padding 1rem, flex column, `min-height:13rem`.
- `.post-title`: Funnel Display, 100% size, weight normal, line-height 1.4, wine, `!important` on the font family.
- `.postTag`: padding 4px 8px, radius 5px, 0.5px `#C1C4C7` border, bg `#F3F5F9`, 60% size, weight 600, letter-spacing .8px, colour `#5E6062`.
- `.readBtn`: 90%, weight 500, letter-spacing .32px, wine, `margin-top:auto`; arrow svg 16px, nudges 4px right on hover.

Filter/search area (`.ideasFilters`, `.filterTab`, `.searchBox`) is not needed for the Observatory landing page. If we add it later, **do not reuse `.ideasListingWrapper`, `.filterTab` or `#ideasPosts`** (see section 7).

## 5. Single article

Body class `single single-our-ideas`; `<main class="ourIdeas is-pt-05">`. All single CSS is scoped under `.ourIdeas`. Structure:
```
main.ourIdeas
  section.wrapper.banner-wrapper.main-banner.desktop-banner-wrapper   (flex, 2 columns)
    .left-container > .banner-caption: .infoBox (.publishDate | .ideaCategory), h1, p.postType > a, p.authorNames, .socialWrapper(.shareText + .socialIcon x4)
    .right-container > .banner-image > img
  section.wrapper.section-wrapper.body-wrapper > .inner-container > .inner-body-content (WP block content)
     then .authors-container > .authorsHeading + .section-author (figure with .author-img + figcaption)
     then .relatedArticles > h2.relatedHeading + .blocksContainer > a.relatedArticle (.relatedImage, .relatedContent: .categoryTags p.region, h3.title, p.readBtn)
```
Key values:
- `.left-container`: width 50%, padding `1.6rem 1.6rem 1.6rem 8vw`, background `#F8EACE` (**becomes the pink**), vertically centred. At <=991 it stacks (`flex-direction: column-reverse`, so the image comes first), padding changes at 768 and 575.
- `h1`: Funnel, 220% (180% under 991), weight 300, line-height 1.25, wine.
- `.postType a`: uppercase chip, 75% size, 600 weight, white 80% bg, radius 5px, grey shadow.
- `.infoBox`, `.authorNames`: 90%, weight 500, `#414244`, letter-spacing .32px.
- `.banner-image img`: 100% height and width, cover.
- `.inner-body-content`: `padding-top:4rem`, `#414244`, `h2` Plus Jakarta 200%, lists `disc`.
- `.wp-block-image`: padding `1rem 16vw` (8vw at 768, 4vw at 575); figcaption centred grey with bottom border.
- `.authors-container` / `.relatedArticles`: padding `4rem 16vw`. Authors are a 2-column grid of cards (radius 11px, same shadow, 107px square photo, radius 12px). Related is a 3-column grid (`.relatedArticle` radius 11px, same shadow).
- Font size on `.ourIdeas`: 18 / 17 / 16 / 15px at 1200 / 768 / 480.

## 6. Observatory theme colour (light pink)

The pink replaces the cream accents; everything else stays Dalberg. Proposed tokens, all scoped to the page wrapper:
```
--do-pink:        #FABED6   /* main light pink, from the Provocations artwork */
--do-pink-soft:   #FBCADE   /* newsletter box, tag chips, soft fills */
--do-pink-deep:   #F0A6C4   /* rings, borders */
--do-blue:        #5073F4   /* Perspectives */
--do-blue-soft:   (derive) 
```
Uses: single banner `.left-container` background (was `#F8EACE`), card hover background (was `#F5D59A`), sub-nav accents, Provocation vs Perspective tag chips. To confirm with the designer: exact hex values. The mockup used a darker maroon/pink family (`#5C1A34`, `#C2447A`) that is **not** the live palette.

## 7. Conflict risks and how to avoid them

**CSS (final.css has 144 element-level rules that bleed everywhere):**
- `header {position:fixed; width:100%; ...}` and `header nav ul ...`: **never use a `<header>` element for anything except the global header.** The mockup uses `<header class="topbar">` and `<header class="article-head">`, which would turn fixed on live. Use `<div>`.
- `section {position:relative; padding:40px 0}`: every `<section>` gets padding. Use `<div>`, or reset explicitly inside our scope.
- `article p/ul/ol/li {max-width:740px; margin:auto; padding-bottom:25px}`: avoid `<article>` for cards.
- `h2 {font:700 46px/52px; max-width:740px; margin:auto}`, `h3-h6` similar: set font, margin and max-width on every heading we use.
- `a {color:#881946; text-decoration:none !important}`, `ul,ol {list-style:none}`, `figure {line-height:0}`, `body {line-height:1; font:300 18px/24px; padding-top:80px}`, `main {min-height:calc(100vh - 546px)}`, `table` styles.
- `!important` on fonts is common in `.ourIdeas` and the cards, so match with `!important` only where unavoidable.
- Generic class names the theme already styles: `.btn` (28 rules), `.tag` (12), `.hero` (8), `.more` (4), `.share` (7), `.topbar` (2), `.wrap` (3), `.row` (13), `.active` (37), `.section-title` (12), `.subscribe-form` (8), `.legend` (4). The mockup uses several of these. **Prefix every class with `do-`**; none of the `do-` names exist in final.css.
- Variables: `--line`, `--paper`, `--shadow` collide (see section 2). Use only `--do-*`.
- Bootstrap 4.1.3 grid is loaded: `.container`, `.row`, `.col-*` exist, and final.css overrides `.container:has([class*="lazyblock-"])`. Avoid bare `.container` inside our block.
- Fixed-bar offsets: global header 56-59px, sub-nav 55px at `top:56px`, body `padding-top:110px`. Anchor scrolling needs `scroll-margin-top`.

**Output form:** one file, `observatory.css`, with native CSS nesting, everything under `.do-observatory { ... }`. final.css already uses native nesting (`.Headercontainer { .VideoContainer {...} }`, `@media` inside rules), so it is safe in this theme's browsers.

**JS:**
- No globals and no jQuery: wrap in an IIFE, vanilla JS, query only `.do-observatory` elements.
- Do **not** reuse `#ideasPosts`, `.ideasListingWrapper`, `.filterTab`, `.searchBox`: `newDesign.js` binds them and posts `action=filter_ideas` to `/wp-admin/admin-ajax.php`, replacing `#ideasPosts` innerHTML with the all-ideas results.
- Do not reuse `.slick`, `.hamburguer`, `.expand-page-nav` for anything custom. Reusing `.sub-page-nav-wrapper`, `.expand-page-nav` and `.page-nav` is intentional, because `functions.js` handles them globally.
- `custom.js` binds `$(window).scroll` to close the header menu. Our scroll listeners must be passive and not call `preventDefault`.

## 8. Plan for the local build (next step)

Folder `~/Documents/Dalberg Observatory/` (Vite, http://localhost:5173):
```
src/
  index.html                 landing page (Observatory)
  article.html               single post page (sample content)
  partials/header.html       real global header markup (dev only)
  partials/footer.html       real global footer (dev only)
  css/theme-base.css         dev-only stand-in: :root vars + reset + element rules + header/footer/subnav, taken from final.css
  css/observatory.css        THE LIVE FILE. nested, all under .do-observatory
  js/observatory.js          THE LIVE FILE. IIFE, vanilla
```
- On live, only `observatory.css` and `observatory.js` are enqueued (conditional on the new post type, archive and `page-dalberg-observatory` template). `theme-base.css` is never shipped.
- Landing page order (from the v4 mockup, using Dalberg components): header + sub-nav, live-text hero, "How we work" with the two types, Provocations card grid, Perspectives card grid, subscribe (existing pink Mailchimp box), footer.
- Post type later: CPT `dalberg-observatory` with a category taxonomy (Provocation, Perspectives). The card and single templates map one-to-one to the markup above, with the pink variables applied.

## 9. Open questions

1. Header logo: is there an Observatory logo file for the sub-nav bar (like `logo-data-insights.png`), or text?
2. Sub-nav CTAs: confirm the final list and whether each is an in-page anchor or a separate page (Provocations, Perspectives, About, Subscribe, Team?).
3. Exact pink and blue hex values, and a blue for the Perspectives chips.
4. Hero: pink background with live text, or keep the video?
5. Does "Meet the Dalberg Observatory Team" stay on the landing page?
6. Should the single page keep the Related Articles and Authors blocks, and should Related pull only Observatory posts?

## 10. Build status (2026-12-07)

Answers received: text brand for now; 4 nav CTAs (Provocations, Perspectives, About, Subscribe); pink `#FABED6`, blue `#5073F4`; hero = text left + featured post right; no changes to home or other pages; Related Articles stay, Authors block provided as optional; Provocations and Perspectives get their own listing pages (referenced from the v4 mockup views).

Pages (http://localhost:5173/): `observatory.html` (landing), `provocations.html`, `perspectives.html`, `article.html` (sample single). `index.html` is the untouched v4 mockup (byte-identical to the Downloads file).

| File | Role | Ships live? |
|---|---|---|
| `src/css/observatory.css` | All Observatory styles, native nesting, `.do-observatory` / `.do-subnav` scope, `--do-*` variables | **Yes** |
| `src/js/observatory.js` | Vanilla IIFE: active sub-nav item, subscribe form demo | **Yes** |
| `src/partials/subnav.html` | Wine sub-brand bar markup (reuses `.sub-page-nav-wrapper`) | Yes (page template) |
| `src/css/theme-base.css`, `src/js/dev-header.js`, `src/partials/{header,footer,dev-head}.html` | Stand-in for the live theme | No (dev only) |
| `src/assets/*.svg` | Placeholder pink and blue artwork | Replace with real images |
| `scripts/build-theme-base.py` | Regenerates theme-base.css and header/footer partials from `reference/` | No |

Pages use `<!--#include "partials/…"-->`, resolved by a small Vite plugin. Run `python3 -I scripts/build-theme-base.py` to regenerate the dev theme base.

Decisions and assumptions to confirm:
- Hero tagline is variant A (the "Confident" one); variant B is not used.
- Cards follow the Insights & Ideas card exactly (tag chips, title, Read More, 4-column grid). Hover colour: pink for Provocations, soft blue `#DCE3FD` for Perspectives. Perspective blue-soft is derived, not supplied.
- The "Meet the Observatory Team" block and the old Mailchimp box are not part of the new page; the subscribe box is a pink placeholder form (on live, swap in the existing Mailchimp embed inside `.do-subscribe__box`).
- `article.html` shows the claim callout, figure and sources box from the v4 mock, restyled in pink; these are not in the theme's single template.
- Authors block is in `article.html` inside `data-do-optional="authors"`; delete that div to remove it.
- Live needs body class `page-template-business` (for the hamburger-only header) and `data-do-page` on `<body>` (for the active nav item); these must come from the new page/CPT template.
- Verified: no horizontal overflow at 375px on all 4 pages, no console errors, mobile sub-nav overlay works, `npm run build` passes.
