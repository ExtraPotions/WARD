# Your Data

[Back to the README](../README.md)

WARD has no server, no statistics and no ads. What it reads on a page stays in your browser. Only Sync sends something, to a computer of your own, once you have set it up.

## What it reads

- **In a supported store:** the page you have open, cart and checkout included, and the store's own pages embedded in it. WARD looks for prices, sellers, coupons, banners and pop-ups to hide, dim, recolor or explain.
- **On every other https page:** Shopify stores share no common address, so WARD looks for the marks Shopify writes into its stores. Without them it stops there: it changes, keeps and sends nothing. It also stops on Shopify's checkout pages and in embedded pages.

## What it keeps

Everything is in your userscript manager, where no store can read it:

- your settings and the brands you trust;
- the addresses of pages where you allowed something, and of Shopify stores you turned WARD off for;
- the menu's size, width, place and last open section;
- the installed version, the notices already shown and the last update check;
- settings that WARD could not read, put aside before it started with its defaults;
- with Sync, its address, the device's name and number, and a copy of what was last synced.

Older versions kept the menu's size and the last update check in each store's own browser storage. WARD deletes them there when you visit the store.

A store can see what WARD changes in its page, so it can find out that WARD is installed.

**System → Reset All Settings** deletes all of it and ends Sync on this device. Only how often you reset it and when you last did stays, so that a store tab you opened before can't bring old settings back. Such a tab starts afresh when you reload it.

## What leaves your browser

- **Update check:** WARD asks GitHub for its newest version: by itself at most every 12 hours and after an update, and when you switch the check on. It sends no cookies and nothing about you, your settings or the store. GitHub sees your internet address and browser, as every website does. Turn it off in **System → Update Notifications**.
- **Installing and updating:** your userscript manager gets WARD and its icon from GitHub.
- **Dark store pages:** WARD loads the store's own style sheets a second time, without cookies, from where the store has them.
- **Auto-Clip Coupons**, on Amazon: WARD presses Amazon's own coupon buttons, and Amazon sees that as your click. Turn it off in the **Amazon** section.

## Sync, if you set it up

Sync is off until you enter the address of [your own sync service](https://github.com/ExtraPotions/exp-core/tree/main/sync#readme) under **System → Sync**. WARD then sends to that address, and nowhere else:

- all settings but Safe Mode, with the brands you trust and the saved addresses: when you open a store page or come back to it, and when you change something;
- the name you gave the device, or its kind, such as iPad;
- the report that **Diagnostics → Copy** copies: at most every five minutes while a store page is on screen, and when you press **Copy**.

The service keeps one merged copy, the last report of each device, and for 90 days what was removed. It asks for no password, so let only your own devices reach it. Clear the address to stop. What is on the service and on your other devices stays there, also after a Reset on this one.

## What you can share

These hand you text or a file. It reaches nobody until you paste or send it, so read it first. Issues on GitHub are public.

- **Report a Problem** opens GitHub with only the product and its version, and copies a short report to your clipboard: version, status, your browser and userscript manager, the store's address, the window size, changed settings, and the last errors.
- **Diagnostics → Copy** copies a longer one. It adds all settings, your language and display preferences, the kind of page (such as a product page) and what WARD did on it, how the page is built (counts, loading times, names and colors of its elements), and up to 100 messages and errors from its console. Trusted brands and saved addresses are only counted. WARD itself adds no page text, nothing from forms and no part of the address behind the store's name.
- **Settings Transfer → Export** and **Sync File → Export** each save a file with your settings, the trusted brands and the saved addresses. The first one also holds settings that WARD could not read and put aside.

From messages and errors, both reports take out links, paths, email addresses and what looks like sign-in data. The store writes its own messages, though, page text included, so no filter catches everything.
