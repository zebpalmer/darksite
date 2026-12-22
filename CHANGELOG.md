# Changelog

All notable changes to darksite are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.28.0] — 2026-12-22

### Added

- `ImageViewer`: one large image inside the page, beside the controls that act on it. Three fits
  (`contain`, `width`, `actual`) that stay when `src` changes; a click moves to the next fit toward
  the point clicked. `src`, `alt`, `fit` (bindable), `label`, `controls`, `preload`, `empty`, an
  `info` snippet, `onfit`, `onload` and `onerror`. `nextFit` and `IMAGE_FITS` are exported for a
  page's own hotkey.

## [0.27.0] — 2026-11-12

### Added

- `Tracker`: where a multi-step process stands, one row of segments. `steps` (labels, or
  `{ label, title }` for a tooltip per step), `current` (0-based), `state` (`active`, `stopped` in
  `stoppedTone` `danger` or `warning`, or `done`, which completes every step). The list is named by
  its summary ("Step 3 of 6: Downloading", from `strings.trackerStep`), the current step has
  `aria-current="step"`, and in a container under 540px only the current step's label shows, with no
  horizontal scroll at 320px.
- `SectionHeader`: a section's heading with a count and optional actions, on `PageHeader`'s rhythm.
  `title`, `count` (hidden when undefined, shown at 0), `level` (`2` default or `3`), `tone` for the
  count (`neutral`, `warning`, `danger`), an `actions` snippet and an `id` for the section's label.
- `Chip appearance="outline"`: a toggle's off state quieter, transparent with a gray edge and gray
  text. `isNew` in a toggle (not only a suggestion) now has a dashed edge: accent when on, a stronger
  gray when off, with its `NewBadge` gray as well.
- `Lightbox inset`: a margin of scrim (a CSS length or pixels) around the content, where a press
  closes it. `Lightbox keys={false}`: no ← → Home End + − 0 bindings and no key caps or key hints on
  its buttons; Esc still closes.
- `Sheet fill`: the body stops scrolling and becomes a column, so its only child (or one with
  `flex: 1; min-height: 0`) takes its full height, for two-column content with its own scroll areas.

## [0.26.0] — 2026-11-12

### Added

- `NavItem.badgeTone`: `neutral` (default, as before), `warning` or `danger`, for an item's badge in
  `SideNav`. Warning and danger use the state roles' text on their tint, which the contrast check
  already covers in every mode. A dot badge (`badge: true`) now shows, as a small mark in the same tone; it rendered nothing before.
- A collapsed `SideNav` group shows its items' badges on its toggle: the sum of their numeric
  badges, in the highest tone among them (danger, then warning, then neutral). Dots do not sum, and
  a sum of zero shows nothing.

### Fixed

- `SideNav` on a phone dropped its badges: the select's options now read `Label (5)`, or
  `Label (new)` for a dot.

## [0.25.0] — 2026-11-11

### Added

- `Sheet size`: `md` (default, the widths so far: up to 640px from the bottom, 440px from the
  right), `lg` (960px) or `full` (1400px). It sets the bottom sheet's maximum width and the right
  drawer's width, never past the viewport; a wide drawer keeps a 32px strip of scrim beside it.
  Under 768px every size is the bottom sheet, as before.

### Fixed

- The collapsed `NavRail`'s tooltip could be covered by page content: the shell's sticky rail is
  its own stacking context, so a positioned, layered element in the main column (a card with a
  `z-index`) painted over it. The tooltip now shows in the browser's top layer (a manual popover),
  above any stacking on the page, for items, the version and the `search` and `status` slots'
  `tip()` alike; a browser without the Popover API keeps the fixed tooltip. A scroll now hides a
  hover tooltip, and one shown for keyboard focus follows its item while it is in view.

## [0.24.1] — 2026-11-07

### Fixed

- A collapsible `Pane` cut its own title short ("Fram…" for "Frame log"): the toggle's negative
  margin made the button 12px wider than the room its heading sized for. The heading takes the
  margin now; the hover ground still reaches 6px past the text.

## [0.24.0] — 2026-11-07

### Added

- `ChoiceTiles`: pick one of a set of things that each carry a line of state — the unit to work on,
  the site to report from. A radio group of tiles laid out by its own width (`min`, default 160px),
  each with a label, one meta line, an optional icon and an optional `StatusBadge`; one tab stop,
  arrow keys move and select, 56px with a meta line and at least 44px on touch.
- `CodeCallout`: a short code shown large to be written down, read aloud or typed on another
  device. Mono at 48px (36px under 240px of its own width), weight 500, the instruction as a label
  and one meta line; screen readers hear it one character at a time; `copy` adds a CopyButton and
  `accent` a leading stripe. The one text above 32px outside an article title.
- `ConnectionStatus`: the app's link to its server, for the top bar or the rail's `status` slot —
  offline, reconnecting, syncing, changes waiting, or changes the server refused (a panel listing
  each with its reason, Dismiss and an optional Retry). Renders nothing while all is connected and
  sent; follows `navigator.onLine` when the app passes no `online`; one polite live region.
- `Card aspect` (`16:9` default, `4:3`, `1:1`, `3:4`, `2:3`) and `Card fit` (`cover` default, or
  `contain` to show the whole picture — a product shot, a cover, a scan).
- Print: pages print in the light theme wherever a mode was set, including from a brand; the
  shell's rail, tab bar, top bar, top navigation, banners, action bar, toasts and tooltips stay off
  paper, and `AppShell` drops its locked heights. `ds-print-hidden` and `ds-print-only` mark the
  rest. `tokens.json` names the print theme (`color.printTheme`).
- A heading font: `--font-heading` (the `sans` stack unless a brand sets `fonts.heading`) for page, detail, section, dialog, sheet, pane, empty-state, intro and error-page titles, and prose and article headings.
- `mode.init({ themeColor: true })` keeps `<meta name="theme-color">` on the page ground of the mode
  showing, following the device's light and contrast preferences; `applyThemeColor()` does it once.

## [0.23.1] — 2026-10-24

### Fixed

- `PageHeader` on a phone could stop folding before its `actions` were told `{ compact: true }`:
  the shell's actions are an icon button there already, so the first step changed nothing on
  screen, nothing was resized, and the header never measured again. A header that mounted with a
  title and several actions kept their full form and ran past a 320px page. The header now takes
  the steps it needs in one measured pass, without waiting for a resize, so it reaches `compact`
  at every width down to 320px (with 44px touch targets too) and settles in one frame instead of
  one per step.
- `PageHeader` under 560px: actions still wider than the header on their own line wrap onto a
  further right-aligned line instead of running past its edge.

## [0.23.0] — 2026-10-24

### Added

- `NavRail expandAt`: the width in px at which a rail with nothing stored starts expanded (default
  1440, as before); `false` starts it collapsed at any width and, unlike `pinned`, keeps the
  toggle. `AppShell` passes it as `railExpandAt`.
