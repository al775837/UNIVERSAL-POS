# UNIVERSAL POS — v1.0.5 DEV54 TEST


## DEV54 — Menu and Catering layout / buffet defaults
- Approved DEV53 baseline retained. Existing Food catalog is renamed MENU once, without changing historical orders or current ticket snapshots. If a MENU catalog already exists, the Food catalog is merged into the same menu label, preserving all product IDs and records. The name remains editable.
- Catering sections now use the same tile-grid structure as MENU with a dark-to-light blue palette. Tap a section to display its items; a single Taco or Plato Buffet product opens directly. Products retain explicitly saved item colors; new default product tiles use light blue. The old horizontal filter strip has been removed.
- Settings > Menu, items & modifiers > Manage menus > Catering sections: edit section button titles, colors and order. Product assignment, prices, modifiers and product colors remain in each item editor.
- For new buffet orders, all zero-price Included group options are automatically selected within configured limits. Existing price overrides or paid options are never auto-charged. Removal options are hidden by default; Show removal options reveals them. Selecting a linked NO option replaces the included entry; deselecting it restores the included entry without changing the base price. Existing orders and lines are unchanged.
- Settings > Menu, items & modifiers > item > Modifier groups: edit the four item behaviors (auto-select, allow removals, hide removal groups, show NO options in kitchen tickets). Edit each group to enable auto-selection or identify it as a removal group. Auto-select is available for multiple/repeat groups only; zero-price modifiers only. Existing min/max limits are observed. The buffet included minimum is now optional to allow removals. Separate non-included choices and unknown catering prices remain unchanged.
- Verification: JS syntax, actual Sales markup in a DOM stub, menu migration, rollback, buffet auto-selection, hidden removal toggle, linked removal/restore, price protection, prior receipt logic and simulated offline service worker pass. Physical devices and browser rendering/installed offline use are not verified. 

## DEV53 — Catering catalog
- Catering now contains six submenu filters: Taco or Plato Buffet, Burrito Packs, Taco Packs, Quesadilla Packs, Extras, Drinks. Original POS styles and compact scrolling are retained.
- 13 products seeded once, using the screenshot prices where visible. The six extras/drinks with no shown prices appear as Set price, cannot be sold until a price is explicitly saved, and remain editable in Settings. No tax rate changes.
- Visible buffet trays and bilingual meat choices are included. Removal choices and dining options are configurable defaults using the shown trays and existing POS ingredients; exact hidden option lists, second Included list and item discount amounts were not visible. Special Request uses the existing item comments; the existing check-level discount is unchanged. Do not assume unshown prices or discounts.
- Settings > Menu, items & modifiers: choose Catering or search; edit item name, price, section, availability, colors, modifier groups, options, comments and preparation. Section names can be customized per product. Pre-existing matching items retain their current prices, selections, group settings and options; missing referenced groups are appended as optional and visible protein/tray choices are added without overwriting existing prices. All pre-existing orders and catalog items are preserved. Deletions after the seed are not recreated on restart.
- A price-driving catering protein uses the documented base pack price for all shown protein choices until changed in Settings; screenshot did not show differing protein prices.
 
## DEV52 — receipt item description
- Based on the current published DEV51 application, preserving standard header defaults, optional settings, installation identity, data and layout.
- Receipts now use the same item label as the transaction: e.g. 1 × Chicken Burrito instead of Burrito plus a separate main Chicken line.
- The selected price-driving modifier is folded into the heading only; its modifier notes remain visible when modifier and comment display are enabled. Other toppings and extras retain their existing order, quantities, amounts and comments. The main protein is identified by its saved modifier group/key, not by its name, so an extra Chicken remains separate.
- Shared customer receipt renderer applies to open-check previews, paid and historical receipts, print/PDF and image exports. No data migration or recalculation; existing receipt totals, tax and payment details remain unchanged.
- See the installation and backup instructions below. This is a TEST build.

