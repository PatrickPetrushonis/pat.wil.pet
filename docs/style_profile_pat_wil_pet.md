# Style profile: pat.wil.pet

Profile for the SCSS style guide (§16). It holds every fact specific to pat.wil.pet (Vite, React 19 TSX). A rule in the core guide refers here; the core names no file, class, or value of this site. `scripts/check_styles.py --profile <this file>` reads the tables below and compares them to the code (15.7).

*Last reviewed: 2026-12-02. Stack: Vite with Dart Sass (the `sass` package; installing it is enough for `.scss`, no Vite plugin: [Vite docs](https://vite.dev/guide/features)), module system (`@use`, `@forward`, `sass:math`), loaded through `src/styles/main.scss`, imported by `src/main.tsx`. Markup is React 19 TSX and `index.html`. Built-in modules load only with `@use`, and only Dart Sass supports that ([Sass docs](https://sass-lang.com/documentation//modules/math)).*

---

## 0.13 Code outside the styles

Behavior of every file under `src/` other than `main.tsx`, `App.tsx`, `components/LinkCard.tsx`, `components/ThemeToggle.tsx`, `utils/theme.ts` and `styles/` is Unknown until read (0.13).

## 1.1 Layout

```
src/styles/
├── main.scss                 entry: the only file that loads base/ and components/ partials
├── utilities/
│   ├── _index.scss           forwards functions, mixins, variables
│   ├── _variables.scss       every token
│   ├── _functions.scss       color(), theme()
│   ├── _mixins.scss          breakpoint(), lift-on-hover
│   ├── _themes.scss          emits the theme custom properties
│   └── _helpers.scss         single-purpose utility classes
├── base/
│   ├── _app-root.scss        React mount point height
│   ├── _base.scss            element defaults, page shell, focus, reduced motion
│   └── _grid.scss            12-column flex grid
└── components/
    ├── _page.scss  _header.scss  _header-tokens.scss  _nav.scss  _nav-tokens.scss  _theme-toggle.scss  _theme-toggle-tokens.scss
    ├── _footer.scss  _footer-tokens.scss  _buttons.scss  _buttons-tokens.scss
    └── _sections.scss  _sections-tokens.scss  _link-cards.scss
```

## 1.4 Reference site

The reference site is the base site. These partials are copies of its files with the differences below. Each copy changes only where this repository needs it.

| Partial | Relation to the base site |
|---|---|
| `utilities/_functions`, `_helpers`, `_index`, `_mixins`, `_themes` | identical |
| `utilities/_variables` | differs: `$header-height` is `0`; no `$prose-*` tokens |
| `base/_base` | identical |
| `base/_grid` | identical; `main.scss` loads it with `$wide-screen: util.$large-screen`, so `.flex__wide--N` starts at `$large-screen` (the shared default: `$medium-screen`) |
| `base/_app-root` | new here |
| `components/_header`, `_footer`, `_buttons`, `_sections` | the packs' copies (header, footer, buttons and sections styles packs), each with its token partial; `_sections` has no `.section__title`, `.section__rule--*`, `.flex__small--alt` |
| `components/_theme-toggle` | identical (the `theme-toggle-styles` pack) |
| `components/_nav` | new here: the `nav-styles` pack's copy, with its token partial |
| `components/_link-cards` | new here |
| `components/_page` | new here |
| `main.scss` | differs: loads this repository's partials |
| `_about`, `_projects`, `_prose` | base site only |

The checker does not compare this table; 1.4.3 covers it.

## 2.2 Token reference

| Group | Tokens |
|---|---|
| Palette | `$color-map`: `primary` (`light`, `mild`, `mid`, `dark`), `gray` (`light`, `mild`, `mid`, `dark`, `jet`) |
| Site roles | `$site-roles-light`, `$site-roles-dark` |
| Breakpoints | `$small-screen` 768px, `$medium-screen` 1024px, `$large-screen` 1366px, `$nav-screen` (equal to `$small-screen`) |
| Font | `$font-family` |
| Spacing | `$space-xs` 5.5px, `$space-sm` 11px, `$space-md` 22px, `$space-lg` 44px |
| Fixed-bar geometry | `$header-height` 0, `$header-height-mobile` 65px, `$footer-height` 55px, `$iframe-offset` 190px |
| Controls | `$nav-toggle-size` 28px |
| Motion | `$transition` (`all 0.3s ease-out`) |
| Shadows | `$inset-shadow` |
| Grid | `$grid-columns` 12, `$grid-gutter` |
| Layering | `$header-container`, `$button-return-top`, `$z-nav-toggle` (z-index) |

## 2.3 Derived values

`$header-height-mobile` equals the theme toggle (42px) + 2 × `$space-sm` margins + the 1px border = 65px. `$header-height` is `0` because the bar is fixed over the page: `.content` pads its top by `$header-height-mobile`. The footer height reserved below the content is measured at runtime by `useElementHeight` in `Layout.tsx` and written as a stylesheet rule (§12.1); `$footer-height` is the shared shell's fallback before the first measurement. The scroll threshold `100` appears in `Header.tsx` and `ScrollToTop.tsx` and mirrors no CSS value. `$iframe-offset` is the viewport height that a link card leaves free: at every width the card's `height` is `calc(100vh - $iframe-offset)` and its frame fills what the title bar leaves (owner decision, 2026-12-26).

## 3.1 Brand elements

`color()` applies to `.header-container`, `.footer-container` and the brand fills `.button`, `.button--primary` and `.button__return-top`.

## 3.2 Roles

| Role | Purpose | Light | Dark |
|---|---|---|---|
| `surface` | Page background | gray-light `#f0f2f3` | gray-jet `#21262b` |
| `text` | Body text | gray-jet `#21262b` | gray-light `#f0f2f3` |
| `text-muted` | Secondary text | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `link` | Link text | primary-mild `#006cb2` | primary-light `#009bff` |
| `focus` | Focus outline | primary-mild `#006cb2` | primary-light `#009bff` |
| `border` | Structural lines | gray-mid `#5a6877` | gray-mid `#5a6877` |
| `border-subtle` | Dividers, card borders | gray-mild `#a9b2bc` | gray-dark `#434c56` |
| `border-strong` | Borders that signal state | gray-mid `#5a6877` | gray-mild `#a9b2bc` |
| `fill-strong` | Solid fills | gray-jet `#21262b` | gray-mid `#5a6877` |

## 3.4 Theme mechanics

An inline script in `index.html`'s `<head>` sets `data-theme` before first paint: the saved choice if there is one, otherwise the operating system preference. `ThemeToggle.tsx` flips it through `utils/theme.ts` and saves the choice. The toggle is a component behind one flag: `THEME_TOGGLE` in `utils/theme.config.ts` (and `TOGGLE` in the `index.html` script) is `true`; with `false` the site shows only in `DEFAULT_THEME` (`light`) and `Header.tsx` does not render `ThemeToggle.tsx`. `index.html` hard-codes the flag and default that `utils/theme.config.ts` holds, and the `localStorage` key (`theme`) that `utils/theme.ts` holds. Before the toggle the site followed the operating system only, through the `prefers-color-scheme` block of `_themes.scss` (3.4.8); a visitor with no saved choice still gets that.

## 3.5 Contrast

**3.5.1** Each role meets its threshold against `surface` in both themes:

| Role | Required | Light | Dark |
|---|---|---|---|
| `text`, `text-muted`, `link` | 4.5 | 13.58, 5.08, 4.94 | 13.58, 7.10, 5.18 |
| `focus`, `border-strong`, `fill-strong` | 3 | 4.94, 5.08, 13.58 | 5.18, 7.10, **2.67** |
| `border`, `border-subtle` | none (structural) | 5.08, 1.91 | 2.67, 1.75 |

The text of `.link-card__open` (`gray-light`) on its fill (`primary-mild`) is the same color pair as `link` on `surface` in the light theme, 4.94:1. The hover fill `primary-mid` is darker, so the ratio is higher.

Exempt role: dark `fill-strong` (2.67:1 against `surface`), listed in §15.9. A control that uses `fill-strong` also carries `border-strong` and a text or weight change.

## 3.6 Color audit exceptions

A row names a selector and property the original colored and the new stylesheet colors differently; the reason records the approved change.

| Selector and property | Reason |
|---|---|
| `.link-card__open { background-color }` | `.link-card__open` is `button button--primary` (owner decision); `.button--primary` holds `#006cb2`. |
| `.link-card__open { color }` | `.button` holds `#f0f2f3`. |
| `.link-card__open:hover { background-color }` | `.button--primary:hover` holds `#005d99`. |

## 3.6 Color remap

Each row is an original color the new stylesheet holds as another value; the audit reads the original as the new value.

| Original | New | Reason |
|---|---|---|
| `#f5f5f5` | `#f0f2f3` | `gray` `light` of the gray palette the sites share (owner, 2026-12-14). |
| `#bdbdbd` | `#a9b2bc` | `gray` `mild` of the gray palette the sites share (owner, 2026-12-14). |
| `#616161` | `#5a6877` | `gray` `mid` of the gray palette the sites share (owner, 2026-12-14). |
| `#424242` | `#434c56` | `gray` `dark` of the gray palette the sites share (owner, 2026-12-14). |
| `#212121` | `#21262b` | `gray` `jet` of the gray palette the sites share (owner, 2026-12-14). |
| `#ffffff` | `#f0f2f3` | `mono` `paper`, the return-to-top arrow, is `gray` `light` (owner, 2026-12-14: off-white in place of pure white). |

## 4.3 Image mixins

None.

## 5.4 Cascade order

No component rule wins by load order. The grid classes win by emit order (5.4.2).

## 7.1 Rows outside the grid

`.link-card__bar` is a flex row with `gap` and `$space-*`.

## 7.2 Mount point

The React mount point is `#root` in `index.html`; it carries the class `.app-root`, which has `height: 100%`. A style for `#root` goes on `.app-root` (5.1.2).

## 8.1 Coupled sub-blocks

None.

## 8.2 Hover and transitions

`.link-card__open` darkens its fill on hover (8.2.1).

## 9.1 Heading exceptions

`.link-card__title` sets its own size and alignment.

## 9.2 Long-form content

None.

## 11.5 Control sizes

`.link-card__open` is 38px tall (16px line-height + 2 × `$space-sm`) and at least 80px wide. The theme toggle is 42px; return-to-top is 44px. The hamburger checkbox is 28px (`$nav-toggle-size`): it covers the 28px menu icon, and it renders only while `HEADER_NAV` lists an entry.

## 11.7 Status text

None. The site has no status indicators.

## 11.8 Expanding regions and tabs

None. The header menu (`Nav.tsx`) renders nothing for an empty `HEADER_NAV`, so no region expands here.

## 12.1 Layout components and generated rule

The layout component is `Layout` (`Layout.tsx`). `App.tsx` renders `Layout` with `pagename` around `Home` (`pages/Home.tsx`), which renders `.content > .dashboard > .flex-content` and one `LinkCard` (`components/LinkCard.tsx`, props `name` and `url`) per entry of `SITES`; `LinkCard` renders the grid item `flex__small--12 flex__large--6 flex__wide--3` (four cards per row from `$large-screen`). The page-section component `PageSection` (`PageSection.tsx`) is not used by a page. The one generated rule is the `<style id="footer-padding-style">` element in `Layout.tsx`, filled from the measured footer height. Class names in `index.html` count as markup uses.

## 12.2 Script-affected selectors

| Selector | Set by | On | Styled in |
|---|---|---|---|
| `[data-theme]` on `<html>` | `index.html` inline script; `ThemeToggle.tsx` | `<html>` | `utilities/_themes.scss`, `components/_theme-toggle.scss` |
| `.fixed` | markup (hard-coded) | `.header-container` | `_header.scss` |
| `.header-container--slim` | `Header.tsx` (`useScrolledPast`, 100px) | `.header-container` | `_header.scss`, `_theme-toggle.scss` |
| `.is-open` | `Nav.tsx` | `.nav__menu` | `_nav.scss` |
| `.is-visible` | `ScrollToTop.tsx` (`useScrolledPast`, 100px) | `.button__return-top` | `_buttons.scss` |
| `.button--secondary` | none; the buttons pack ships it | none | `_buttons.scss` |
| `.button--gray` | none; the buttons pack ships it | none | `_buttons.scss` |
| `.section__content--notice` | none; the sections pack ships it | none | `_sections.scss` |

Exempt from the `is-` prefix (4.1.2): `.fixed`, `.header-container--slim`, `.button--secondary`, `.button--gray`, `.section__content--notice`.

## 12.3 Components and hooks

| Partial | Classes | Appearance |
|---|---|---|
| `_page` | `.content`, `.dashboard` | Layout only |
| `_header` | `.header-container`, `.header-controls`, `.header-logo` | Brand bar |
| `_nav` | `.nav__container`, `.nav__toggle`, `.nav__toggle-icon`, `.nav__menu`, `.is-open` | Brand bar |
| `_footer` | `.footer-container`, `.footer-controls`, `.footer-signature`, `.social-icon__container`, `.social-icon` | Brand bar |
| `_buttons` | `.button`, `.button--primary`, `.button--secondary`, `.button--gray`, `.button__return-top` | Brand fills |
| `_sections` | `.section__container`, `.section__content`, `.content--center`, `.section__content--notice` | Themed |
| `_link-cards` | `.link-card`, `.link-card__bar`, `.link-card__title`, `.link-card__open` | Themed; the open link is a primary button with no margin |
| `_theme-toggle` | `.theme-toggle`, `.theme-toggle__icon`, `.theme-toggle__icon--sun`, `.theme-toggle__icon--moon` | Themed |
| `_grid` | `.flex-content`, `.flex__small--N`, `.flex__large--N`, `.flex__wide--N` | Layout only |
| `_base` | element rules, `.main-container`, `.main-content`, `.skip-link` | Themed |
| `_app-root` | `.app-root` | Layout only |
| `_helpers` | `.mobile-only`, `.hide-on-mobile`, `.hide-on-mobile__inline`, `.hide`, `.center`, `.marg-{side}-0`, `.pad-{side}-0`, `.visually-hidden` | None |

Markup hooks with no rule: `.nav__toggle-switch`.

`.nav__toggle-switch` is the hamburger checkbox in `Nav.tsx`; `_nav.scss` styles it by its `input[type='checkbox']` selector. The menu renders none of its markup while `HEADER_NAV` is empty.

## 12.4 Runtime class names

Applies (React). Classes are set with `className`. A state-dependent class is a conditional between complete strings (`visible ? 'button__return-top is-visible' : 'button__return-top'`). Every other class in `Home.tsx`, `LinkCard.tsx` and `ThemeToggle.tsx` is a static string.

## 15.9 Checker settings

| Key | Value |
|---|---|
| `stack` | React 19 TSX; Vite; Dart Sass |
| `markup extensions` | `.tsx`, `.ts`, `.html` |
| `markup roots` | `.`, `../index.html` |
| `theme key files` | `../index.html`, `utils/theme.ts` |
| `exempt roles` | `dark:fill-strong` |
| `text-shadow files` | `components/_buttons-tokens.scss`, `utilities/_variables.scss` |
| `!important files` | `base/_base.scss`, `utilities/_helpers.scss` |

`theme key files`: the first file reads the key with `getItem('<key>')`; the second declares `STORAGE_KEY = '<key>'`. Paths are relative to `src/`. Markup roots are relative to `src/`; `.` is `src/` itself, `../index.html` is the file beside it.

---

# References

- Vite CSS and Sass: <https://vite.dev/guide/features>
- Sass interpolation, including custom property values: <https://sass-lang.com/documentation/interpolation/>
- Sass math module: <https://sass-lang.com/documentation//modules/math>
- CSS Color Adjustment Module Level 1 (`color-scheme`): <https://www.w3.org/TR/css-color-adjust-1/>
- WCAG 1.4.3 Contrast (Minimum): <https://w3c.github.io/wcag/understanding/contrast-minimum.html>
- WCAG 1.4.11 Non-text Contrast: <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Sass mixed declarations (`mixed-decls`): <https://sass-lang.com/d/mixed-decls>

## 0.18 Layout audit exceptions

| Item and property | Reason |
|---|---|
| `main a "Open patrickpetrushonis.com" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main a "Open eidetus.com" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main h2 "Patrick Petrushonis" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main h2 "Eidetus" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main a "Open ninelivesikigai.org" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main a "Open petlia.net" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main h2 "Nine Lives Ikigai" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main h2 "Petlia" { box } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `#doc { scrollHeight } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `#wrap div.flex-content { rows } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `#wrap div.link-card__bar { rows } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `#wrap div.link-card__bar #2 { rows } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `#wrap div.link-card__bar #3 { rows } @1366-1366` | Dashboard of deployed sites: four cards per row from 1366px with no section max-width, chosen by the owner. |
| `main h1 "Patrick Petrushonis" { * } @375-1366` | The owner removed the page heading with the header (2026-12-10). |
| `main h2 "Patrick Petrushonis" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main a "Open patrickpetrushonis.com" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main h2 "Eidetus" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main a "Open eidetus.com" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main h2 "Nine Lives Ikigai" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main a "Open ninelivesikigai.org" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main a "Open petlia.net" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `main h2 "Petlia" { * } @375-1366` | The page shell is the pack `Layout`, which renders no `<main>`; the audit keys these elements under `main`, so each is reported missing and its replacement under the new path is counted as added (72 MISSING and 72 ADDED, 2026-12-11) and not compared. Checked by eye. |
| `#doc { scrollHeight } @375-1365` | The pack header (fixed, 65px) and footer (55px) are new (owner, 2026-12-10); the page is 44px to 53px taller. |
| `#doc { bottomSpace } @375-1366` | The pack footer (`$footer-height` 55px) is new; the space below the last measured text grows 55px to 56px. |
| `#fixed-top { bottom } @375-1366` | The page had no header; the pack header is fixed and 65px tall. |
| `#header { rows } @375-1366` | The page had no header; the pack header is one row. |
| `#fonts { loaded } @375-1366` | Cause not isolated: Oxygen 400 now loads beside 700 after the pack header and footer were added. |
| `#wrap div.link-card__bar #2 { rows } @375-375` | `.link-card__open` is a `.button`: `font-size: 14px` below `$small-screen` where it was 16px; the second card's bar fits one row. |
