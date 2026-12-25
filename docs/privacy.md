# WARD Privacy

WARD performs retailer detection, pattern decisions, page interventions, coupon verification, activity counting, and diagnostics locally in the browser.

To reach Shopify stores, which share no common domain, WARD is listed for every https page. On a page that is not one of the named stores it waits until the page is parsed, checks for the markers Shopify writes into every storefront, and stops if they are absent. That check looks only for those markers in the page; nothing from those pages is stored or sent, and Shopify checkout pages and embedded frames are skipped.

WARD does not collect or transmit:

- page or matched text;
- product names, prices, sellers, availability, or delivery details;
- account, payment, address, cart, checkout, or order data;
- search terms, browsing history, coupon text, or coupon values;
- copied DOM/HTML or full page URLs.

Seller Clarity reads brand, seller, shipping, and rating text from the current product or search page to build its notes. That text is not stored, logged, or sent. Brands you choose to trust are saved only as normalized names in WARD's local settings and are included in settings exports you create. So are the addresses of Shopify stores you turn WARD off for; diagnostics only count them.

Activity contains local category/action/count/status/reason records only. Diagnostics contain bounded product/Core/adapter versions, page-type and detector/pattern IDs, confidence/action/safety states, coupon execution status, processing counts, and sanitized error codes.

Update notifications are on by default for new installs and can be turned off; existing installs keep their saved choice. While enabled, WARD requests only bounded release metadata from the configured ExtraPotions GitHub endpoint. No page, activity, coupon, or settings data is included.

WARD loads no remote executable code, selector lists, fonts, images, analytics, or telemetry.

Settings use isolated userscript-manager storage. WARD no longer mirrors settings into website localStorage. A prior page copy is preserved as exact bytes in a verified manager archive before that page copy is removed. If storage is unavailable, changes are marked temporary and existing records are kept.