## DEV50 — portrait phone layout (TEST, 2026-12-26)
- Approved baseline: v1.0.4 DEV49 TEST; original recovery copy included in full package.
- One three-line navigation icon opens the original Sales, Orders, Inventory, Reports, Cash and Settings actions in a modal. Close by tapping outside, pressing Escape or choosing a destination. No action is duplicated.
- Product browsing uses exactly two vertically ordered rows and as many horizontal columns as needed. Swipe sideways; scrollbars are hidden. Each modifier page has two rows with 3 columns (4 on wider portrait phones); extra options continue on additional sideways swipe pages. Existing previous/next arrows, modifier tabs and automatic advance after protein selection remain in place.
- Transaction panel flexes into the space released by the compact catalog. Checkout, DONE and bottom kitchen actions retain their existing actions. Cart lines scroll independently. Comment form may scroll internally; it is not an item grid.
- Compact change applies to portrait phone viewports up to 700 CSS px. Desktop, larger tablet and landscape layout rules are retained.
- App-owned header has a centered empty divider, hamburger, merchant/app title and DEV50 version. Native camera cutout, system clock, battery and indicators are OS-owned: regular PWAs cannot insert text into the actual native status bar, force the hardware cutout's appearance, or guarantee the bottom OS navigation bar color. Theme-color metadata follows selected theme; actual system appearance depends on Android/iOS/browser/install mode. No fake clock or camera is inserted.
- No storage schema/key changes. Existing DEV49 data remains at the same origin/browser profile. Export a JSON backup first. For offline use install the DEV50 PWA on the same original origin only after approval; a different origin/standalone file has separate browser storage. Restore a saved backup manually if moving between origins.
- GitHub Pages update endpoint and PWA identity preserved. This TEST is being published to GitHub Pages for device review. Version check needs a network connection; payment-provider, external terminal and physical printer features still have existing external dependencies.
- Verification: JS syntax, preserved DEV49 business logic tests, DEV50 navigation/paging simulation and service-worker offline-cache simulation. The browser executable is unavailable and the remote browser cannot reach the local server; visual layout, device gestures, Samsung/Chrome/Safari, full device PWA offline reload and the entire interactive workflow are NOT independently verified. Must pass on-device testing before declaring this build stable.
- For installation, hosting, updates, backup and restore instructions on Android, iOS, macOS, Windows and Linux see the sections below. 

## DEV49 — active item and modifier groups
The current product has one pressed outline; other product buttons retain their catalog colors without selection styling. Clicking a modifier, group tab or item comment activates its matching tab and group heading. Mobile swiping and automatic advance after a main protein selection use the same group state. DONE and Items return to browsing without requiring an unfinished draft to be completed. Switching products or menus keeps committed lines and discards incomplete uncommitted drafts. Prior saved pending lines are not silently removed; required selections still apply before recording payment. A failed local save of a complete draft is not silently discarded.

## DEV48 — shared Quick Entry catalog
All items and menus created through + Item, Quick Item Settings or Settings use the same saved catalog. Quick Entry defaults to the active menu where possible; after creation, Settings opens Menu, items & modifiers with All menus and a cleared search. New menus appear in Manage menus. Edit item details, modifiers, pricing, colors, preparation and comments using the existing item editor. The item editor also offers Duplicate item (copies configuration into a new independent item, using its new name on the button) and Delete item (confirmation; historical transactions preserved). Existing saved items are not copied or migrated. Open items entered via Order options remain one-off ticket entries, not catalog products.

## DEV47 — item selection and quick deletion
Tap an item that requires a selection (for example protein or beverage). Its editor opens, but it is not written to the transaction or audit until all required selections are made. Switching items, browsing items, changing menu or leaving Sales discards an uncommitted selection without affecting completed lines. Quantity, optional modifiers and comments selected before the required option are retained if the draft completes. Items without required selections add immediately. Payment and kitchen send use only committed lines. Previously saved pending transactions are not silently removed; use the existing ticket remove control. Hold or right-click a main item (if quick settings are enabled), select Delete item, and confirm. The catalog item is archived and removed from future sales; existing orders are retained.

## DEV46 — modifier ordering
Modifier buttons fill vertically before the next column on desktop and mobile. Current tickets, receipt previews/prints and kitchen checks list selections by group and the configured option order, not tap order. Standard toppings: Rice, Black Beans, Pinto Beans, Peppers & Onions, Zucchini, Tomatoes, Corn, Sour Cream, Cheese, Lettuce, Mild, Hot, Super Hot, Broken Chips. Existing Peppers, SC and Extra Hot aliases are updated where no duplicate exists. Missing options on the standard Burrito, Tacos, Bowls and Quesadillas are added at $0; existing prices, rules, colors and custom options are preserved. Custom topping groups are sorted without adding missing options; other groups keep their existing configured sequence. Existing transaction snapshots are not rewritten. Existing legacy tickets display already-selected toppings in the standard order with their original stored names.