- `NavRail storageKey`: a full storage key for the remembered state, taking precedence over
  `rememberAs` (`darksite:rail:<rememberAs>`), so a product that already remembers this choice
  keeps its key and viewers keep their setting. `AppShell` passes it as `railStorageKey`.

### Changed

- The `NavRail` and `AppShell` cards and `shell.md` name `--ds-rail-w-expanded` as an override
  point (a wider rail for longer labels); the collapsed `--ds-rail-w` stays at 56px.

## [0.22.1] — 2026-10-18

### Fixed

- `Table`: after a sort or filter reordered the rows, a click outside a row's link, Enter on a row,
  and the arrow keys could open or focus a different row — the one first rendered at that
  position. Rows are now found where they are, not through an array bound to their first index.

## [0.22.0] — 2026-10-17

### Added

- `ds-article-ghost` covers every card Ghost renders on the web: buttons (Button's look, primary for
  Ghost's accent), header cards v1 and v2 (bands in the dark, light, accent and image styles, sizes,
  widths and the split layout, text over an image on the media scrim), file, product (star rating),
  call-to-action (layouts, sponsor label, backgrounds on the tints), signup (layouts, the form and
  its `loading`, `success` and `error` states), toggle, audio, video and Transistor cards, the
  alternate quote (`kg-blockquote-alt`) and the code card. The Ghost content page shows each one.
- `ghostCards`: an opt-in attachment for a post rendered headlessly, without Ghost's card script.
  It makes toggle headings disclosure buttons, turns on native audio and video controls, justifies
  gallery rows and sizes embeds from their width and height, names product ratings, and maps the
  colors Ghost's editor writes inline onto darksite's roles (`authorColors: true` keeps them). It
  re-runs on replaced content, cleans up after itself and does nothing on the server.

### Changed

- `ds-article-ghost` embeds take their own aspect ratio from the iframe's width and height (with
  `ghostCards`; 16:9 without it), and a player sized in percent keeps its height, instead of every
  embed being forced to 16:9.
- `ds-article-ghost` galleries are justified rows with `ghostCards`: each image whole at its own
  aspect ratio. Equal shares remain the fallback without it.

## [0.21.0] — 2026-10-17

### Added

- `ds-article`: the title is fluid in the article's width, 32px growing to 52px, and
  `--ds-article-title-size` sets it; it is the one text above 32px. The header has fluid space
  above it, 24px to 48px (`--ds-article-header-space`).
- `ds-article-kicker`: a section or category label above an article's title, in `ds-accent-text`;
  `ds-article-kicker-caps` sets it in small capitals and `--ds-article-kicker-color` mutes it.
- `ds-article-ghost`: an opt-in mapping of the Ghost CMS's card markup onto `ds-article`.
  `kg-width-wide` takes the wide column and `kg-width-full` the page column; galleries, bookmark
  cards, callouts and embeds are styled. The gallery has a Ghost content page.
- `Dialog size="hero"`: a `mark` snippet for an icon or logo, centered above the title. It is
  decorative (`aria-hidden`) unless `markLabel` names it, which makes it an image. Only the hero
  shows a mark.
- `Stat levels`: a count per stop on `scale` (`{ level, value }[]`, exported as `StatLevel`), shown
  in the meta line as a `ScaleBadge` and a count each ("Medium 2 · Critical 4"). Entries follow the
  scale's order with unknown last and wrap whole in a narrow tile. They replace the meta line's
  single badge; the stripe still comes from `severity` or `level`, and a `meta` follows last.
- Brand `roles`: a `ds-*` entry at the top of `roles` holds in every mode, and a mode's own map
  overrides it there, so a color fixed in every mode is written once.

### Changed

- `darksite-theme`: on a brand's own ground (`surfaces.*.bg`), the text roles are re-fitted to
  their designed contrast — 16.3:1 headings, 12.2:1 body, 8.5:1 secondary and 5.6:1 muted in dark —
  instead of keeping their lightness, so a darker or lighter page no longer pushes text brighter or
  dimmer than designed; muted text also holds 4.5:1 on `ds-bg-4`. A `surfaces.*.text` stays exact.
  Prebuilt schemes with their own grounds (Nord, Dracula and others) change slightly.
- `darksite-theme`: high contrast's ground follows a darker dark surface down and never sits above
  it, so high contrast is never the paler of the two.
- `Dialog size="hero"`: the actions stack full width on every viewport, the primary on top and
  Cancel a quiet ghost button under it, with the same name, Esc and scrim behavior; Tab reaches the
  primary first. Other sizes are unchanged.
- `ds-article-meta` draws its own "·" separators, attached to the item that follows, and never
  starts a line with one: write each item as one element and drop separator spans.
- `CodeBlock`, `BarSeries` and `Ring` reset their root margin in the `ds.base` layer at zero
  specificity, so the page's rules set the space around them.
- `Table striped` mixes its stripe in OKLab.

### Fixed

- A `CodeBlock` (or `BarSeries`, `Ring`) placed directly in a `ds-article` now takes the article's
  rhythm instead of sitting flush against the block above it.

## [0.20.0] — 2026-10-17

### Added

- `ds-text-heading`: a heading text role, a step brighter than `ds-text-1` in the dark modes (16.3:1
  on `ds-bg-1`) and darker in the light ones. `PageHeader`, `Intro`, `EmptyState`, `ErrorPage`,
  `Pane`, `Sheet` and `Dialog` titles and the `ds-prose` / `ds-reading` headings use it, and the
  contrast check holds it to 4.5:1 on every ground.
- `Banner strong`: the tone's solid fill instead of its tint (`ds-accent`, the new
  `ds-warning-fill`, or `ds-danger-fill`), with everything inside in the fill's contrast color and
  a secondary Button in `action` drawn as an outline. For a condition nobody may miss, such as a
  staging site. New roles `ds-warning-fill` and `ds-warning-contrast` (9.5:1).
- `--ds-chrome-top`: the sticky chrome's height at the top — the TopNav's in a `nav="top"` shell,
  0 with the rail. A sticky sidebar or map offsets its `top` by it; a sticky `TopBar`, `SideNav`
  and sticky `PageHeader` now stop below the TopNav instead of sliding under it.
- `Table striped`: a ledger's zebra rows. Every second body row takes a faint stripe (45%
  `ds-border-subtle` into the table's ground), restarting in each group. Hover steps up to
  `ds-bg-3` on a striped table, and a selected row's tint and a row mark keep precedence.
- `Stat scale` and `level`: a stop on an app's own `defineScale` scale, shown the way a severity is
  — the stop's 3px leading stripe (dashed for the scale's unknown stop) and a `ScaleBadge` in the
  meta line; with no `value`, the stop's name is the value ("Status: Good"). An unset or
  unrecognized level shows no stripe, and `severity` wins over a level.
