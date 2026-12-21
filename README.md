# UNIVERSAL POS — v1.0.4 DEV26 TEST

Test release; not production verified. Mobile responsive layout, collapsible transaction panel, fixed actions and PWA shell. DEV24 recovery is available in Git history.

## Local installation
Download index.html and open in a modern browser on Windows, macOS or Linux. On Android or iOS use a compatible browser; local HTML support varies. Keep a copy of the file. Browser storage is origin-specific; back up records before changing browser, file location or hosting origin. Do not clear site data.

## Hosting
Enable GitHub Pages in Settings > Pages, Deploy from a branch, main, / (root). Open the URL shown by GitHub. Other static hosts can serve index.html over HTTPS.

## Mobile and offline
A PWA manifest, SVG icon and service worker are included. Open the hosted HTTPS application and use the browser installation menu if available. On iOS use Safari Share > Add to Home Screen. On desktop use a compatible browser installation option. Installation eligibility and offline startup have not been device-tested. Local HTML offline operation and responsive behavior have not been independently verified. Hosted offline startup is not guaranteed. Email and SMS delivery require appropriate connectivity and device apps.

## Printing
Select the receipt paper format matching the printer driver (58 mm, 80 mm, A4 or Letter). Inspect preview before printing. Physical printer, barcode and export testing remain pending.

## Updates and data
Keep prior approved builds and export backups using available application controls before replacing the HTML. Automatic update behavior and backup/restore are not independently verified. Never commit real customer data, credentials or payment information to this public repository.

## DEV26
Preserves workspace scroll during modifier changes and rebuilds service worker lifecycle. SVG icon retained; PNG icons not yet included. Browser installation and offline startup require device verification. Do not clear browser storage to update.

## DEV28 TEST
Replaced DEV25 mobile layout rules with compact reference-based layout. DEV26 installation and scroll logic retained. Mobile visual comparison, offline and desktop regression testing pending.

DEV28 TEST: mobile viewport grid reserves payment row; compact ticket and revised navigation icons. Visual and functional retesting not performed at user request.