## DEV45 — mobile sales workspace
Mobile portrait Sales now has a distinct check panel with No sale, receipt preview, Pay, scrollable lines and compact totals. The order options menu contains Hold and Remove check. The lower panel shows menu categories and searchable item buttons when browsing; when editing, it shows item quantity, Items, Repeat, Cancel and Done, modifier tabs and horizontally paged options. Items returns to browsing without deleting an unfinished order line; checkout still validates required selections. Send & stay and Send & hold use the existing local kitchen queue when enabled. Landscape and desktop retain their existing layout. No real processor or network printer was added. Installed offline behavior remains unverified.

## DEV44 — swipe to delete
In Settings > Menu, items & modifiers, swipe an item left to reveal Delete, then confirm. Swipe right or tap outside to close the action. Desktop: hover a row or focus its Delete button with Tab (or press Delete on the focused item). A deleted item is removed from the active catalog, including Sales and Inventory; the menu itself and existing orders remain unchanged. The full deleted product is retained in the local backup data under deletedProducts44, with an audit entry. There is no restore-item UI; export a backup before changes. The existing data key, PWA identity and offline caching are unchanged. Physical phone and installed PWA behavior are unverified.

## DEV43 — catalog management
Settings > Menu, items & modifiers starts at All menus, including Food, Catering, Retail and custom menus. Tap anywhere on an item row to open the editor. Item details and pricing include menu assignment, name, button title and price. Separate expandable groups give access to modifier configuration, colors/images, kitchen station and comments. Available for sale hides or restores the item on the ordering menu without deleting history. Save item applies changes to the catalog used by future sales; existing transaction/held order snapshots are retained. Manage menus creates and renames menus, updating product assignments without modifying historical sales. New item asks for its menu and starting price. Modifier rows open the existing rule/option editor directly, with compact option fields; Copy group duplicates options and rules from another product independently; Remove group removes it from future sales after confirmation. All settings fields remain mounted while collapsed. TEST: targeted logic and source checks; physical device and offline startup not verified.

## DEV42 — order workspace and structured settings
Mobile uses the whole available product area while browsing; it scrolls vertically as needed and the empty placeholder is removed when products exist. When editing, the product selector becomes a single horizontally scrollable strip with natural row sizing. Product titles wrap and are not restricted to fixed-height tiles. The modifier workspace, current ticket, DONE and PAY remain in their established positions. Desktop keeps its existing product layout.
Settings > Order options & actions now offers five collapsible groups (Dining & tables, Servers & guests, Charges & promotions, Kitchen workflow, Order controls). Add, edit or remove named rows, enter percentages in separate inputs, choose default dining from the list, and use toggles for controls. Only one group expands at a time; values remain mounted until Save settings. Existing configuration keys, station assignments, data and DEV41 operational features are retained. TEST: source and logic checks, archive validation; installed mobile rendering and offline operation not verified.

## DEV41 — restaurant operations workflow
- Orders: browse Open, Kitchen and Paid checks; search by ID, table, customer or product; continue or resume existing checks and view receipts.
- Kitchen: configure stations and automatic submission on payment in Settings > Order options & actions; assign the preparation station in each item editor (including long-press quick settings). Existing items without a route use Kitchen; select No kitchen preparation for non-prepared products. Send & stay / Send & hold stores local station tickets; Orders > Kitchen progresses New → Preparing → Ready → Completed and prints station-specific tickets. Changed checks require an explicit complete revision, superseding earlier station tickets; cancellation is visible. Splitting after send changes billing only and flags both checks to verify preparation; automatic kitchen submission is suppressed for those checks until manually revised. Queue is local to this device; no network printer, remote KDS or automatic scheduled dispatch.
- Mixed tender: Payment > Split tender & tips; add tip, allocate check total exactly across cash and externally approved amounts, confirm only after external approval. This records a single transaction atomically with multiple tender entries; no separate partial payment ledger, external card processing, or physical cash change in mixed tender. Normal Exact and Quick Cash are unchanged. Receipts show tip and tender breakdown. Refunds remain full local reversals only; external payment refunds must be processed separately.
- Cash: open a local drawer session with opening float, record pay-ins/outs, reconcile expected versus counted cash, and retain closing history. Recorded cash reversals use reversal date. No physical drawer control.
- Reports: Today / This week / This month / All time; before-tax sales, sales tax, discounts, service charges, tips, collected payments, tender totals, reversals and audit history. Sales summary attributes reversals to original transaction date. No accounting export or cross-terminal synchronization.
- TEST: targeted logic, source, package checks; browser rendering, hardware, payment-provider integration and installed offline startup remain unverified. Export backup before using in live business.
 