- `CodeBlock size="comfy"`, to sit beside 18px long-form text: 16px mono on 26px lines, more
  padding, and a 32px copy button. `CopyButton size="comfy"` now also sizes the inline form: 32px
  with an 18px icon, still a 44px hit area on touch.
- `ds-article` in `base.css`: a long-form article layout for a public site, in the interface font
  at 18px in a 720px text column inside a 1120px wide column. Its own `<header>` (the title,
  `ds-article-summary`, `ds-article-meta`) sits in the text column, and `ds-article-wide` breaks a
  figure, table or code block out to the wide column. It centers itself, shrinks to a capped or
  phone-width column, and steps its headings down in a narrow container. New Article gallery page.
- `Dialog size="hero"`: a 520px centered dialog for a welcome or sign-up moment, with more padding
  and a larger centered title, defaulting to the `default` tone. On phones it is a full-width
  bottom sheet with a grab handle, like `Sheet`.

### Changed

- Softer body text in dark mode: `ds-text-1` is 12.2:1 on `ds-bg-1` (was 14.5:1) and `ds-text-2`
  8.5:1 (was 9.2:1), easier to read at length, with headings carried by `ds-text-heading`. High
  contrast keeps its brighter text.

### Fixed

- `darksite-theme`: a brand's dark `surfaces` no longer move high contrast's grounds and text to the
  dark surface's lightness. High contrast keeps its own darker grounds and brighter text, in the
  surface's tint, unless `surfaces.contrast` names its own.
- `PageHeader`: content after the title, such as chips, wraps onto a line under the title when the
  header is too narrow, instead of overflowing a phone-width page. The title keeps its one line and
  ellipsis, the header still compacts and moves its actions first, and a count with no room beside
  the title leads the second line.

## [0.19.0] — 2026-10-17

### Added

- `SearchPalette`: one search for a whole site — a modal (native `<dialog>`, in the modal stack)
  with a large field, results grouped under headings, scope chips with counts ("All · People 4 ·
  Records 23"), each group capped under All (`limit`, default 5) with "All N" to scope to it, the
  query marked in each title, and an `empty` snippet before anything is typed. The field is a
  combobox over a listbox of link rows: ↑/↓ move across the groups, Enter follows the active row,
  ⌘/Ctrl+Enter opens it in a new tab, Esc closes and returns focus. `search(query, signal)` is
  debounced and aborts stale requests; "Searching…" shows only after 300ms. Full screen on phones.
  Types `SearchGroup`, `SearchResult`, `SearchFn`.
- `searchShortcut(open, keys?)`: opens a search on `/`, ⌘K and Ctrl+K (`SEARCH_KEYS`), standing
  aside while the user types in a field or a modal is open.
- `ThemeToggle`: one icon button that flips between two modes (`modes`, default dark and light),
  a moon in a dark mode and a sun in a light one, labeled with the action ("Switch to light mode").
  While the mode follows the system, the device's preference decides. `showLabel` adds visible text.
- `mode.init({ fallback })`: the mode used while nothing is saved (default `system`, as before), and
  `modeScript(fallback?, storageKey?)`, the matching `app.html` head script. `MODE_SCRIPT` is
  `modeScript()`; it now also ignores a saved value that is not a mode. `isDarkMode(mode)`.
- `NavItem.section`: a heading inside its group's `TopNav` menu. A group with sections lays its
  menu out in one column per section (up to three across), its unsectioned items in a footer row
  under them; the phone sheet shows the headings too. `sectionItems(items)` splits a group's items
  the same way.
- `TopNav` menus show an item's `description` as a second line under its label (not in the phone
  sheet). The link's name stays its label; the description is its accessible description.
- `strings`: `switchToMode`, `searchPlaceholder`, `searchResults`, `searchScope`, `allResults`,
  `allCount`, `resultCount`, `noResults`, `searchFailed`, `moveHint`, `openHint`, `closeHint`.

## [0.18.0] — 2026-10-17

### Added

- `TableColumn.hideLabel`: the header is read by assistive technology but not shown, for a column
  whose cells explain themselves. A column with an empty `label` left its header cell without a
  name.
- `Table rowLabel(row)`: the accessible name of a row's link. The link wraps the first cell, so
  without it a row whose first cell is a status or a date was announced by that status or date.

### Fixed

- `Toaster`: the queue sits in a region landmark named "Notifications". It was page content outside
  every landmark, on every page that renders the shell.
- `Button`: a bare `aria-pressed` attribute passes through. It was overwritten with nothing unless
  `pressed` was set, so a toggle could not report its state without the pressed look.

## [0.17.0] — 2026-10-16

### Added

- `AppShell contentWidth`: caps the page content at a width and centers it (`true` for 1060px, a
  number of pixels or a CSS length), with the `TopNav`, `TopBar` and footer contents kept to the
  same width, so the product name, the page titles and the content share edges. A `FullBleed` or
  `WorkView` page still takes the whole column, and a page that renders an element with the
  `ds-wide` class uses `--ds-content-wide` instead (no cap unless the product sets one).
- `Stat variant="headline"`: the value at 28px in a new headline-number weight (650, the one
  weight above 500, for numbers only), with the label under it, for a public page's key figures.
  The label stays first in the markup, so it is read before the number. The role is in
  `tokens.json` as `headline-number`.
- `StatRow max={3}`: one per line below 480px, then all three across, with no empty fourth slot.

### Changed

- A top-nav `AppShell` with no `topBar` shows `headerActions` (on a page with no level-1
  `PageHeader`) in the `TopNav` instead of adding a bar under it. On a phone they collapse to an
  icon button beside the menu button that opens a full-width row under the bar. A rail shell still
  adds the slim bar.
- A `Steps` step with an `href` links its title, and no longer repeats the title as a separate
  "title →" link. Set `linkLabel` for a separate link under the text.

### Fixed

- `FactList layout="inline"` in a flex row sized to nothing and wrapped its values a character per
  line. It is no longer a query container (it has no container queries), so it sizes to its facts.
  The grid layout claims 320px in a flex row instead of nothing.

## [0.16.0] — 2026-10-16

### Added

- `AppShell proseAlign` (`start` | `center`): where a document page's `ds-prose` or `ds-reading`
  article sits in a column wider than its measure. It defaults to `center` with `nav="top"`, so a
  document page under a full-width top bar no longer hugs the left edge, and to `start` with the
  rail, as before.
- `Steps variant`: `list` (the default) or `cards`.

### Changed

- `Steps` is a plain numbered list by default: a number, a title and a line of text per step, one
  per line, with no box around each step. The tiles, three or four across, are now
  `variant="cards"`.

### Fixed

- `Table` headers on sortable columns no longer truncate while the column has room. The sort
  button's negative side margins made Chromium size the header 8px narrower than its label, so
  "Status" showed as "St…" even in a wide column.

## [0.15.0] — 2026-10-16

### Added

