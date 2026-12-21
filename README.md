# UNIVERSAL POS — v1.0.4 DEV29 TEST

## This release
DEV29 continues from published DEV28. The mobile application shell has been rebuilt to match the supplied DEV25 design reference: compact transaction panel, six equal toolbar controls, 3-column modifier grids, sized menu buttons and a persistent DONE/PAY footer. The scrollable ordering workspace is separate from checkout. A tap on a transaction line exposes quantity controls; swipe left remains available for removal. Base-protein prices are shown in the ticket after selection (rather than adding a second line to the mobile buttons); hover/title retains the listed price. Modifier comment controls remain available. The desktop presentation, checkout logic, saved settings and storage key are retained. Default mobile palette is reference-based; custom configured colors are retained.

## Open locally (standalone)
Open the supplied standalone HTML in a modern browser on Windows, macOS or Linux. It contains the application CSS and JavaScript and does not need a server for core ordering. Local HTML opening on Android and iOS depends on browser/file-manager support. On those platforms PWA installation is recommended instead. Keep the file in the same location and use the same browser profile for persistent local storage.

## Host and install the PWA
Extract the PWA ZIP. Serve its contents, including index.html, manifest.webmanifest, sw.js, icon.svg and version.json, from the same HTTPS directory. For GitHub Pages, deploy the existing main branch from its root. Production URL: https://al775837.github.io/UNIVERSAL-POS/

- Android (Chrome or Samsung Internet): open the URL, use the browser menu > Install app or Add page to Home screen. Launch the installed app from its icon. The exact wording and availability depend on browser version.
- iPhone/iPad: open in Safari > Share > Add to Home Screen. Launch from the Home Screen.
- Windows/macOS/Linux: open in a compatible Chrome/Edge browser and use its Install app menu if offered. Safari on supported macOS versions offers Add to Dock.
- Local development on desktop: extract files, run `python3 -m http.server 8080` in that folder and open `http://localhost:8080/`. Localhost is a secure-context exception; phones accessing a LAN IP generally require HTTPS for service workers.

## Offline and data
Core data is stored locally in the browser under the original `universal-pos-v1` key. The PWA service worker caches the application shell after a successful online launch. DEV29 uses a newly versioned shell cache; it does not clear local storage. Email/SMS delivery, updates and externally hosted product pictures can require connectivity. No live card processor is included; external payments must be independently approved and then recorded in POS. Do not enter card details into POS.

Before updating or switching origins, use Settings > Storage to export a backup. Keep it in a safe location. Restore using the app's storage controls when necessary. Browser profiles and different URLs/file origins have separate storage. Do not clear site data to update. On the existing hosted app, use Settings > Updates to check for a new published build.

## Printing
Select the receipt paper size matching the printer driver. Inspect the print preview. Printing, QR/barcodes and physical printer behavior depend on the device and drivers.

## Verification and status
TEST, not approved or stable. JavaScript syntax and package integrity checked. A browser render could not be completed in this build environment; actual Samsung Galaxy S25 visual match, checkout interaction, desktop/tablet appearance, PWA installation and offline startup are not newly verified. No previous comprehensive regression suite was repeated. Git history retains DEV28 and earlier builds for recovery. The full package also contains the DEV28 standalone recovery reference; it is not the current app.
