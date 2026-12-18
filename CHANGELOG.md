# Changelog

## 0.2.0

### Changed

- Upgraded to Angular 22.3 and TypeScript 6.0. The Angular peer range is now `>=22.0.0 <23.0.0`; stay on 0.1.2 for Angular 21.
- Library components already use OnPush change detection, so Angular 22's new OnPush default does not change their behavior.

### Fixed

- Clean checkouts build again: the component inventory no longer requires the git-ignored `docs/` folder.
- Registry and audit scripts read the inline `export declare class` output of Angular 22 packages, and API signatures no longer bleed into the next declaration.

## 0.1.2

### Changed

- Updated the package release version to 0.1.2.

## 0.1.1

### Removed

- Removed the `jrng-ui/page-header` entrypoint and `JPageHeaderComponent`. Applications should
  compose page titles and actions from their own layout or use `j-section-header` for section-level
  headings.
- Removed the `jrng-ui/responsive-sidebar`, `jrng-ui/topbar`, and `jrng-ui/avatar-group`
  entrypoints. Use the expanded `j-sidebar-nav`, application-owned header composition, and
  individual `j-avatar` components instead.
- Removed the `jrng-ui/status-chip` entrypoint and component. Use `j-tag` or `j-chip` for
  compact status labels.

### Added

- Replaced the Barcode component's external QR runtime dependency with an independently
  developed JRNG QR Model 2 encoder supporting UTF-8 byte data,
  versions 1–40, all four error-correction levels, Reed–Solomon coding, automatic
  mask selection, quiet zones, and the existing SVG output API.
- Replaced the Editor image URL prompt with an accessible file-upload workflow,
  configurable image type and size validation, safe raster data URLs, upload-adapter
  support, typed error reporting, drag/drop and paste insertion, plus selected-image
  resize, alignment, alternative-text, and removal tools. Added font, colour, line-height,
  script, indent, link, video, table-editing, help, air-mode, toolbar-position, sizing,
  spellcheck, and keyboard configuration while preserving the shared editor sanitizer.
- Added shared `j-table` row, menu, and above-table toolbar filter displays with
  typed metadata events, custom matchers/templates, controlled and lazy state,
  persistence, accessible menu focus handling, and responsive filter controls.
- Added experimental `jrng-ui/popout` with Portal-based standard and Document
  Picture-in-Picture windows, bidirectional communication, live theme/style
  synchronization, focus restoration, cleanup, and popup-blocked fallbacks.
- Added `jrng-ui/signature` with Angular Forms, pointer and pressure drawing,
  undo/redo, responsive high-DPI rendering, validation, import, and PNG, SVG,
  Blob, and Base64 exports.
- Added `jrng-ui/speech-to-text` with an injectable SSR-safe recognition
  service, caret-aware input directive, explicit-action button, interim/final
  transcripts, and typed browser error states.
- Added `jrng-ui/speed-dial` with linear, circular, fixed, async, keyboard, RTL,
  mask, and custom-trigger support.
- Added determinate progress, outcome states, accessible percentage reporting,
  and cancellation to `j-button`.
- Added opt-in controlled dragging, resizing, collision handling, compact
  placement, responsive layouts, persistence, keyboard controls, and reset to
  `j-grid-layout`.

- Added beta `jrng-ui/inplace`, `jrng-ui/anchor`, `jrng-ui/affix`, and `jrng-ui/watermark` entrypoints with editable content, scroll spy, layout-preserving affix, print support, accessibility, and SSR-safe observer cleanup.

- Added beta `jrng-ui/split-button`, `jrng-ui/tree-select`, `jrng-ui/cascader`, and `jrng-ui/mention` entrypoints with Forms, keyboard, async, responsive, accessibility, and SSR-safe behavior.
- Added backwards-compatible multi-column, sortable, custom-cell, virtualized, and responsive stacked option rendering to `j-select`.

- Added beta `jrng-ui/pull-to-refresh` and `jrng-ui/swipe-actions` entrypoints with shared gesture handling, async state management, accessibility fallbacks, live previews, and SSR-safe cleanup.

- Added the beta `jrng-ui/portal`, `jrng-ui/gesture`, `jrng-ui/truncate`, and
  `jrng-ui/drag-drop` foundations with SSR-safe lifecycle cleanup, accessible keyboard
  alternatives, direct tests, and live documentation.

## 0.1.0

### Added