- `PageHeader` makes room at any width, not only on phones: when the title and the actions do not
  fit on one line, the shell's header actions collapse to their icon button first, then the
  `actions` snippet receives `{ compact: true }` so it can render icon buttons. It gives the room
  back as the header widens. Busy headers no longer overflow or cut the title.
- `AppShell` `headerActions` on a page with no level-1 `PageHeader` (a map, a custom work view)
  show in the `TopBar`, ahead of its actions — or, with no `topBar`, in a slim bar the shell adds;
  on a phone they collapse to an icon button and a row there. `headerActionsFallback={false}` turns
  that off. A level-1 header claims them even with `shellActions={false}`.
- `NavGroup.collapsed`: in a collapsible `SideNav`, `true` starts the group closed and `false`
  starts it open; unset, it starts closed unless it holds the current page, as before.
- `NavItem.description`: a sentence about the destination, shown as the item's tooltip in
  `SideNav` and read as its description.

### Changed

- `TopBar` `start` shrinks and scrolls sideways when the bar is short of room, so a row of filter
  chips no longer pushes the actions off the bar; the actions always sit at the end, phones
  included. The bar's contents now sit in an inner line, so the bar can hold the header actions'
  row beneath it.
- `NavRail` shows `version` collapsed too: centered, truncated to the rail, and whole in the rail's
  tooltip on hover. It showed only when expanded.

### Fixed

- A tooltip shown for keyboard focus stays through a scroll while its element is in view. Tabbing
  to an element below the fold scrolls the page, and that scroll hid the tooltip it had just shown.

- `ModePicker variant="segmented"` and `SegmentedControl` shrink to their container in a flex row
  or a grid cell and scroll sideways, the selected option in view. Six modes overflowed a 320px
  container there instead of scrolling.
- A collapsible `SideNav` lists the items outside any group. They have no toggle, and were hidden
  unless one of them was the current page.

## [0.14.0] — 2026-10-16

### Added

- `Card` passes every `<a>` attribute and handler to its link, typed — `role`, `aria-*`, `onclick`,
  `onkeydown`, `target` — so a select mode can make each card a checkbox. It passed only `data-*`
  and `aria-*`.
- `SegmentedControl` values may be booleans and `null` as well as strings and numbers, so a
  tri-state filter uses `true` / `null` / `false` directly.
- `defineScale` takes `unknown: { …, key: null }` for an unknown stop with no key cap: `ScalePicker`
  draws no cap on it and `fromKey` never picks it.
- `Combobox` reserves `--trail-w` (default 120px) beside its chevron when it has a `trailing`
  snippet, as `Input` does; the text no longer runs under the snippet.
- `Field` names its tip button "About {label}" (`strings.aboutField`), and `tipLabel` names it
  instead. Every tip was "More information", so a form with several had identical buttons.
- `Button reason`: why a disabled button is disabled. With it, the button renders `aria-disabled`
  instead of the native attribute, stays in the tab order, shows the reason as its tooltip on
  hover, focus and long press, and ignores clicks, Enter and Space, including form submission.
  A native disabled button is skipped by Tab, so a tooltip on it could never be read by keyboard.
- `docs/shell.md`: `trackModal` and `topmost` also work for a modal that is not a `<dialog>`, such
  as a full-screen viewer drawn as a fixed element. It gets no inertness of the page behind.

### Changed

- `JustifiedGrid` tiles are `position: relative`, and only the tile snippet's first element is
  stretched to fill the tile. Later elements are overlays the tile positions (a check mark, a
  badge), with no wrapper needed. Every direct child used to be stretched.

### Fixed

- `ScalePicker` with a fixed `columns` hides its key caps below `columns` × 104px, the width of the
  columns shown, instead of the cell count × 104px: four columns of eight stops kept no caps below
  832px.
- `formatKey('+')` gives `+` instead of an empty string. A lone `+` (or `shift++`) is read as the
  plus key by `formatKey`, `matchesKey` and `normalizeKey` alike.
- `Tabs` without an `idPrefix` generates one per instance, so two tab sets on one page no longer
  share element ids. It was always `tabs`.
- `Button` no longer calls its `onclick` when a disabled link is clicked.

## [0.13.0] — 2026-10-16

### Added

- `TableColumn.tip`: what a column means, as a HelpTip beside its header (named "About <label>", outside the sort button).

### Fixed

- `Table` column `width` works with a percentage inside `calc()`, `min()`, `max()` or `clamp()` (`clamp(120px, 30%, 240px)`). Fixed table layout ignored such widths and gave the column an even share; the table now resolves them against its own width.

## [0.12.0] — 2026-10-16

### Added

- **`CopyButton`**: copies a string and confirms with "Copied", announced by a polite live region.
  Falls back to a selected hidden field without the Clipboard API, and says "Copy failed" if
  nothing can copy. `inline` is a 24px icon form to sit beside a mono value (44px hit area on
  touch).
- **`CodeBlock`**: a mono block that scrolls sideways, with an inline `CopyButton` in its own column
  and an optional caption.
- **`Notice`**: an in-page notice in four tones (info, success, warning, danger) with an icon, an
  optional title, a body, one action and optional remembered dismissal. Its dismissal logic is
  shared with `Banner` (`dismissal.ts`); a danger notice is never dismissible.
- Small charts, deliberately limited — categorical colors only, a tooltip, and a visually hidden
  data table behind each, with no axes library and no zoom:
  - **`CellBar`**: a value with a bar inside a `Table` cell.
  - **`BarSeries`**: a stacked bar series over time, explored by hover or ← / →.
  - **`Ring`**: parts of one whole with the total in the middle.
  - `chartColor` and `CHART_TONES` give the six series colors (`ds-cat-1` … `ds-cat-5`,
    `ds-accent-2`).
- **`Pager`**: Newer / "1–50 of N" / Older for lists people link to, driven by the URL (`?page=`),
  with disabled ends that stay in place. `pageFromUrl` and `pageHref` give the same URLs to a load
  function. `LoadMore` stays the default for lists inside an app.
- **`Slider`**: a value from a range, on the native range input, with an optional value readout and
  labeled ticks.
- **`FactList layout="inline"`**: a row of facts under a title, label over value, wrapping.
- **`StatusBadge tone="info"`**: the accent's tint, for a state that is neither good nor bad.

### Changed

- The contrast check holds the categorical palette to 3:1 on the page ground (`ds-bg-1`) too, where
  charts sit outside a panel.
- `Banner` reads and writes its remembered dismissal through the shared `dismissal.ts`; its storage
  keys are unchanged.

### Fixed

- `TopNav` keeps the navigation list's order: a group's menu stands where its first item does,
  mixed with the loose links, in the bar and in the phone sheet. It drew every loose link first.
- `CellBar`'s tooltip takes its "of" from `strings` (`valueOfMax`).

## [0.11.0] — 2026-10-16

