# Your Data

[Back to the README](../README.md)

WARD has no server, no statistics and no ads. What it reads on a page stays in your browser.

## What it reads

- **In a supported store:** the page you have open, cart and checkout included, and the store's own pages embedded in it. WARD looks for prices, sellers, coupons, banners and pop-ups to hide, dim, recolor or explain.
- **On every other https page:** Shopify stores share no common address, so WARD looks for the marks Shopify writes into its stores. Without them it stops there: it changes, keeps and sends nothing. It also stops on Shopify's checkout pages and in embedded pages.

## What it keeps

- **In your userscript manager:** your settings; the brands you trust; your protection reviews, each with the store (or "shopify") and the time; the addresses of pages where you allowed something; the addresses of Shopify stores you turned WARD off for; the installed version, the notices already shown and the last update check; and copies of older settings that WARD could not read or moved out of a store's storage.
- **In the store's own browser storage:** the menu's size and last open section, and the last update check.

A store can read its own storage and what WARD changes in its page, so it can find out that WARD is installed.

**System → Reset All Settings** deletes what WARD keeps in your userscript manager. Only how often you reset it stays, so that a store tab you opened before can't bring old settings back. Such a tab saves none until you reload it. The rest goes when you clear the store's site data in your browser.

## What leaves your browser

- **Update check:** WARD asks GitHub for its newest version: by itself at most every 12 hours and after an update, and when you switch the check on. It sends no cookies and nothing about you, your settings or the store. GitHub sees your internet address and browser, as every website does. Turn it off in **Look → Update Notifications**.
- **Installing and updating:** your userscript manager gets WARD and its icon from GitHub.
- **Dark store pages:** WARD loads the store's own style sheets a second time, without cookies, from where the store has them.
- **Auto-Clip Coupons**, on Amazon: WARD presses Amazon's own coupon buttons, and Amazon sees that as your click. Turn it off in the **Amazon** section.

## What you can share

These copy text to your clipboard. It reaches nobody until you paste it somewhere, so read it first. Issues on GitHub are public.

- **Report a Problem** opens GitHub with only the product and its version, and copies a short report: versions, status, other ExtraPotions products on the page, your browser and userscript manager, the store's address, the window size, changed settings with your protection reviews, and the last errors.
- **Diagnostics → Copy** copies a longer one. It adds all settings, your language and display preferences, the kind of page (such as a product page) and what WARD did on it, how the page is built (counts, loading times, names and colors of its elements), and up to 100 messages and errors from its console. Trusted brands and saved addresses are only counted. WARD itself adds no page text, nothing from forms and no part of the address behind the store's name.
- **Settings Transfer → Export** copies your settings with the trusted brands, the reviews and the saved addresses.

From messages and errors, both reports take out links, paths, email addresses and what looks like sign-in data. The store writes its own messages, though, page text included, so no filter catches everything.
