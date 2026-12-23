# UNIVERSAL POS — v1.0.4 DEV36 TEST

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