### Added

- **`AppShell nav="top"`**: the navigation list drawn as a `TopNav` bar across the top, for a
  product with a few top-level sections. Loose items are links; each group is a disclosure menu of
  real links; phones get a menu button and a `Sheet` with every destination and the account block.
  `navActions` fills the bar's right end, and the account block sits there in its compact form.
  The bar reads the chrome bar roles, so a brand can color it.
- **`AppShell footer`**: a footer under every page (a version, a few links), hidden on a full-bleed
  page.
- **`FullBleed`**: a page that takes the whole column at every width — a map, a canvas — with no
  padding, no footer and the shell locked to the viewport.
- The **overview** page type: `Intro` (a title, a sentence or two, up to two actions), `Steps`
  (numbered steps to get started) and `LinkCard` (a destination tile).
- The **document** page type: the `ds-prose` class for help, how-tos and method notes.

### Changed

- The content rules now belong to page types and elements, not to products: no explanatory
  sentences under controls or in work views, but overview and document pages are prose; no intro
  block on a work or list page, while an overview page opens with an `Intro`; and **dashed means
  not confirmed** — suggested, possible, estimated — rather than "suggested" alone. `docs/layout.md`
  lists six page types; `docs/shell.md` explains choosing a rail or a top bar.
- The phone tab bar's space at the page foot (`--ds-chrome-bottom`) applies only to a rail shell.

## [0.10.0] — 2026-10-16

### Added

- **Brands.** A brand is a product's colors and fonts in every mode. Sixteen prebuilt brands ship as
  `darksite/brands/<name>.css`, chosen with `data-brand` on `<html>`: `violet` (the default),
  `blue`, `teal`, `green`, `amber`, `rose`, `graphite`, `harbor` (a colored rail), and adaptations
  of the `nord`, `dracula`, `solarized`, `gruvbox`, `catppuccin`, `tokyo-night`, `rose-pine` and
  `one-dark` color schemes (credited in `NOTICE.md`). `darksite/brands/index.json` lists them with
  swatches.
- **`darksite-theme`**, a command the package installs: a short brand file (accent, second accent,
  gray tint, page and text colors, chrome color, success/warning/danger hues, fonts, exact roles) to
  brand CSS for every mode. It works in OKLCH, checks every documented contrast pair in every mode,
  nudges and reports colors that fall short, and fails a brand that cannot pass.
  [`docs/brands.md`](docs/brands.md) is the reference.
- **Reading modes:** `paper` (a warm, softer light page) and `night` (a warm, softer dark page),
  beside dark, light and high contrast. Like every mode they can be set on part of the page.
- **`ModePicker`** and the **`mode`** store: the viewer's choice of System, Dark, Light, Paper,
  Night or High contrast, applied to `<html>`, remembered in the browser, and handed to the app
  with `mode.subscribe` to keep per account. `MODE_SCRIPT` applies the saved mode before first
  paint.
- **Chrome roles:** `ds-rail-*` and `ds-bar-*` (grounds, text, edges, accent) for `NavRail`, and for
  `TopBar` and `TabBar`. By default they are the page's own roles; a brand can give the navigation
  its own color, and everything inside it follows.
- `ds-accent-2`, `ds-accent-2-text` and `ds-accent-2-tint`: a second color for highlights and
  charts.
- `--font-reading` (a serif stack) and the `ds-reading` class for long-form text.
- The brand generator's modules (`darksite/brand/*.mjs`) ship with type declarations.

### Changed

- The contrast checker reads its pairs from `brand/contrast.mjs`, shared with the generator, follows
  a mode's `extends`, and declares the documented shortfalls once per pair for every mode but high
  contrast.
- The gallery picks a mode with `ModePicker` and a brand from the prebuilt set, and has a "Brands
  and modes" page. It no longer pins `data-theme="dark"`, so it follows the viewer's system.

## [0.9.0] — 2026-10-15

### Added

- `StatRow max={5}`: a row of five (four counts and their total) — 2 across below 560px, 3 below
  960px, then 5, so the fifth never sits alone on a second line. The default stays 2 to 4.
- `FilterSection.unsetLabel`: a single-choice section's own label for its unset choice, for a
  section where no filter means a default rather than any value ("Default"). "Any" stays the
  default.
- `Pane tipLabel`: the accessible name of the header tip's button (HelpTip `label`).
- `Stat` shows the `Missing` mark for a `null`, `undefined` or `''` value (and drops its unit);
  `missing` changes the mark. Zero is still a value.
- `FileInput` and `Input` take `describedBy`, completing the Field contract
  (`{ id, describedBy, invalid }`) that `Select`, `Textarea` and `Combobox` already took.
- `FactList`: an item's own `cell` snippet receives `{ item, value }`, as the list-wide `cell`
  does, so one snippet can format several items. Snippets that take no arguments still work.
- `FactList` inset: `--ds-facts-inset` and `--ds-facts-inset-block`. An unpadded `Pane` sets them
  (14px and 8px) so a FactList sits at the pane's inset with no wrapper; a `padded` Pane sets them
  back to 0. Outside a pane both are 0, as before.
- The package ships `CHANGELOG.md`, `docs/` and the component cards, so they can be read in
  `node_modules`.

### Changed

- `PageHeader` on a header narrower than 560px: when the title (with its count) does not fit
  beside the actions, the actions wrap to a second line, right-aligned, instead of cutting the
  title short. The count still gives way first, and a header that fits is unchanged.
- `Table` measures its own width once it mounts (a `ResizeObserver`), whether or not `hideBelow`
  is given; until then the container queries hide columns as before. The default thresholds are
  now exactly "below 480px" and "below 720px", as documented (a 720px table shows its priority 3
  columns).

### Fixed

- `Table`: a group header row or the empty state spanned the columns that priority had hidden,
  which added empty tracks that took the leftover width — rows stopped short of the table's edge
  and the visible columns, badges and all, were squeezed. Those rows now span only the visible
  columns.
- `Table`: `bind:sort` and `bind:selected` accept `undefined`, so binding to a map entry that does
  not exist yet (`bind:sort={sorts[view]}`) no longer throws Svelte's `props_invalid_value`.
  `undefined` reads as unsorted and as no selection.

## [0.8.0] — 2026-10-15

### Added

- `formatDate` (and `DateOptions`, `isCalendarDate`): a date with no time. A calendar date
  (`'2026-10-01'`) shows as exactly that day in every time zone; a timestamp shows its day in the
  viewer's zone. The year follows the date rule — shown only when it isn't this year, or always
  with `year: 'always'`.
- `Missing`: the missing-value mark (an em dash in `ds-text-3`, announced "No value") as its own
  primitive. `Table` now renders it.
- `FactList` (and `FactItem`): label–value pairs on a native description list for detail panes,
  two columns from 560px, one below and stacked under 320px by its own width, with `mono`, `tip`,
  `wide`, per-item `cell` snippets and the `Missing` mark for empty values.