## DEV40 — responsive product buttons
All menu filters now use content-sized mobile product rows. Long names wrap and grow vertically; short names retain the approved minimum height. The menu remains three columns, with internal scrolling if needed, and the portrait and landscape caps reserve space for modifiers and checkout. Product images fit within the button width. Existing menus, catalog data, orders, pricing, PWA identity and desktop behavior are retained. Targeted source and package checks only; physical mobile rendering and installed offline launch are unverified.

## DEV39 — universal item interactions
Every product uses direct modifier-group tabs with selected counts and minimum/maximum guidance, in addition to existing mobile swipe navigation. Protein auto-advance, repeatable modifier +/- and immediate ticket updates remain intact. The quantity control has minus/plus and a whole-number keypad (1–999); the current item quantity is applied when Done is pressed. Repeat creates one additional copy with the same modifiers and comments. Cancel removes a newly added item or restores an existing item's pre-edit snapshot, without changing other items; switching products preserves the preceding line. Existing DONE and PAY stay in their approved locations. Desktop retains its selected layout; the new One group at a time layout can be selected in Appearance & workspace. Actual mobile/desktop rendering, real device input and installed offline startup remain unverified.

## DEV38 — catalog tables
Main items in Settings > Menu, items & modifiers are listed by name and base price. Select a row or click its name to edit; Add creates a new item and Alphabetize sorts that menu's products (also changing their order in Sales). Selecting a main-item row displays its modifier groups directly below the item list. In both the overview and item editor, modifier groups have compact columns for required, selection type, minimum and maximum. Name or Edit opens all the group options, prices and colors. Inline selection changes save immediately after validation; Add and Alphabetize operate on the selected item's groups. Required implies at least one choice, optional min 0, max 0 means unlimited, single-selection/price-setting groups are limited to one. Repeat quantities count toward selection limits. Minimum is enforced on DONE and payment. Existing items on a ticket are unchanged snapshots. Mobile group rows reflow to avoid clipping. Physical layout and installed offline launch remain unverified; this is a TEST build.

## DEV37 — quick item settings
Tap a main item normally to add it to the ticket. Press and hold for approximately 0.55 seconds then release, right-click (desktop), or press Shift+F10 on a focused product to open the shared catalog settings editor without adding an item. Sales remains visible behind the dialog. Edit the name, button title, price, colors, image, modifier groups/options and comment presets, then Save item. The same data and form are used under Settings > Menu, items & modifiers. Existing ticket lines are separate snapshots; catalog edits apply to future items. Close discards unsaved form edits; entering a modifier editor or creating a new item saves valid parent changes first, as the Settings editor does. + New item creates a catalog item in the same menu and opens its configuration. The feature can be disabled under Settings > Appearance & workspace > Hold main product to edit. No visual changes to product buttons beyond a brief hold indicator. TEST: gesture and shared editor logic checks, syntax and package integrity; physical touch/mouse, browser layout and installed offline startup remain unverified.

## DEV36 — order details and actions
Open the compact order options button under Current transaction. Set dining option, server, table, guest count, tab and customer details. Open item adds a one-time line without editing the catalog. Split checks moves chosen quantities into a separate held check; both checks keep the percentage discount, service-charge and tax configuration, and calculate rounding independently. Lookup check searches local held and paid records; resume a held check after holding the current one. Promo codes replace manual percentage discounts. Service charge is calculated after discounts; tax treatment is configurable. Tax exemption records a reason and requires the configured manager code if present. Schedule records a date/time only; it does not trigger automatic dispatch. No sale logs an event, without opening a physical drawer. Kitchen send saves a local snapshot and provides a print preview; Send & hold holds the order, Send & stay keeps it open. Reprint uses the saved snapshot. A revised kitchen check prints the full check after confirmation. Print is browser/OS-based; hardware delivery is not verified.
Settings > Order options & actions configures the dining options, servers, tables, default guests, percentage service charges, codes, taxable-charge setting and individual available actions. Disabling a control hides it without deleting existing saved order details. All data is stored locally under the same original POS storage key.
TEST: syntax and targeted logic checks only; actual browser layouts, printer/drawer hardware, device install and offline launch remain unverified. 
   