- Added the unified `j-label` component, canonical `j-empty` entry point, internal `j-image` viewer, and native `j-tour-guide` renderer/controller.
- Established the first supported public API baseline with 119 documented components and modular secondary entrypoints.
- Added fractional Rating steps, Select async pagination/infinite loading, MultiSelect severity chips, and Table row grouping/virtual scrolling/custom sorting.
- Added final shared size, severity, density, orientation, shape, width, action-display, and component-family variant types.
- Added generated public inventory, documentation, preview, API, direct-test, accessibility, responsive, theme, SSR, and package status records.
- Added architecture references for forms, tables, selects, overlays, editor extensions, themes, and documentation navigation.

### Changed

- Moved the Admin Starter out of the library workspace into the standalone JRNG templates collection, with independent Angular build, test, lint, and dependency configuration.
- Merged Date Range Picker into Date Picker range mode, Combobox into Select searchable/async modes, Float/Ifta Label into `j-label`, Image Preview into `j-image`, and Empty Page into `j-empty` page variants.
- Replaced the Driver.js adapter with a native, SSR-safe JRNG Tour Guide supporting placement, progress, async targets, lifecycle hooks, persistence, keyboard control, focus restoration and cleanup.
- Normalized public classes to `J...`, selectors to `j-...`, action events, property responsibilities, and narrow variant families.
- Consolidated duplicate component responsibilities and internal implementations across cards, loading, transfers, overlays, tables, selects, forms, images, and file interactions.
- Made responsive preview controls opt-in and synchronized component/example routing, history, scroll position, heading focus, navigation selection, and mobile navigation state.
- Updated Table scrolling, final saved state, filtering axes, management toolbar, bulk actions, Transfer List responsiveness, unified Label state detection, Password visibility, Chips severity, Gallery transitions, Grid gaps, Avatar preview, and File Preview actions.
- Standardized Table toolbar, filter, row expansion, row locking, and action-menu controls on JRNG Button and Tooltip primitives.
- Standardized Dialog, Dynamic Dialog, Drawer, Bottom Sheet, Confirm Dialog, and image-viewer headings on one internal overlay-header action pattern with JRNG Button and Tooltip close actions.

### Fixed

- Invalid Table state restores defaults and emits a typed non-fatal error without crashing rendering.
- Table select-all now computes checked and indeterminate state from eligible rows in the current filtered, paged, lazy, or virtual window.
- Table row actions now use a visible overflow trigger, escape scroll clipping, preserve row selection, and initially hidden columns can be shown and reset; maximize mode now owns the viewport and restores cleanly.
- Time Picker now blocks every mutation path while disabled and uses a constrained viewport-aware panel with a JRNG clock icon.
- Overlay lifecycle, focus restoration, cleanup, responsive containment, and reduced-motion behavior were tightened across interactive components.
- Documentation preview sources use deterministic local data and JRNG action controls.
- Confirm Dialog and Confirm Popup actions now use JRNG Button; shared overlay titles preserve ARIA relationships, close focus, drag regions, and long-title truncation.

### Removed

- Removed the `j-auth-layout` component and `jrng-ui/auth-layout` entry point. Compose authentication screens with `j-container`, `j-grid-layout`, and `j-card`.
- Removed Activity Feed, Approval Flow, Audit Log, Navigation Progress, Dashboard Layout, Sidebar Layout, Stack, Status Page, Input Icon, Date Range Picker, Combobox, Float Label, Ifta Label, Image Preview and Empty Page entry points after migrating their supported behavior.
- Removed the Driver.js dependency, dynamic import and external stylesheet.
- Removed the duplicated library source tree and duplicate public components: Metric Card, Stat Card, Dropzone, Overlay Panel, Pick List, Column, Sort Icon, Table Empty State, and Table Skeleton.
- Removed the separate Data Grid component and entry point after moving its heading, search, toolbar-action, and bulk-action features into Table. Use Table's `responsiveMode="card"` for card layouts.
- Removed pre-stable aliases, deprecated declarations, old variant values, old Table state handling, and duplicated input/output names.

### Security

- Editor and HTML preview sanitization remove executable markup, inline event handlers, and dangerous URLs.
- Package validation excludes tests, coverage, internal instructions, private audit drafts, caches, archives, and development-only preview sources.

This is an intentional breaking reset of the pre-stable API. Removed declarations have no runtime wrappers or aliases.

## 0.0.9

### Documentation and requested components

- Added the accessible `j-text-expand` component with character and responsive line truncation, two-way expanded state, projected content, custom labels, and reduced-motion support.
- Expanded Button with help and contrast intent, pill presentation, badges, loading labels, and configurable ripple while retaining the safe native button default.
- Added optional Avatar image zoom with pointer and keyboard activation, reusable preview overlay behavior, image fallback, Escape close, and focus restoration.
- Expanded Loader with spinner, dots, pulse, ring, dual-ring, bars, wave, bounce, orbit, typing, inline, overlay, fullscreen, and determinate presentations.
- Deprecated Metric Card for new work; dashboard metrics are now documented as compositions of Card, Badge, Progress, and chart components.
- Expanded every component page with keyboard, responsive, template, limitation, related-component, and testing contracts.