- `FileInput`: a secondary Button over a visually hidden native file input that stays the real
  control (keyboard, screen readers, forms), with the chosen name in mono, a "3 files" count with
  the list in a tooltip, Clear, and `accept`, `multiple`, `disabled`, `invalid`, `required`,
  `name`, `size`, bindable `files` and `onfiles`. Works inside `Field`.
- `Field` hands its control `labelId` as well; `SegmentedControl`, `Rating`, `ScalePicker` and
  `SeverityPicker` take `id`, `aria-labelledby` and `aria-describedby`, so a Field's label and
  help name and describe the group. `SegmentedControl`'s `label` is optional when
  `aria-labelledby` is given.
- `Dialog`: `initialFocus="field"` focuses the first field in the body. The panel is now a
  `novalidate` `<form>` whose submit is the confirm button, so Enter in a single-line field
  confirms (never while `confirmDisabled`). The Dialog card documents a confirmation that asks for
  a note with one or two `Field`s in its children.
- Button card: submitting a form from a Sheet or Dialog footer with `form`, and linking to a
  download or a server endpoint with the router's full-load escape hatch (`data-sveltekit-reload`).
- `Table` row groups: `groupBy`, `groupLabel` and a `group` header snippet put rows under sticky
  `rowgroup` header rows with a count, inside one table (one `<tbody>` per group). Rows show group
  by group and the arrow keys follow that order. `TableGroup` type.
- `Table` row marks: `rowTone` (`accent`, `success`, `warning`, `danger`) and `rowSeverity` draw a
  3px leading stripe on a row. `TableRowTone` type.
- `Table hideBelow` moves the column-priority thresholds per table (`{ 2: 640, 3: 960 }`); the
  table then measures its own width. `hiddenPriorities` and `TablePriorityWidths` are exported.
- `Pane collapsible`, with a bindable `open` and `collapseBelow` (start collapsed when the pane
  mounts narrower than that): the title becomes a disclosure button with `aria-expanded`.
- `StatusBadge until`: "· in 3 days", "· due today", "· 2 days overdue" against a due date, with
  the tone following the date (danger once overdue, warning on the day) unless one is given.
  `daysUntil` and `formatDue` are exported.
- `PageHeader mono` for a title that is an identifier.
- The contrast checker covers the row marks on a pane's ground (`ds-accent` and the severity marks
  on `ds-bg-2`); Critical on `ds-bg-2` joins the documented dark-theme Critical shortfall.
- `WorkView`: the work-view frame — `header` (a PageHeader), `rail` (a FilterRail) beside the
  results, `top` (ActiveFilters), the results as the one scroller (a Table placed in it becomes
  the scroller, so its header sticks) and `footer` (an ActionBar). Below 768px the document
  scrolls, the rail is the FilterRail's Filters button and the footer sticks above the tab bar.
- `AppShell` hands the content column to a mounted `WorkView`: zero padding at every width, and
  from 768px the shell locks to the viewport so the WorkView fills what the Banner and TopBar
  leave — no height arithmetic or negative margins in pages.
- `FilterRail` section types: `type: 'text'` (one free-text value, applied on Enter or blur) and
  `type: 'search'` (a Combobox over the options, with chosen values as removable chips, and
  `onsearch` / `loading` for server search). Sections also take `placeholder`, `labelFor` and
  `strict`.
- `filterLabel(section, value)` and `unlistedValues(section, value)`.
- `AppShell` `headerActions` snippet: shell-wide controls (usually a global search) rendered by
  every level-1 `PageHeader` on its own line, right-aligned, ahead of the page's `actions`. Pages
  need no changes; a page without a `PageHeader` shows none. `headerActionsKey` (default `/`)
  focuses its first field. On phones it collapses to an icon button (`headerActionsIcon`,
  `headerActionsLabel`, default a search icon and "Search") that opens a full-width row under the
  header (the key opens it too); Esc from inside the row, or a navigation, closes it.
- `PageHeader` `shellActions` (default true): `false` leaves the shell's header actions out of one
  page.
- `focusShortcut(key = '/')` attachment: a key that focuses the first field inside an element,
  standing aside while the user types or when the press was already handled. `TopBar` now uses it,
  with no change in behavior.
- `tooltip(text)` attachment: an accessible tooltip for any focusable element — hover, keyboard
  focus and long press; it describes the element unless it is already its name; Esc hides it.
  `Button` uses it for an icon button's label and for any `title`, instead of the browser's
  native title.
- `LoadMore`: the foot of a long list — "Showing 50 of 295" and a Load more button; a keyboard
  press moves focus to the first new row through `focusRow(index)`.
- `Textarea` and `Select`, taking the same `Field` contract as `Input`; `Select` is a native
  select with a chevron, a "Choose…" prompt and option groups.
- `setStrings` and `strings`: every word darksite shows or speaks on its own — labels,
  announcements and the relative time words — in one table a product can translate.
- `Banner dismissed` (bindable), so a dismissal the server knows (a cookie) never flashes.
- `Dialog role`: `alertdialog` for a danger question, `dialog` for a default-tone confirmation or
  one that asks for a note; it now follows `tone` by default.
- Tokens `ds-media-scrim` and `ds-on-media`, for text and icons laid over an image.
- `badgeSpoken`, `toDate`, `formatDueExact`, `DEFAULT_PRIORITY_WIDTHS` and `ParamsInput` are
  exported, and `darksite/package.json` is importable.
- `plus` and `minus` as key names (`keycap="plus"` shows `+`).
- Prose links (`a` without a component's own styling) in `ds-accent-text`, underlined.
- Tests in a real browser (Chromium) for the dialogs, menus, popovers, the combobox list, tooltips,
  column priorities and the justified grid, and a server-render test of every component. Run
  `npx playwright install chromium` once before `stratt test`.

### Changed

- `Button` is typed with every native `<button>` and `<a>` attribute (`form`, `name`, `value`,
  `download`, `target`, `rel`, `data-*`), all passed through. They already reached the element at
  run time; the types now accept them.
- A button inside a `Dialog`'s children must be `type="button"` (`Button`'s default); a native
  `<button>` without a type now confirms the dialog.
- `filtersFromParams` keeps URL values a section's options do not list instead of dropping them
  (a linked view keeps its filters while options are partial or loading); `strict: true` on a
  section restores dropping. It also trims values, drops empty ones, and keeps one value for a
  `text` section. `FilterRail` shows such values as checked rows and `ActiveFilters` as chips,
  labeled by `labelFor(value)` or the value itself; free text is quoted in its chip.
- `FilterSection.options` is optional (a `text` section has none); code that reads
  `section.options` directly needs `?? []`.
- `HelpTip` is a button described by its note: it shows on hover, on focus by keyboard or tap,
  toggles on click or tap, and hides on Esc; its hit area is 24px (44 on touch) and its note stays
  inside the viewport. It takes a `label` (default "More information").
