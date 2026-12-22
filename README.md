# UNIVERSAL POS — v1.0.4 DEV30 TEST

## This release
DEV30 continues from the user-approved DEV29. On mobile, All/Food/+ Item (and any additional configured categories) move above the six navigation icons. The transaction panel and main product menu remain stationary while the modifier area pages horizontally. Swipe left to advance, right to go back; previous/next arrows also support navigation. Choosing a main protein automatically advances to Toppings (or the next available group). Large modifier groups are split into additional swipe pages according to available space; very short screens and the item-comments page may use internal scrolling so no controls become inaccessible. Transaction lines and large product/category lists retain their own scrolling. DONE and PAY remain in the fixed footer.

Exact and Quick Cash now record a cash payment immediately and open the existing receipt/change display without a second confirmation. Use manual cash entry and COMPLETE PAYMENT for a custom amount. Tap a shortcut only after receiving the cash. A ticket-specific guard rejects duplicate or stale shortcut submissions. This is local cash recording, not an electronic charge. Desktop ordering layout, user-configured catalog and settings, existing storage key, all other payment types, receipt options and data remain intact.

## Open locally (standalone)
Open the supplied standalone HTML in a modern browser on Windows, macOS or Linux. It contains the application CSS and JavaScript and does not need a server for core ordering. Local HTML opening on Android and iOS depends on browser/file-manager support. On those platforms PWA installation is recommended instead. Keep the file in the same location and use the same browser profile for persistent local storage.

## Host and install the PWA
Extract the PWA ZIP. Serve its contents, including index.html, manifest.webmanifest, sw.js, icon.svg and version.json, from the same HTTPS directory. For GitHub Pages, deploy the existing main branch from its root. Production URL: https://al775837.github.io/UNIVERSAL-POS/

- Android (Chrome or Samsung Internet): open the URL, use the browser menu > Install app or Add page to Home screen. Launch the installed app from its icon. The exact wording and availability depend on browser version.
- iPhone/iPad: open in Safari > Share > Add to Home Screen. Launch from the Home Screen.
- Windows/macOS/Linux: open in a compatible Chrome/Edge browser and use its Install app menu if offered. Safari on supported macOS versions offers Add to Dock.
- Local development on desktop: extract files, run `python3 -m http.server 8080` in that folder and open `http://localhost:8080/`. Localhost is a secure-context exception; phones accessing a LAN IP generally require HTTPS for service workers.

## Offline and data
Core data is stored locally in the browser under the original `universal-pos-v1` key. The PWA service worker caches the application shell after a successful online launch. DEV30 uses a newly versioned shell cache; it does not clear local storage. Email/SMS delivery, updates and externally hosted product pictures can require connectivity. No live card processor is included; external payments must be independently approved and then recorded in POS. Do not enter card details into POS.

Before updating or switching origins, use Settings > Storage to export a backup. Keep it in a safe location. Restore using the app's storage controls when necessary. Browser profiles and different URLs/file origins have separate storage. Do not clear site data to update. On the existing hosted app, use Settings > Updates to check for a new published build.

## Printing
Select the receipt paper size matching the printer driver. Inspect the print preview. Printing, QR/barcodes and physical printer behavior depend on the device and drivers.

## Verification and status
TEST, not approved or stable. JavaScript syntax and ZIP integrity checked. Isolated tests of the actual cash commit and finish-payment functions passed for exact payment, quick amount/change, manual payment, insufficient cash, stale ticket, repeat submission, receipt dispatch and smart amount calculation. These tests use simulated payment dependencies; no actual customer transactions were recorded. Mobile swipe gestures, actual Galaxy S25 layout, full desktop/tablet workflow, browser checkout UI and installed PWA offline startup remain unverified in a real browser because the build environment has no local browser executable. DEV29 is the approved recovery version, retained in Git history and in the full package.