### Table family

- Kept `j-table` and `j-tree-table` as separate public components with shared table contracts.
- Added strongly typed `JTableColumn<T>`, semantic column types, value getters, formatters, focused templates, and visual variants separated from density.
- Integrated no-data, no-results, error, skeleton, spinner, progress, and overlay states into `j-table`.
- Added Tree Table expansion, controlled expanded keys, lazy children, keyboard focus, tree-grid ARIA metadata, and propagated checkbox selection.
- Retained `j-column`, `j-table-empty-state`, and `j-table-skeleton` as deprecated compatibility APIs; no selector was removed.
- Added Table-family previews, copyable code, accessibility guidance, migration notes, and focused tests.

### Fixes

- Preserved and sanitized Editor values written before view initialization, including `ngModel`, Reactive Forms, resets, disabled updates, text mode, and HTML mode.
- Implemented locale-aware Input Number formatting/parsing, OTP placeholders and navigation, Select search/filter variants, File Upload custom-mode state, validation limits, and Table frozen rows.

### Accessibility

- Removed nested interactive controls from Select, Date Picker range mode, Time Picker, and Tabs; clear and close actions now have separate semantic buttons and focus targets.
- Added OTP position labels, localized upload controls, accessible validation announcements, visible focus, RTL navigation, and reduced-motion configuration behavior.

### SSR

- Removed direct runtime browser-constructor checks from keyboard shortcuts, clipboard, menu, context-menu, theme, editor, and overlay paths.
- Added a representative Angular server-prerender and hydration build covering forms, Editor, Select, Menu, storage fallbacks, and optional entrypoint declarations.

### Forms

- Separated component-disabled and Forms API disabled sources in the updated controls so enabling one source cannot override the other.
- Prevented `writeValue` model emissions and retained programmatic values while controls are disabled.

### Overlays

- Added the shared `JAppendTo` target contract for local, body, element, and selector targets with global configuration, safe fallback, repositioning, z-index management, listener cleanup, and DOM restoration.

### Testing

- Added lifecycle/security/command Editor tests, locale Input Number tests, upload-mode and validation tests, overlay/config/SSR tests, and frozen-row behavior coverage.
- Added adjacent specification files for every canonical component, directive, pipe, and service, plus a CI verifier that rejects future public artifacts without tests.
- Added enforced statement, branch, function, and line coverage thresholds and direct interaction suites for Button, Avatar zoom, Image Preview, Avatar Group, Loader, Text Expand, Table, and Tree Table.
- Kept the normal full library, docs, and starter commands as required gates without forced process termination or skipped suites.

### Documentation

- Replaced stale Editor placeholder guidance and documented number formatting, upload modes, overlay targets, global configuration, SSR verification, Node requirements, and the 0.0.9 migration.
- Added generated technical summaries and complete public input, output, and method coverage for every public component page, with focused file-backed previews for the primary additions.
- Added automated checks for demo file existence, non-empty code tabs, valid public selectors, and documentation/API registry consistency.
- Added mergeable Hindi and Gujarati locale examples.

### Tooling

- Added a real multi-job GitHub Actions workflow, Node 22.12 contributor default, aligned Angular SSR tooling, package-size reporting, and clean consumer verification.

### Package and release

- Kept an explicit runtime-file allowlist, source-map exclusion, export/declaration verification, file-count limit, and separate packed/unpacked budgets.
- Release verification now detects missing Git metadata cleanly and includes all tests, builds, package, consumer, and SSR gates without publishing.

### Deprecated

- `JTimePickerComponent.timeOnly` is deprecated because Time Picker is inherently time-only; the compatibility input remains available.
- `JrngConfig.unstyled` remains a root styling hook but is deprecated as a promise to remove accessibility-critical component styles.

### Migration notes

- Existing form models remain numeric for Input Number and string/HTML for Editor. See `docs/migration-0.0.9.md` for upload-mode and sanitization details.

### Breaking changes