## PWA identity repair
This TEST release assigns the permanent app identifier `/UNIVERSAL-POS/` to separate it from other GitHub Pages applications on the same origin. Existing start URL, scope and data storage key are unchanged. Update with the existing app's update control or close all its windows and reopen the hosted page online. Install from a normal browser tab at the original hosted URL, then confirm the new shortcut and existing records. Export backups of each app before removing any obsolete shortcut. Do not clear site data or select any uninstall option that deletes site data. Installed app identity migration is device-dependent; an old shortcut may need to be removed separately after both apps are verified. Actual installed browser migration has not been tested.

## This release
DEV34 preserves each selected product as its own ticket line, including incomplete required options and all modifiers. Select any existing ticket line to edit it; tapping a main product adds a new line. Pending items remain saved and are excluded from the payable total until completed. Payment validates every line. Hold preserves the whole ticket. Desktop PWA installation now includes PNG icons at 192 and 512 pixels, plus Settings > Storage & updates > Install app. The existing URL and storage key are unchanged.

DEV33 continues from approved DEV32 and reorganizes Settings into seven sections: Business; Appearance & workspace; Menu, items & modifiers; Tickets, receipts & printers; Payments & promotions; Employees & permissions; Storage & updates. The mobile section label is above the selector. Receipt branding, printer paper width and ticket settings share a section with one Save settings action. All prior setting keys are preserved.

Menu, items & modifiers now opens the catalog: choose a menu, search or select an item, or create a new one. Selecting an item opens its own editor with Item details, Pricing, Button appearance, Modifier groups and Item comments. A sticky back-to-items control returns to the catalog, saving valid item changes as previous catalog navigation did. Save item explicitly saves changes and keeps the editor open. The optional button title changes only the ordering button label; the item name continues to appear in tickets and receipts. Existing modifier group options and presets are retained. No new promotion engine has been introduced.

DEV32 adds compact, readable Reports > Audit history. Structured historical records now show the activity, local date/time, quantity, recorded total when present, employee, manager, reason, selected modifiers and notes in expandable details. Original audit records are unchanged and retained in JSON backups. Payment entries with a matching order can open the paid receipt.

In Sales, use the receipt icon beside Current transaction to view a receipt preview of the current unpaid ticket. The preview uses the saved receipt branding, current items, tax, discounts and total, and is marked UNPAID. Pending items appear in the preview with a Pending label and are excluded from its total. Viewing it does not record a sale, clear the cart, issue a receipt number or change existing records. The existing payment receipt and checkout remain unchanged.

DEV31 continues from the approved DEV30. The ordering workspace, frozen mobile panels, horizontal modifier paging, cash checkout, local storage key and existing catalog/records remain unchanged.

Settings now uses a full-width section selector on mobile, retaining the sidebar on desktop. Boolean choices use accessible On/Off switches with clear labels. Menu and modifier fields have consistent spacing; selection modes use readable names, and the maximum value of 0 means unlimited.

To customize receipts, open Settings > Tickets, receipts & printers. Upload a local logo (PNG, JPEG, WebP or SVG; up to 4 MB), adjust its size and alignment, or remove it. Customize the receipt business name, header text, address, phone and receipt title. Toggle transaction details independently. Enter footer text, website, feedback links, return policy, loyalty details, QR/barcode and optional branding; arrange the footer items using the arrows. Expand Live receipt preview on mobile to inspect changes. Press Save settings to persist all changes. Existing receipt configurations are retained, with blank new header fields falling back to the original business name/title. Logos are converted to embedded PNG and stored locally for offline printing. The receipt preview, customer receipt, print and image export share the same markup.

## Open locally (standalone)
Open the supplied standalone HTML in a modern browser on Windows, macOS or Linux. It contains the application CSS and JavaScript and does not need a server for core ordering. Local HTML opening on Android and iOS depends on browser/file-manager support. On those platforms PWA installation is recommended instead. Keep the file in the same location and use the same browser profile for persistent local storage.

## Host and install the PWA
Extract the PWA ZIP. Serve its contents, including index.html, manifest.webmanifest, sw.js, icon.svg, icon-192.png, icon-512.png and version.json, from the same HTTPS directory. For GitHub Pages, deploy the existing main branch from its root. Production URL: https://al775837.github.io/UNIVERSAL-POS/