- `Toaster` announces through two live regions that exist before any toast and travel with the
  queue into an open modal, so every toast is spoken, with its action and key.
- Touch targets: NavRail and SideNav rows, underline `Tabs`, `Toaster` buttons and the `Combobox`
  chevron are 44px under a coarse pointer.
- Focus rings: `Tabs` inset (-2px), `SegmentedControl` at 0 and `Card` at 3px, so a scrolling strip
  does not clip them.
- `Carousel`: Tab walks every control in the current tile; a control added later joins the order.
- Muted text steps up to `ds-text-2` on the brighter grounds (hover, active and token states in
  `Combobox`, `Chip`, `NavRail`, `SegmentedControl` and `ListRow`); `ds-text-3` stops at
  `ds-bg-3`, as documented.
- `Card` overlays use the new media scrim: white text over an image holds 4.5:1 in every theme
  (it was 3.3:1 in light).
- `Grid label` names a group (it was a list without list items); `ActionBar` is a group, not a
  toolbar.
- Badges are read once: the visible count is hidden from assistive technology and a dot reads
  "new".
- The rail no longer animates its width as the page loads; only a toggle animates.
- `humanize` keeps acronyms (`HTTPError` → "HTTP error") and lowercases shouted codes.
- `npm run lint` (so `stratt all`) also builds the package and runs publint.

### Fixed

- A bare calendar date (`'2026-10-01'`) is no longer read as UTC midnight, which showed the day
  before west of UTC: `formatRelative` counts whole days for it ("today", "2 days ago"),
  `formatExact` gives its full date with no time or zone, and `formatAge` (so `StatusBadge since`)
  ages it from local midnight.
- `formatRelative` decides "this year" in the `timeZone` it was given, not the runtime's.
- `formatMoney` with only `maximumFractionDigits` (such as `0` for whole units) or only
  `minimumFractionDigits` fits the other bound to it instead of throwing a `RangeError` against
  the currency's default; a contradictory pair is clamped.
- `Stepper`: an arrow or page key after typing a value steps from the typed value.
- `Table`: after the rows shrink, one row stays in the tab order.
- Page hotkeys work while a checkbox, radio or button has focus; only text entry counts as typing.
- `Dialog` and `Sheet` close on the scrim only for a press that starts and ends there, not a text
  selection dragged out of the panel.
- `Sheet` returns focus to its trigger when it closes.
- `FilterRail` Clear all empties text typed into a filter but not yet applied.
- `Timeline` ids are unique per instance, and a calendar date's `datetime` is the bare date.
- `Menu` stacks above sticky headers where the popover top layer is unavailable.
- The release job checks that the tag matches `package.json` before attaching the tarball, and
  runs publint.

## [0.7.0] — 2026-10-14

### Added

- `data-ds-theme` selects a theme like `data-theme`, and wins when both are set, for apps whose
  `data-theme` belongs to another library. With no theme chosen, `prefers-color-scheme: light`
  selects the light theme; dark stays the default. Every theme sets `color-scheme` (high contrast
  is dark).
- z-index tokens for the stacking order: `--ds-z-raised` (1), `--ds-z-sticky` (20),
  `--ds-z-topbar` (21), `--ds-z-tooltip` (50), `--ds-z-popover` (60), `--ds-z-toast` (70),
  `--ds-z-skip` (90).
- Each `v*` release attaches the packed, built tarball (`darksite-X.Y.Z.tgz`) to its GitHub
  release, so products can install without git or a build step.
- README: "Using darksite with Tailwind or another CSS framework", with the `@layer` order
  statement and a Tailwind 4 `@theme inline` mapping to the `ds-*` roles.
- `topmost` attachment: keeps an element visible and usable above an open modal by moving it into
  the topmost open modal `<dialog>` and back when it closes. `Toaster` uses it by default
  (`topmost={false}` opts out), so toasts are no longer inert behind a `Dialog`, `Sheet` or
  `Lightbox`.
- `modals`, a reactive read-only view of the open modals (`open`, `count`, `top`, `dirty`), and
  `trackModal(dialog, { dirty })` for a custom modal dialog.
- `dirty` and `onbeforeclose` on `Dialog` and `Sheet`; `onbeforeclose` returns `false` to keep the
  modal open on Esc, the scrim or Close/Cancel.
- `<Toaster hotkeys={false}>` turns off the toast key bindings and keeps the key caps;
  `duration: null` makes a toast sticky until it is dismissed or its action runs.
- `media.phone` and `media.coarse` (plus `MediaFlag`, `PHONE_QUERY`, `COARSE_QUERY`): reactive,
  SSR-safe media checks.
- `defineScale` and the `Scale` type: an ordinal scale of up to nine stops (each a name plus mark,
  ground and ink colors), an optional unranked "unknown" stop and `null` as unset, with `label`,
  `rank`, `vars`, `key`/`fromKey`, `options(max)`, `highest` and `compare`.
- `ScaleBadge` and `ScalePicker` for app-defined scales; the picker folds by its own width into
  one row, two balanced rows, or three rows for seven or more cells. `checkScaleContrast` and
  `contrastRatio` let apps check their own scale colors in each theme. `severityScale` is the
  built-in instance.
- Hotkey binding tables (`hotkeys.ts`): declarative `{ keys, action, label, group, when }`
  bindings, `buildHotkeyMap` with conflict detection, `resolveHotkey`, `groupBindings`,
  `installHotkeys` and a `hotkeys` attachment; `normalizeKey` in `keycap.ts`.
- `KeyLegend`: a view's hotkeys grouped with key caps, drawn from the same binding table.
- `ListRow`: a dense one- or two-line row with leading, title, meta and trailing, as a link, a
  button or static (40 / 32 dense / 44 touch).
- `Rating`: a star rating as a radio group, with a read-only display and 44px stars on touch.
- `Stepper`: − value + in the control look, a spinbutton with arrow and page steps.
- `ErrorPage` and `errorCopy`: the focused page for a failed route, with neutral copy by status.
- `Carousel`: a titled horizontal row of tiles on a scroll-snap track, one tab stop with
  ← / → / Home / End, mouse-only previous and next buttons, tile width from Grid density, optional
  "See all", count, loading skeleton and empty state.
- `Lightbox`: a full-screen image viewer on the native modal `<dialog>` with bindable `open` and
  `index`, keyboard and swipe navigation, an announced counter, zoom and pan, neighbor preloading,
  `caption` and `actions` snippets, and safe-area insets.
- `NavRail`: `search`, `status` and `badge` slots, and `pinned` to hide the toggle
  (`expanded={false} pinned` keeps the rail collapsed); `AppShell` passes them as `railSearch`,
  `railStatus`, `railBadge` and `railPinned`.
- `Banner`: `remember={false}` dismisses for this page view only; the update-available notice
  pattern is documented in `docs/shell.md`.