- **Activity Feed**, **Approval Flow**, **Audit Log**, and **Navigation Progress** were removed without compatibility aliases. Compose the same application-specific experiences from Timeline or list content, Stepper, Table or Diff Viewer, and operation-scoped Progress Bar or Progress Spinner primitives as appropriate.
- **Date Range Picker** was removed. Import Date Picker from `jrng-ui/date-picker` and set `selectionMode="range"`.
- **Float Label** was removed. Import the unified `j-label` component from `jrng-ui/label` and use `variant="floating"`.
- **Input Icon** was removed. Compose inputs with Icon Field from `jrng-ui/icon-field`.
- **Searchable Select** and **JCombobox** were removed. Use Select from `jrng-ui/select` with `searchable`, `filter`, async data, or virtual scrolling as needed.
- **Dashboard Layout**, **Sidebar Layout**, and **Stack** were removed without replacement public components. Build layouts with normal CSS Grid or Flexbox and existing Card, Panel, Drawer, Sidebar, and other layout primitives.

## 0.0.8

### Added

- Added cross-platform package-content verification, release validation, clean, and dist-only pack commands.
- Added a generated machine-readable inventory of all public components.
- Added typed disclosure, pagination, versioned storage, clipboard, media-query, keyboard-shortcut, timing, observer, live-announcement, and reduced-motion utilities.
- Added a versioned 126-component package registry and registry schema.

### Changed

- Added an explicit npm package file allowlist and public publish metadata.
- Added RxJS to the published peer dependency contract.
- Included the license and changelog in the npm package while excluding generated source maps.
- Added package size budgets and public-entrypoint validation.
- Added strict consumer compilation across every generated public entry point.
- Added typed global and component theme overrides plus semantic state, elevated-surface, icon-size, and major component tokens.
- Added validated, versioned table state restoration with typed recovery errors.
- Expanded `j-data-grid` with typed row/column helpers and pass-through events for table state, column controls, editing, expansion, export, and state restore errors.
- Improved tour lifecycle safety, missing-target handling, reduced-motion behavior, focus restoration, and typed error events.

### Fixed

- Excluded the divergent legacy source copy from authoritative lint and unit-test discovery.
- Updated the documentation shell test to assert the current public brand element.
- Removed circular root-barrel imports from the compatibility `image` and `column-filter` entry points.
- Removed template `$any` casts from transfer-list filter events and prefixed its internal selection-state class.
- Replaced runtime-generated Driver.js import code with a normal lazy import boundary.

### Security

- Added allowlist sanitization for editor values and pasted HTML, including safe URL protocol enforcement and removal of executable markup, event handlers, and unsafe embeds.

### Accessibility

- Added focus containment, deterministic accessible IDs, initial focus, focus restoration, and reference-counted body scroll locking to confirm dialogs.
- Added behavior tests for confirm-dialog labelling, keyboard focus, dismissal policies, and focus restoration.
- Added shared live-announcement and reduced-motion utilities.

### Performance

- Kept Chart.js and Driver.js behind optional lazy-loaded feature boundaries.

### Documentation

- Added release validation, tarball inspection, clean-consumer installation, and manual publishing guidance.
- Added generated searchable documentation records for every public component and coverage validation.
- Documented every supported chart type, the future CLI architecture, and the 0.0.8 migration path.

### Deprecated

- No APIs were newly deprecated in 0.0.8.

### Breaking Changes

- Editor output now removes unsupported or unsafe HTML. See `docs/migration-0.0.8.md` for the supported trust boundary.

## 0.0.6

### Breaking Changes

- Removed the legacy `clicked` and `jrPress` outputs from `j-button`.
- Use `onClick` for button activation.

Before:

```html
<j-button label="Save" (clicked)="save()"></j-button>
<j-button label="Save" (jrPress)="save()"></j-button>
```

After:

```html
<j-button label="Save" (onClick)="save()"></j-button>
```

### Changed

- Fixed duplicate clear icons for `j-input type="search"` by hiding native browser search cancel controls and keeping the JRNG clear button behavior.
- Polished `jRipple` with enable/disable input support, disabled host detection, reduced-motion handling, and CSS variables.
- Cleaned up component CSS variables and theme fallbacks across button, input, table, dialog, toast, drawer, skeleton, and related surfaces.
- Improved docs layout, navigation sections, component previews, and API tables.
- Added syntax-highlighted docs code blocks with copy feedback and language labels.
- Improved preview boxes with a softer grid canvas, border, radius, shadow, and responsive spacing.
- Expanded documentation for business utilities including metric cards, stat cards, status chips, page headers, and empty states.
- Expanded data table documentation for filtering, column management, export, state, sorting, pagination, selection, and table helper controls.
- Added optional Tour Guide support with `JTourService`, `jTourStep`, JRNG tour types, theme variables, and Driver.js loaded only when tours are used.

### Notes

- Tour Guide requires optional peer dependency `driver.js` in applications that use tours. Install it with `npm install driver.js`.
- No third-party UI-framework dependency is included.