- Android (Chrome or Samsung Internet): open the URL, use the browser menu > Install app or Add page to Home screen. Launch the installed app from its icon. The exact wording and availability depend on browser version.
- iPhone/iPad: open in Safari > Share > Add to Home Screen. Launch from the Home Screen.
- Windows/macOS/Linux: open in a compatible Chrome/Edge browser and use its Install app menu if offered. Safari on supported macOS versions offers Add to Dock.
- Local development on desktop: extract files, run `python3 -m http.server 8080` in that folder and open `http://localhost:8080/`. Localhost is a secure-context exception; phones accessing a LAN IP generally require HTTPS for service workers.

## Offline and data
Core data is stored locally in the browser under the original `universal-pos-v1` key. The PWA service worker caches the application shell after a successful online launch. DEV34 uses a newly versioned shell cache; it does not clear local storage. Email/SMS delivery, updates and externally hosted product pictures can require connectivity. No live card processor is included; external payments must be independently approved and then recorded in POS. Do not enter card details into POS.

Before updating or switching origins, use Settings > Storage & updates to export a backup. Keep it in a safe location. Restore using the app's storage controls when necessary. Browser profiles and different URLs/file origins have separate storage. Do not clear site data to update. On the existing hosted app, use Settings > Storage & updates to check for a new published build.

## Printing
Select the receipt paper size matching the printer driver. Inspect the print preview. Printing, QR/barcodes and physical printer behavior depend on the device and drivers.

## Verification and status
DEV34 TEST, not stable. See the included targeted test results. Real desktop installation, physical printing, device layouts and installed PWA offline startup require device verification. DEV32 remains the last explicitly approved recovery baseline; DEV33 is retained as the immediate preceding checkpoint.

### DEV47 verification
DEV47 TEST — targeted verification
Node JavaScript syntax: PASS.
Targeted logic tests (test47.cjs): PASS — draft isolation, required selections, modifier and quantity retention, switching, cancel, menu return, payment validation, no-required items, failed-save rollback/retry, quick deletion and history preservation.
Browser rendering, physical desktop/tablet/mobile and actual offline PWA installation/use: unverified (Chromium executable unavailable). No full regression suite repeated.


### DEV48 verification
DEV48 TEST — targeted verification
JavaScript syntax: PASS.
Targeted catalog logic (test48.cjs): PASS — Quick Entry item/menu, active menu selection, stale filter reset, Settings and quick-dialog item creation, persistent serialization, invalid input, failed-save rollback, independent duplicate, deletion with history preservation.
Browser rendering, installed desktop/tablet/mobile behavior, live Pages deployment and offline PWA: unverified. Chromium executable is unavailable. No full regression suite repeated.


### DEV49 verification
DEV49 TEST — targeted verification
JavaScript and service worker syntax: PASS.
Targeted logic (test49.cjs): PASS — exclusive group tab/header state, direct modifier selection, mobile page retention, comment group, DONE on incomplete draft, product switching, completed line preservation, legacy pending payment guard, mobile auto-advance callback and active product markup.
Browser rendering, physical desktop/tablet/mobile, deployed GitHub Pages and offline PWA: unverified. Chromium executable unavailable. No full regression suite repeated.


### DEV52 verification
DEV52 TEST - targeted verification
JavaScript and service worker syntax PASS.
Receipt renderer tests PASS: item heading with primary price group selection, same-name extra retained, modifier ordering, notes, controls, quantity scaling, historical data, unpaid/pending, no protein, unchanged total and tax.
Service worker offline-cache simulation PASS: all six shell resources installed and navigation returned cached DEV52 on network failure.
Actual browser rendering, physical receipt printing, desktop/tablet/mobile and actual installed PWA offline operation remain unverified (no Chromium browser executable available). No unrelated full regression repeated. GitHub Pages deployment may take time after publishing.


### DEV53 verification
DEV53 TEST — targeted verification
JavaScript and service worker syntax PASS.
Catering catalog tests PASS: 13 products; 6 menu sections; known prices, choices and trays; merge of existing matching items without price overwrite; rollback and migration idempotence; section editing; pending price guard, save and catalog display; old cart/orders retained.
DEV52 receipt logic PASS. PWA install and offline navigation cache simulation PASS.
Browser rendering on desktop/tablet/mobile, actual installed PWA offline operation and live Pages rendering remain unverified; the local Chromium executable is unavailable. No comprehensive regression repeated. Unseen prices and hidden options are not asserted.