- `SkeletonLoader`: a `grid` variant that honors `density`, `min` and `--ds-grid-min`.
- `formatCountdown`, `formatConfidence` and `initials` (now shared by `Avatar`, `SourceBadge` and
  `Toaster`).

### Changed

- `base.css` rules live in `@layer ds.base`, so an app's unlayered styles win over them. The focus
  ring, the reduced-motion duration overrides and the keyframes stay unlayered.
- Theme selection order: explicit attribute, then `prefers-contrast: more`, then
  `prefers-color-scheme: light`, then dark. An explicit dark choice still becomes high contrast
  under `prefers-contrast: more`.
- Every component z-index uses the new tokens. `HelpTip` rises from 30 to `--ds-z-tooltip` (50).
- The svelte peer dependency is now `^5.29.0` (attachments).
- README and AGENTS.md recommend installing the release tarball, with the git tag as fallback.
- `Dialog` and `Sheet` draw their surface and animation on the inner panel instead of the
  `<dialog>` element, so fixed elements moved into them keep viewport positioning.
- `SeverityBadge` and `SeverityPicker` are thin wrappers over `severityScale` with an unchanged API;
  under a `max` ceiling the picker folds by the number of stops shown. Their root classes are now
  `ds-scale` and `ds-scalepicker`.
- `matchesKey`: a bare letter no longer matches with shift held, so `g` and `shift+g` are distinct
  keys.
- `scripts/check-contrast.mjs` reads the severity stops from `src/lib/severity.ts`, so a new stop
  cannot go unchecked.

### Fixed

- `prefers-contrast: more` now applies when a non-darksite `data-theme` value is present.
- A nested light or high-contrast subtree no longer inherits roles it leaves out from the
  surrounding theme.
- `Dialog`'s `onconfirm` type accepts handlers that return a value.
- A non-cancelable Esc closes a `Dialog` or `Sheet` and its `open` state follows.
- `docs/shell.md`: the stacking table matches the shipped layers, and the `NavItem` example matches
  the real type.
- The install docs no longer pin `v0.1.0`.

## [0.6.0] — 2026-10-14

### Added

- Every remaining card is now a component: `Field`, `Input`, `Combobox`, `SegmentedControl`,
  `Tabs`, `SeverityPicker`, `Dialog`, `Popover`, `Card`, `EntityCard`, `Avatar`, `Grid` and
  `JustifiedGrid`.
- `justifyRows`, the justified-rows layout behind `JustifiedGrid`, as a pure function.
- `formatDuration` for lengths of time as a clock (`1:02:05`).
- `--ds-grid-min`: set it on the root to apply the viewer's grid density everywhere.

### Removed

- The last static `preview.html` files and `components/index.html`. The cards and the gallery
  describe every component.

## [0.5.0] — 2026-10-14

### Added

- The shell as components: `AppShell`, `NavRail`, `TabBar` (with its More sheet), `SideNav`,
  `TopBar`, `PageHeader`, `ActionBar` and `SheetItem`, all reading one navigation list
  (`NavItem`, `NavGroup`, `groupItems`, `badgeText`).
- `Toaster` and the `toasts` store: at most two, paused on hover or focus, announced as status or
  alert, with an action whose key cap works as a hotkey.
- `matchesKey` and `isTypingTarget` for hotkeys; `TopBar` focuses its search on `/`.
- A high-contrast theme (`data-theme="contrast"`, and automatically under
  `prefers-contrast: more`): text at 7:1, edges and marks at 3:1.
- `ds-danger-fill`, the ground of a solid danger button, split from the `ds-danger` mark.
- `formatNumber`, `formatCompact` and `formatMoney` (major units, never cents), and `humanize` and
  `createLabels` for showing stored codes as words, with the content rules for both.
- `scripts/check-contrast.mjs`: every documented color pair is checked in every theme as part of
  lint.

### Changed

- Light theme: the success, warning and danger marks and the Low and Medium severity marks move to
  darker stops, so they meet 3:1 on every ground.
- Light theme: `ds-accent-strong` is darker, so a primary button's label stays above 4.5:1 on
  hover.
- `PageHeader` leaves the column's gap below itself.
- The gallery runs inside `AppShell`, with dark, light and high-contrast themes.

### Removed

- The static `preview.html` of every component that is now built; its card and the gallery cover
  it.

## [0.4.0] — 2026-10-14

### Added

- `Stat` and `StatRow`, `StatusBadge`, `Pane`, `Timeline`, `Meter`, `FilterRail` and
  `ActiveFilters`, and `Banner`.
- `Chip`, `Sheet` (on the native modal dialog), `SeverityBadge`, `SourceBadge`, `NewBadge` and
  `HelpTip` as components.
- The categorical palette `ds-cat-1`…`ds-cat-5`, and the `ds-accent-mixed` role.
- Helpers: `filtersToParams` / `filtersFromParams` for filter state in the URL, `formatRelative` /
  `formatExact` / `formatAge` for dates and times, and the severity order and names.
- Content rules for dates and times, and for missing values.

### Changed

- `Table` takes its ground and inset from its container (`--ds-table-bg`, `--ds-table-inset`), so
  it sits flush in a `Pane`.
- `HelpTip` shows its note on keyboard focus, not only on hover.

## [0.3.0] — 2026-10-14

### Added

- `Menu`: menu semantics, full keyboard support with typeahead, groups and separators, danger and
  disabled-with-reason items, a note-required marker, the top layer for clipping-proof placement,
  and a bottom-sheet presentation on phones. New dependency: `@floating-ui/dom`.

## [0.2.0] — 2026-10-14

### Added

- `Table`: sortable headers with `aria-sort`, checkbox selection with shift-click ranges, whole-row
  links, arrow-key row focus, columns that drop by priority on the table's own width, skeleton and
  empty states, and the missing-value mark.
- `Checkbox` (with a mixed state), `Radio` and `Switch`, on native inputs.
- `EmptyState` and `SkeletonLoader`.
- Content rule: a missing value is an em dash, announced as "No value".

## [0.1.0] — 2026-10-14

### Added

- The `darksite` package: Svelte 5 components, plus `darksite/tokens.css`, `darksite/base.css` and
  `darksite/tokens.json`. Products install a pinned tag from GitHub.
- `Button`, with `KeyCap` and `Spinner`.
- `base.css`: the global rules the components rely on — box sizing, the focus ring, reduced motion,
  the 16px touch font size, the `.ds-control` look and the shared keyframes.
- Roles `ds-accent-key`, `ds-accent-key-edge` and `ds-danger-strong`.
- A live gallery: `npm run dev`.
- stratt manages the lifecycle: `stratt all` to verify, `stratt release` to version and tag.

### Fixed

- A key cap on a primary button was 2.3:1 in light theme; it is now 9.4:1.
- Text selection in light theme was dark text on a dark ground.
