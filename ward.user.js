// ==UserScript==
// @name         WARD
// @namespace    https://github.com/ExtraPotions
// @version      5.0.0
// @run-at       document-start
// @description  Local retail-pressure protection for Amazon, eBay, Etsy, Walmart, Target, Best Buy and Shopify stores.
// @icon         https://raw.githubusercontent.com/ExtraPotions/WARD/main/assets/ward-launcher.svg
// @tag          shopping
// @tag          dark-patterns
// @tag          privacy
// @author       expDARE
// @license      MIT
// @homepageURL  https://github.com/ExtraPotions/WARD
// @supportURL   https://github.com/ExtraPotions/WARD/issues
// @updateURL    https://github.com/ExtraPotions/WARD/releases/latest/download/ward.user.js
// @downloadURL  https://github.com/ExtraPotions/WARD/releases/latest/download/ward.user.js
// @match        https://www.amazon.com/*
// @match        https://www.walmart.com/*
// @match        https://www.ebay.com/*
// @match        https://cart.ebay.com/*
// @match        https://pay.ebay.com/*
// @match        https://www.etsy.com/*
// @match        https://www.target.com/*
// @match        https://target.com/*
// @match        https://www.bestbuy.com/*
// @match        https://bestbuy.com/*
// @match        https://*/*
// @inject-into  content
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_addElement
// @grant        GM_addStyle
// @connect      api.github.com
// ==/UserScript==
// WARD notes: ["A new look: one menu, cut from the metal of WARD's icon, that unfolds from its tab. News appears in it too.","On This Page lists what WARD found by kind. Show a kind, protect it again or allow it on this page with one press.","Sync keeps your settings the same on all your devices, through a small service of your own or a file. Off until you set it up under System.","Gone: Protection Review with Missed Content, Explanation Detail, the coverage text and settings pasted as text. Settings still go out and come in as a file."]
// WARD Manager Metadata
// Description: Local retail-pressure protection, for supported retailers and Shopify stores. Loads on every https page and exits at once unless the page is a listed store or a Shopify storefront.
// Tags: shopping, dark-patterns, privacy

// Copyright (c) 2026 expDARE
// MIT License. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
// associated documentation files (the "Software"), to deal in the Software without restriction, including without
// limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the
// Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all copies or substantial portions of
// the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
// THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
// TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

(() => {
'use strict';
const EXP = {"VERSION":"5.0.0","NOTES":["A new look: one menu, cut from the metal of WARD's icon, that unfolds from its tab. News appears in it too.","On This Page lists what WARD found by kind. Show a kind, protect it again or allow it on this page with one press.","Sync keeps your settings the same on all your devices, through a small service of your own or a file. Off until you set it up under System.","Gone: Protection Review with Missed Content, Explanation Detail, the coverage text and settings pasted as text. Settings still go out and come in as a file."],"LOUD":"5.0.0","ICON":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><style>.sm{display:none}@media (max-width:48px){.fine{display:none}}@media (max-width:28px){.lg{display:none}.sm{display:inline}}</style><g class=\"lg\" transform=\"matrix(0.7882 0 0 0.7882 -14.8177 -14.8177)\"><defs>\n<path id=\"xp\" d=\"M25.3 104.6A8 8 0 0 1 25.3 95.4L26.2 94A8 8 0 0 1 26.4 93.8L30.5 88.4A8 8 0 0 1 30.7 88.2L34.8 83.2A8 8 0 0 1 35 83L39 78.5A8 8 0 0 1 39.2 78.2L43.2 74.2A8 8 0 0 1 43.5 73.9L47.4 70.3A8 8 0 0 1 47.7 70L51.6 66.8A8 8 0 0 1 52 66.5L55.8 63.7A8 8 0 0 1 56.2 63.4L60 60.9A8 8 0 0 1 60.5 60.6L64.3 58.5A8 8 0 0 1 64.7 58.2L68.6 56.4A8 8 0 0 1 69 56.2L72.9 54.6A8 8 0 0 1 73.4 54.4L77.2 53.2A8 8 0 0 1 77.7 53L81.6 52A8 8 0 0 1 82.1 51.9L86.1 51.1A8 8 0 0 1 86.5 51L90.6 50.5A8 8 0 0 1 91 50.4L95.2 50.1A8 8 0 0 1 95.6 50.1L99.8 50A8 8 0 0 1 100.2 50L104.4 50.1A8 8 0 0 1 104.8 50.1L109 50.4A8 8 0 0 1 109.4 50.5L113.5 51A8 8 0 0 1 113.9 51.1L117.9 51.9A8 8 0 0 1 118.4 52L122.3 53A8 8 0 0 1 122.8 53.2L126.6 54.4A8 8 0 0 1 127.1 54.6L131 56.2A8 8 0 0 1 131.4 56.4L135.3 58.2A8 8 0 0 1 135.7 58.5L139.5 60.6A8 8 0 0 1 140 60.9L143.8 63.4A8 8 0 0 1 144.2 63.7L148 66.5A8 8 0 0 1 148.4 66.8L152.3 70A8 8 0 0 1 152.6 70.3L156.5 73.9A8 8 0 0 1 156.8 74.2L160.8 78.2A8 8 0 0 1 161 78.5L165 83A8 8 0 0 1 165.2 83.2L169.3 88.2A8 8 0 0 1 169.5 88.4L173.6 93.8A8 8 0 0 1 173.8 94L174.7 95.4A8 8 0 0 1 174.7 104.6L173.8 106A8 8 0 0 1 173.6 106.2L169.5 111.6A8 8 0 0 1 169.3 111.8L165.2 116.8A8 8 0 0 1 165 117L161 121.5A8 8 0 0 1 160.8 121.8L156.8 125.8A8 8 0 0 1 156.5 126.1L152.6 129.7A8 8 0 0 1 152.3 130L148.4 133.2A8 8 0 0 1 148 133.5L144.2 136.3A8 8 0 0 1 143.8 136.6L140 139.1A8 8 0 0 1 139.5 139.4L135.7 141.5A8 8 0 0 1 135.3 141.8L131.4 143.6A8 8 0 0 1 131 143.8L127.1 145.4A8 8 0 0 1 126.6 145.6L122.8 146.8A8 8 0 0 1 122.3 147L118.4 148A8 8 0 0 1 117.9 148.1L113.9 148.9A8 8 0 0 1 113.5 149L109.4 149.5A8 8 0 0 1 109 149.6L104.8 149.9A8 8 0 0 1 104.4 149.9L100.2 150A8 8 0 0 1 99.8 150L95.6 149.9A8 8 0 0 1 95.2 149.9L91 149.6A8 8 0 0 1 90.6 149.5L86.5 149A8 8 0 0 1 86.1 148.9L82.1 148.1A8 8 0 0 1 81.6 148L77.7 147A8 8 0 0 1 77.2 146.8L73.4 145.6A8 8 0 0 1 72.9 145.4L69 143.8A8 8 0 0 1 68.6 143.6L64.7 141.8A8 8 0 0 1 64.3 141.5L60.5 139.4A8 8 0 0 1 60 139.1L56.2 136.6A8 8 0 0 1 55.8 136.3L52 133.5A8 8 0 0 1 51.6 133.2L47.7 130A8 8 0 0 1 47.4 129.7L43.5 126.1A8 8 0 0 1 43.2 125.8L39.2 121.8A8 8 0 0 1 39 121.5L35 117A8 8 0 0 1 34.8 116.8L30.7 111.8A8 8 0 0 1 30.5 111.6L26.4 106.2A8 8 0 0 1 26.2 106Z\"/>\n<clipPath id=\"xs0\"><use href=\"#xp\" /></clipPath>\n<clipPath id=\"xL\"><rect x=\"-20\" y=\"-20\" width=\"120\" height=\"240\"/></clipPath><clipPath id=\"xR\"><rect x=\"100\" y=\"-20\" width=\"120\" height=\"240\"/></clipPath>\n<mask id=\"xmring\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\"><g clip-path=\"url(#xs0)\"><use href=\"#xp\" fill=\"none\" stroke=\"#fff\" stroke-width=\"32\" stroke-linejoin=\"round\"/></g></mask><mask id=\"xmish\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\"><g clip-path=\"url(#xs0)\"><use href=\"#xp\" fill=\"none\" stroke=\"#fff\" stroke-width=\"46\" stroke-linejoin=\"round\"/><use href=\"#xp\" fill=\"none\" stroke=\"#000\" stroke-width=\"32\" stroke-linejoin=\"round\"/></g></mask><mask id=\"xml12\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\"><g clip-path=\"url(#xs0)\"><use href=\"#xp\" fill=\"none\" stroke=\"#fff\" stroke-width=\"25.1\" stroke-linejoin=\"round\"/><use href=\"#xp\" fill=\"none\" stroke=\"#000\" stroke-width=\"22.9\" stroke-linejoin=\"round\"/></g></mask><mask id=\"xml11\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\"><g clip-path=\"url(#xs0)\"><use href=\"#xp\" fill=\"none\" stroke=\"#fff\" stroke-width=\"22.9\" stroke-linejoin=\"round\"/><use href=\"#xp\" fill=\"none\" stroke=\"#000\" stroke-width=\"21.1\" stroke-linejoin=\"round\"/></g></mask>\n\n\n\n<filter id=\"xbev\" filterUnits=\"userSpaceOnUse\" x=\"15.8\" y=\"42.2\" width=\"168.4\" height=\"115.6\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2.4\" result=\"b\"/><feSpecularLighting in=\"b\" surfaceScale=\"5\" specularConstant=\"1.15\" specularExponent=\"26\" lighting-color=\"#fff\" result=\"s\"><feDistantLight azimuth=\"225\" elevation=\"38\"/></feSpecularLighting><feComposite in=\"s\" in2=\"SourceAlpha\" operator=\"in\" result=\"si\"/><feComposite in=\"SourceGraphic\" in2=\"si\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\".9\" k4=\"0\"/></filter>\n<filter id=\"xbevS\" x=\"-15%\" y=\"-15%\" width=\"130%\" height=\"130%\"><feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"1.3\" result=\"b\"/><feSpecularLighting in=\"b\" surfaceScale=\"3\" specularConstant=\"1\" specularExponent=\"22\" lighting-color=\"#fff\" result=\"s\"><feDistantLight azimuth=\"225\" elevation=\"42\"/></feSpecularLighting><feComposite in=\"s\" in2=\"SourceAlpha\" operator=\"in\" result=\"si\"/><feComposite in=\"SourceGraphic\" in2=\"si\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\".75\" k4=\"0\"/><feDropShadow dx=\"0\" dy=\"1.6\" stdDeviation=\"1.2\" flood-color=\"#000\" flood-opacity=\".45\"/></filter>\n<filter id=\"xsoft\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"3.2\"/></filter>\n\n<linearGradient id=\"xmt\" gradientUnits=\"userSpaceOnUse\" x1=\"38\" y1=\"26\" x2=\"162\" y2=\"174\"><stop offset=\"0\" stop-color=\"#F0FFD9\"/><stop offset=\".16\" stop-color=\"#CAF899\"/><stop offset=\".36\" stop-color=\"#9BF04B\"/><stop offset=\".5\" stop-color=\"#1A8045\"/><stop offset=\".6\" stop-color=\"#CAF899\"/><stop offset=\".8\" stop-color=\"#2DB85C\"/><stop offset=\"1\" stop-color=\"#1A8045\"/></linearGradient>\n<radialGradient id=\"xfd\" cx=\"50%\" cy=\"38%\" r=\"72%\"><stop offset=\"0\" stop-color=\"#2DB85C\"/><stop offset=\".55\" stop-color=\"#1A8045\"/><stop offset=\"1\" stop-color=\"#0B5233\"/></radialGradient>\n<linearGradient id=\"xgsh\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"66.2\" x2=\"0\" y2=\"133.8\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".65\"/><stop offset=\".45\" stop-color=\"#000\" stop-opacity=\"0\"/></linearGradient>\n<linearGradient id=\"xrim\" gradientUnits=\"userSpaceOnUse\" x1=\"40\" y1=\"30\" x2=\"160\" y2=\"170\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".45\" stop-color=\"#fff\" stop-opacity=\".25\"/><stop offset=\"1\" stop-color=\"#CAF899\" stop-opacity=\".7\"/></linearGradient>\n\n\n\n<linearGradient id=\"xch\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".42\" stop-color=\"#ECEEF5\"/><stop offset=\".52\" stop-color=\"#A3A8BA\"/><stop offset=\".66\" stop-color=\"#DADDE8\"/><stop offset=\"1\" stop-color=\"#F0FFD9\"/></linearGradient>\n<g id=\"xbody\">\n<use href=\"#xp\" fill=\"url(#xfd)\"/>\n<rect x=\"-20\" y=\"-20\" width=\"240\" height=\"240\" fill=\"url(#xgsh)\" mask=\"url(#xmish)\"/>\n<g filter=\"url(#xbev)\"><rect x=\"-20\" y=\"-20\" width=\"240\" height=\"240\" fill=\"url(#xmt)\" mask=\"url(#xmring)\"/></g>\n<rect class=\"fine\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\" fill=\"#0B5233\" fill-opacity=\".5\" mask=\"url(#xml12)\"/>\n<rect class=\"fine\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\" fill=\"#F0FFD9\" fill-opacity=\".35\" mask=\"url(#xml11)\"/>\n<ellipse cx=\"100\" cy=\"85.5\" rx=\"36\" ry=\"13.5\" fill=\"#9BF04B\" opacity=\".3\" filter=\"url(#xsoft)\"/>\n<g filter=\"url(#xbevS)\" fill=\"none\" stroke=\"url(#xch)\" stroke-linecap=\"round\"><path d=\"M55 90Q100 119.7 145 90\" stroke-width=\"9\"/><path d=\"M64.2 101.9L58.2 110.3M82 108.5L78.4 120.1M100 110.7L100 124.2M118 108.5L121.6 120.1M135.8 101.9L141.8 110.3\" stroke-width=\"5.2\"/></g>\n<g clip-path=\"url(#xs0)\"><rect x=\"0\" y=\"0\" width=\"100\" height=\"200\" fill=\"#fff\" opacity=\".1\"/><rect x=\"100\" y=\"0\" width=\"100\" height=\"200\" fill=\"#000\" opacity=\".12\"/></g>\n<use href=\"#xp\" fill=\"none\" stroke=\"url(#xrim)\" stroke-width=\"1.6\"/>\n<use href=\"#xp\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".35\" stroke-width=\".8\"/>\n</g>\n</defs>\n\n\n<use class=\"halfL\" href=\"#xbody\" clip-path=\"url(#xL)\"/>\n<use class=\"halfR\" href=\"#xbody\" clip-path=\"url(#xR)\"/>\n<g class=\"seam\" clip-path=\"url(#xs0)\"><path class=\"fine\" d=\"M99.4 0V200\" stroke=\"#000\" stroke-opacity=\".5\" stroke-width=\"1.2\"/><path class=\"fine\" d=\"M100.8 0V200\" stroke=\"#fff\" stroke-opacity=\".28\" stroke-width=\".8\"/></g>\n</g><g class=\"sm\" transform=\"matrix(0.7882 0 0 0.7882 -14.8177 -14.8177)\"><defs><path id=\"ssp\" d=\"M25.3 104.6A8 8 0 0 1 25.3 95.4L26.2 94A8 8 0 0 1 26.4 93.8L30.5 88.4A8 8 0 0 1 30.7 88.2L34.8 83.2A8 8 0 0 1 35 83L39 78.5A8 8 0 0 1 39.2 78.2L43.2 74.2A8 8 0 0 1 43.5 73.9L47.4 70.3A8 8 0 0 1 47.7 70L51.6 66.8A8 8 0 0 1 52 66.5L55.8 63.7A8 8 0 0 1 56.2 63.4L60 60.9A8 8 0 0 1 60.5 60.6L64.3 58.5A8 8 0 0 1 64.7 58.2L68.6 56.4A8 8 0 0 1 69 56.2L72.9 54.6A8 8 0 0 1 73.4 54.4L77.2 53.2A8 8 0 0 1 77.7 53L81.6 52A8 8 0 0 1 82.1 51.9L86.1 51.1A8 8 0 0 1 86.5 51L90.6 50.5A8 8 0 0 1 91 50.4L95.2 50.1A8 8 0 0 1 95.6 50.1L99.8 50A8 8 0 0 1 100.2 50L104.4 50.1A8 8 0 0 1 104.8 50.1L109 50.4A8 8 0 0 1 109.4 50.5L113.5 51A8 8 0 0 1 113.9 51.1L117.9 51.9A8 8 0 0 1 118.4 52L122.3 53A8 8 0 0 1 122.8 53.2L126.6 54.4A8 8 0 0 1 127.1 54.6L131 56.2A8 8 0 0 1 131.4 56.4L135.3 58.2A8 8 0 0 1 135.7 58.5L139.5 60.6A8 8 0 0 1 140 60.9L143.8 63.4A8 8 0 0 1 144.2 63.7L148 66.5A8 8 0 0 1 148.4 66.8L152.3 70A8 8 0 0 1 152.6 70.3L156.5 73.9A8 8 0 0 1 156.8 74.2L160.8 78.2A8 8 0 0 1 161 78.5L165 83A8 8 0 0 1 165.2 83.2L169.3 88.2A8 8 0 0 1 169.5 88.4L173.6 93.8A8 8 0 0 1 173.8 94L174.7 95.4A8 8 0 0 1 174.7 104.6L173.8 106A8 8 0 0 1 173.6 106.2L169.5 111.6A8 8 0 0 1 169.3 111.8L165.2 116.8A8 8 0 0 1 165 117L161 121.5A8 8 0 0 1 160.8 121.8L156.8 125.8A8 8 0 0 1 156.5 126.1L152.6 129.7A8 8 0 0 1 152.3 130L148.4 133.2A8 8 0 0 1 148 133.5L144.2 136.3A8 8 0 0 1 143.8 136.6L140 139.1A8 8 0 0 1 139.5 139.4L135.7 141.5A8 8 0 0 1 135.3 141.8L131.4 143.6A8 8 0 0 1 131 143.8L127.1 145.4A8 8 0 0 1 126.6 145.6L122.8 146.8A8 8 0 0 1 122.3 147L118.4 148A8 8 0 0 1 117.9 148.1L113.9 148.9A8 8 0 0 1 113.5 149L109.4 149.5A8 8 0 0 1 109 149.6L104.8 149.9A8 8 0 0 1 104.4 149.9L100.2 150A8 8 0 0 1 99.8 150L95.6 149.9A8 8 0 0 1 95.2 149.9L91 149.6A8 8 0 0 1 90.6 149.5L86.5 149A8 8 0 0 1 86.1 148.9L82.1 148.1A8 8 0 0 1 81.6 148L77.7 147A8 8 0 0 1 77.2 146.8L73.4 145.6A8 8 0 0 1 72.9 145.4L69 143.8A8 8 0 0 1 68.6 143.6L64.7 141.8A8 8 0 0 1 64.3 141.5L60.5 139.4A8 8 0 0 1 60 139.1L56.2 136.6A8 8 0 0 1 55.8 136.3L52 133.5A8 8 0 0 1 51.6 133.2L47.7 130A8 8 0 0 1 47.4 129.7L43.5 126.1A8 8 0 0 1 43.2 125.8L39.2 121.8A8 8 0 0 1 39 121.5L35 117A8 8 0 0 1 34.8 116.8L30.7 111.8A8 8 0 0 1 30.5 111.6L26.4 106.2A8 8 0 0 1 26.2 106Z\"/><clipPath id=\"sss\"><use href=\"#ssp\" /></clipPath>\n<mask id=\"ssr\" maskUnits=\"userSpaceOnUse\" x=\"-20\" y=\"-20\" width=\"240\" height=\"240\"><g clip-path=\"url(#sss)\"><use href=\"#ssp\" fill=\"none\" stroke=\"#fff\" stroke-width=\"40\" stroke-linejoin=\"round\"/></g></mask>\n\n<linearGradient id=\"ssm\" gradientUnits=\"userSpaceOnUse\" x1=\"40\" y1=\"30\" x2=\"160\" y2=\"170\"><stop offset=\"0\" stop-color=\"#F0FFD9\"/><stop offset=\".3\" stop-color=\"#CAF899\"/><stop offset=\".62\" stop-color=\"#9BF04B\"/><stop offset=\"1\" stop-color=\"#2DB85C\"/></linearGradient>\n<linearGradient id=\"ssd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1A8045\"/><stop offset=\"1\" stop-color=\"#0B5233\"/></linearGradient>\n\n</defs>\n<use href=\"#ssp\" fill=\"url(#ssd)\"/><rect x=\"-20\" y=\"-20\" width=\"240\" height=\"240\" fill=\"url(#ssm)\" mask=\"url(#ssr)\"/><g fill=\"none\" stroke=\"#F4F6FB\" stroke-linecap=\"round\"><path d=\"M56,91Q100,121 144,91\" stroke-width=\"12\"/><path d=\"M70 105.4L62.1 115.7M100 112L100 125M130 105.4L137.9 115.7\" stroke-width=\"7\"/></g><use href=\"#ssp\" fill=\"none\" stroke=\"#0B5233\" stroke-width=\"7\" stroke-linejoin=\"round\"/></g></svg>"};
// WARD is listed for every https page because Shopify storefronts share no domain. Nothing of WARD or its Core
// runs until this gate passes: on the stores named in the metadata it passes at once, and on any other page only
// when the parsed page is a Shopify storefront. Shopify checkout and embedded frames never pass.
const wardGate = (storeHosts, run) => {
  // EXP.storeHost: only the named stores can hold settings an older WARD wrote into the page (see settings.js).
  if (storeHosts.includes(location.hostname)) { EXP.storeHost = true; run(); return; }
  if (window.top !== window.self || /\/checkouts?(?:\/|$)/.test(location.pathname)) return;
  const check = () => { if (document.querySelector('#shopify-features,meta[name="shopify-digital-wallet"],meta[name="shopify-checkout-api-token"]')) run(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check, { once: true });
  else check();
};
wardGate(["www.amazon.com","www.walmart.com","www.ebay.com","cart.ebay.com","pay.ebay.com","www.etsy.com","www.target.com","target.com","www.bestbuy.com","bestbuy.com"], () => {
/* What a product keeps. Everything is in the script manager: all tabs share it, and no site can read it there.

   A Reset begins anew under other names: from then on every name has the number of that Reset in front. What stands under
   an older one is read by nobody again, whoever saved it and whenever, and it is deleted: at once, and each time a page
   loads. A page saves nothing more once it sees that there was a Reset. Where that can't be read nothing is saved
   either. And a value that could not be read is not saved over: the new one was made without knowing it. All this holds
   only as long as every name goes through here. */
const ExpKeep = (() => {
  // Made anew by the script itself: in some browsers structuredClone returns an object of the page, out of the script's reach.
  const copy = value => value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  // older: the name an earlier version had for its count of Resets. Tabs that still run that version look there, so it goes
  // along. stays(key): what outlives a Reset.
  function open(id, { older, stays = () => false } = {}) {
    const COUNT = `exp:resets:${id}`, SINCE = `exp:since:${id}`, counts = older ? [COUNT, older] : [COUNT], number = key => Number(GM_getValue(key, 0)) || 0, state = () => [...counts, SINCE].map(number);
    let misses = 0, loaded = null, since = 0, resets = 0, heard = false, refused = null, listed = null, sign = ''; const unknown = new Set(), missed = () => { misses++; };
    try { const now = state(); since = now.at(-1); resets = since || now.reduce((sum, value) => sum + value); loaded = now.join(); } catch {}
    const front = since ? `exp:${since}:` : '', name = key => stays(key) ? key : front + key, before = key => (Number(/^exp:(\d+):/.exec(key)?.[1]) || 0) < number(SINCE);
    // sign: a name that had a value when it was last read or saved. As long as it has one, a list without it is no list.
    const list = () => { const all = GM_listValues(); if (sign && !all.includes(sign) && GM_getValue(sign) !== undefined) throw Error('Not all names'); return all; };
    const names = start => { try { return list().filter(key => key.startsWith(front + start)).map(key => key.slice(front.length)); } catch { missed(); return []; } };
    // A manager that failed may say nothing: then the name is on its list, but has no value. One list does for all that is read in a row.
    const inList = key => { if (typeof GM_listValues !== 'function') return false; if (!listed) { listed = new Set(list()); queueMicrotask(() => { listed = null; }); } return listed.has(key); };
    function read(key, fallback) {
      let value; unknown.add(key);
      try { value = GM_getValue(name(key)); if (value !== undefined) sign = name(key); if (value !== undefined || !inList(name(key))) unknown.delete(key); } catch {}
      if (unknown.has(key)) missed();
      return value ?? fallback;
    }
    // What run() gives, or null when something could not be read on the way: that is not the same as nothing being there.
    function sure(run) { const had = misses, value = run(); return misses === had ? value : null; }
    const outdated = () => { try { return state().join() !== loaded; } catch { return false; } };
    // What is left from before the last Reset. A list without the count is no list.
    function left() { const all = GM_listValues(); if (!all.includes(COUNT)) throw Error('Not all names'); return all.filter(key => before(key) && ![...counts, SINCE].includes(key) && !stays(key)); }
    const sweep = () => { try { left().forEach(key => GM_deleteValue(key)); } catch {} };
    if (since) sweep();
    // Since a Reset this page did not know of, what it saved after it goes as well.
    function refuse() { if (!heard) { heard = true; sweep(); } refused?.(); return false; }
    // True once the value has arrived. Not before a value that could not be read has been read.
    function set(key, value) {
      if (outdated()) return refuse();
      if (unknown.has(key)) return false;
      try { state(); listed = null; GM_setValue(name(key), copy(value)); if (JSON.stringify(GM_getValue(name(key))) !== JSON.stringify(value)) return false; sign = name(key); return true; } catch { return false; }
    }
    // True once it is gone.
    function remove(key) {
      if (outdated()) return refuse();
      try { state(); listed = null; GM_deleteValue(name(key)); if (GM_getValue(name(key)) !== undefined || inList(name(key))) return false; unknown.delete(key); return true; } catch { return false; }
    }
    // Throws when the Reset can't be noted, or the manager doesn't name what it has: then nothing has changed. And when
    // something could not be deleted: it is out of use, but still there.
    function reset() {
      const was = state(), put = values => [...counts, SINCE].forEach((key, index) => { GM_setValue(key, values[index]); if (number(key) !== values[index]) throw Error('Reset not counted'); });
      try { put([...was.slice(0, -1).map(value => value + 1), Math.max(Date.now(), was.at(-1) + 1)]); left(); } catch (error) { try { put(was); } catch {} throw error; }
      sweep(); if (left().length) throw Error('Something is left');
    }
    // name: what a value is called in the manager. resets: the number of the last Reset before the page loaded, 0 when there
    // was none. unread: that could not be read. missed: for a product that reads on its own and could not. onRefused: told of
    // every value that was not saved because of a Reset.
    return Object.freeze({ name, read, set, remove, names, sure, missed, reset, outdated, resets, unread: loaded === null, onRefused(run) { refused = run; } });
  }
  return Object.freeze({ open, copy });
})();

/* The one merge rule of Sync, used by the products and by the sync service (service/), so that every copy ends up the same.

   Records are grouped as { kind: { id: { value, at } } }; at is the device's time of the last change in milliseconds. What was
   removed is noted under _deleted as { "<kind> <id>": { id, at } } and forgotten after 90 days. A record without a time counts
   as 0: it fills a gap and never replaces anything. */
const ExpMerge = (() => {
  const DELETED = '_deleted', KEPT_MS = 90 * 24 * 60 * 60 * 1000, UNSAFE = new Set(['__proto__', 'prototype', 'constructor']);
  const plain = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const stamp = record => Number(record?.at) || 0;
  const names = group => plain(group) ? Object.keys(group).filter(name => !UNSAFE.has(name)) : [];

  // Puts incoming into local; of two with the same time local's stays. changed: whether the result differs from local. When it
  // does not, nothing has to be written, and that keeps two devices from echoing each other.
  function merge(local, incoming, now = Date.now()) {
    const records = Object.create(null), oldest = now - KEPT_MS;
    for (const kind of names(local)) { records[kind] = Object.create(null); for (const id of names(local[kind])) records[kind][id] = local[kind][id]; }
    const deleted = records[DELETED] ||= Object.create(null); let changed = false;
    for (const key of names(incoming?.[DELETED])) {
      const at = stamp(incoming[DELETED][key]); if (at <= oldest || at <= stamp(deleted[key])) continue;
      deleted[key] = { id: key, at }; changed = true;
    }
    for (const kind of names(incoming)) {
      if (kind === DELETED) continue;
      for (const id of names(incoming[kind])) {
        const record = incoming[kind][id], mine = records[kind]?.[id], gone = deleted[kind + ' ' + id], at = stamp(record);
        if (!plain(record) || gone && stamp(gone) >= at || mine && stamp(mine) >= at) continue;
        (records[kind] ||= Object.create(null))[id] = record; changed = true;
      }
    }
    // A record that is not newer than its removal goes; one saved again afterwards stays.
    for (const kind of Object.keys(records)) {
      if (kind === DELETED) continue;
      for (const id of Object.keys(records[kind])) { const gone = deleted[kind + ' ' + id]; if (gone && stamp(records[kind][id]) <= stamp(gone)) { delete records[kind][id]; changed = true; } }
      if (!Object.keys(records[kind]).length) delete records[kind];
    }
    // Forgetting an old removal is not a change worth another round.
    for (const key of Object.keys(deleted)) if (stamp(deleted[key]) <= oldest) delete deleted[key];
    if (!Object.keys(deleted).length) delete records[DELETED];
    return { records, changed };
  }
  return Object.freeze({ DELETED, plain, merge });
})();

/* Sync: the same records on every device that has the same address entered, the address of the person's own sync service
   (service/). Without one it does nothing: nothing is compared, kept or sent.

   A change gets the time it was noticed at, and the later one wins everywhere (merge.js). A device that joins takes what the
   others have agreed on; what only it has is added. Every account has a state of its own: what this device last knew of it.
   Only the records of the account that is signed in are sent and taken; what else the service holds is nobody's removal here.

   ExpSync.create({ id, keep,
     route,                    where the service keeps this product's records, such as '/ward'
     part,                     the name of a second set of the same product: Dropper on Kick
     account(), waiting,       whose records they are, '' while nobody is known, and what is said meanwhile
     kinds,                    { name: { time(value), blank(value, id), fixed } }: the time a record brings along, if it has one;
                               whether it is only a default; and fixed: all ids there are, where the product alone knows them, so
                               that none is ever removed
     read(account),            what the product holds, { name: { id: value } }: without a kind it has nothing saved of, also when
                               it has a default for it, and null instead of it all while that can't be read or saved. What
                               keep could not read is noticed here
     write(account, values, differs)  saves what the devices agreed on, each kind from the oldest change to the newest; differs
                               names the kinds that are not as they were. False when something was not saved
     rows(), leads(), looked() rows of the product's own; whether this tab's report counts more than another's; called with every
                               look, and once when the address is gone }) */
const ExpSync = (() => {
  const { DELETED, plain, merge } = ExpMerge, FIRST_MS = 3000, LOOK_MS = 5000, SOON_MS = 2000, ANSWER_MS = 15000, LATE_MS = 5000, QUICK_MS = 2000, SLACK_MS = 100, REPORT_MS = 5 * 60 * 1000, QUIET_MS = 12 * 60 * 1000, AHEAD_MS = 24 * 60 * 60 * 1000, CLOCK_MS = 60 * 1000, REFUSED = 'The script manager refused to read or save.';
  const ADDRESS = /^https:\/\/[a-z0-9.-]+(:\d+)?(\/[\w.~-]+)*$/i, stamp = record => Number(record?.at) || 0;
  const sorted = value => Array.isArray(value) ? value.map(sorted) : plain(value) ? Object.fromEntries(Object.keys(value).sort().map(key => [key, sorted(value[key])])) : value;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b) || JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
  const random = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), byte => byte.toString(16).padStart(2, '0')).join('');
  // For a product that has lost what it had: that was not removed. The device joins anew, and everything comes back from the others.
  // False when something of it may still be there. The address and the device's number are read first: a list without one that is there
  // is no list (keep.js).
  const forget = (keep, id, part) => Boolean(keep.sure(() => { for (const what of ['address', 'device']) keep.read(`exp:v1:${id}-sync:${what}`); return keep.names(`exp:v1:${id}-sync:state${part ? '-' + part : ''}:`); })?.every(key => keep.remove(key)));

  function create(options) {
    const { id, keep, route, part, kinds, account } = options, name = what => `exp:v1:${id}-sync:${what}`, own = what => name(part ? `${what}-${part}` : what), product = part ? `${id}-${part}` : id;
    const address = () => String(keep.read(name('address'), '') || ''), place = user => `${own('state')}:${user}`;
    // ahead: by how much this device's clock is before the service's, as far as that is known. Every time given here is the service's.
    // timed: once that is known. due: when the next look is to be; woke: when one came long after that, because the page had been asleep.
    let stopped = true, busy = false, again = false, timer = 0, soon = 0, due = 0, woke = 0, seen = null, told = null, facts = null, ahead = 0, timed = false, fastest = QUICK_MS, self = '', reported = 0, changed = () => {};
    const clock = () => Date.now() - ahead;
    const say = (value, tone, sub) => { told = { value, tone, sub }; changed(); };

    // What the product holds, or null when something of it can't be read: what is missing then was not removed.
    const holds = user => keep.sure(() => options.read(user));
    // Compares what the product holds with what was last known. What is known already is newer than the copy it was made from, even
    // when this device's clock is slow. So is what was removed and is there again: somebody put it back, by an undo or an import.
    // Something new has the time it brings along; else the time of now, or next to none on a device that joins: there it must
    // not beat what the others have agreed on. Nothing comes from the future: a time that is more than most ahead was given while
    // a clock was wrong. That is looked at only when this one has just been compared; else it may be the one that is slow.
    function notice(user, most = Infinity) {
      const [held, saved] = keep.sure(() => [options.read(user), keep.read(place(user), null)]) || []; if (!held) return null;
      const joins = !plain(saved), state = joins ? {} : ExpKeep.copy(saved), now = clock(), after = record => Math.max(now, stamp(record) + 1);
      // The state is there, so a list of names without it is no list.
      if (!joins && !keep.names(place(user)).includes(place(user))) return null;
      let found = false;
      for (const [what, { time, blank, fixed }] of Object.entries(kinds)) {
        const kind = `${user}/${what}`, known = state[kind] ||= {}, have = held[what];
        // Nothing is saved where something was known. That is no removal, which leaves an empty record behind, but for example a Reset
        // of an older version that knows of no Sync. It is forgotten here, and comes back from the others.
        if (!have) { if (Object.keys(known).length) { state[kind] = {}; found = true; } continue; }
        for (const [key, value] of Object.entries(have)) {
          if (known[key] && same(known[key].value, value)) continue;
          const gone = state[DELETED]?.[`${kind} ${key}`];
          known[key] = { value, at: known[key] ? after(known[key]) : gone ? after(gone) : time ? Number(time(value)) || 0 : blank?.(value, key) ? 0 : joins ? 1 : now }; found = true;
        }
        if (!fixed) for (const key of Object.keys(known)) if (!Object.hasOwn(have, key)) { (state[DELETED] ||= {})[`${kind} ${key}`] = { id: `${kind} ${key}`, at: after(known[key]) }; delete known[key]; found = true; }
      }
      for (const group of Object.values(state)) for (const record of Object.values(group)) if (stamp(record) > now + most) { record.at = now; found = true; }
      found ||= joins; return !found || keep.set(place(user), state) ? { state, found } : null;
    }
    // Gives the product what was agreed on; of what is fixed only what this version knows, the rest belongs to a newer one. What
    // the product made of it is what is known from now on, so that it does not look like a change made here. When something was
    // not saved or not removed nothing is remembered, and the next time tries again.
    function take(user, records) {
      const before = holds(user), names = Object.keys(kinds); if (!before) return false;
      const agreed = what => Object.entries(records[`${user}/${what}`] || {}).filter(([key]) => !kinds[what].fixed || kinds[what].fixed.includes(key)).sort(([a, one], [b, other]) => stamp(one) - stamp(other) || (a < b ? -1 : 1));
      const values = Object.fromEntries(names.map(what => [what, Object.fromEntries(agreed(what).map(([key, record]) => [key, record.value]))])), differs = names.filter(what => !same(before[what] || {}, values[what]));
      if (differs.length && !options.write(user, values, differs)) return false;
      const held = differs.length ? holds(user) : before; if (!held) return false;
      if (differs.some(what => Object.keys(held[what] || {}).some(key => !Object.hasOwn(values[what], key)))) return false;
      for (const what of differs) for (const [key, record] of agreed(what)) if (Object.hasOwn(held[what] || {}, key)) record.value = held[what][key];
      return keep.set(place(user), records);
    }
    // From outside: of this account only. A time more than a day ahead would win for good, and what is fixed can't be removed.
    function sane(records, user) {
      const latest = clock() + AHEAD_MS, mine = name => name.startsWith(user + '/'), stays = key => Object.entries(kinds).some(([what, { fixed }]) => fixed && key.slice(0, key.indexOf(' ')).endsWith('/' + what));
      return Object.fromEntries(Object.entries(plain(records) ? records : {}).filter(([kind, group]) => plain(group) && (kind === DELETED || mine(kind))).map(([kind, group]) =>
        [kind, Object.fromEntries(Object.entries(group).filter(([key, record]) => Number.isFinite(record?.at) && record.at >= 0 && record.at <= latest && (kind === DELETED ? mine(key) && !stays(key) : record.value !== undefined)))]));
    }

    // For a file there is no other clock to compare with. A time more than a day ahead would not be taken by anybody.
    function known(user) { const now = user && notice(user, AHEAD_MS); if (!now) throw Error(user ? REFUSED : options.waiting); return now; }
    // A page that was asleep gets an old answer, or its next timer, before it has heard of what other tabs have saved since. It would
    // save what it knew before over that. So it does nothing with it, and looks and asks again a moment later.
    const late = time => Date.now() - time > LATE_MS, wakes = () => { const slept = Boolean(due) && late(due); if (slept) woke = Date.now(); due = 0; return slept; };
    const ask = (method, where, data) => { let limit = 0; return new Promise((resolve, reject) => {
      const since = Date.now(), ends = run => value => late(since + ANSWER_MS) && (since < woke || due && late(due)) ? reject(Object.assign(Error('Asleep'), { asleep: true })) : run(value);
      // A script manager that was started again meanwhile says nothing any more, not even that the time is up.
      limit = setTimeout(ends(() => reject(Error('Timed out'))), ANSWER_MS + LATE_MS);
      GM_xmlhttpRequest({ method, url: address() + where, data, headers: { 'Content-Type': 'application/json' }, anonymous: true, timeout: ANSWER_MS,
        onload: ends(({ status, responseText }) => { fastest = Math.min(fastest, Date.now() - since); try { if (status !== 200) throw Error('Status ' + status); resolve(JSON.parse(responseText)); } catch (error) { reject(error); } }), onerror: ends(() => reject(Error('Not reached'))), ontimeout: ends(() => reject(Error('Timed out'))) });
    }).finally(() => clearTimeout(limit)); }, post = (what, body) => ask('POST', route + what, JSON.stringify(body));
    // The service's time, before anything is noticed or saved. A page hears of what other tabs have saved before it gets the answer to
    // what it asked later, as long as it is awake. An answer that took longer than the fastest on this page may have waited for a page
    // that slept or stood still, however shortly; so it asks again.
    // shortcut: the fifth answer counts, however long it took, and the fastest is measured anew: the connection has become a slower one.
    async function time() { for (let tries = 1; ; tries++) { const since = Date.now(), answer = await ask('GET', '/'); if (Date.now() - since < fastest + SLACK_MS) return answer; if (tries === 5) { fastest = Infinity; return answer; } } }
    const refused = () => say('Not Saved', 'bad', REFUSED);
    async function sync() {
      const user = account(), home = address(); if (stopped || !home) return;
      if (!user) return say('Waiting', 'warn', options.waiting);
      if (busy) { again = true; return; }
      busy = true;
      // After an answer: what time the service has, and whether it is still about the same account and address.
      function current({ now }) {
        const off = Date.now() - now; ahead = Math.abs(off) > CLOCK_MS ? off : 0; timed = true;
        if (stopped || !address()) return false;
        if (account() === user && address() === home) return true;
        again = true; return false;
      }
      try {
        // Its time first: what has changed here gets one now, and nobody knows how long this clock has been wrong.
        if (!current(await time())) return;
        const before = notice(user, CLOCK_MS); if (!before) return refused();
        const answer = await post('/sync', { records: before.state }); if (!plain(answer?.records)) throw Error('Not a sync service');
        if (!current(await time())) return;
        // The product may have saved something meanwhile. The service has everything that was sent, so of two with the same time
        // its record counts: all devices end up with the same one.
        const now = notice(user, CLOCK_MS); if (!now || !take(user, merge(sane(answer.records, user), now.state, clock()).records)) return refused();
        if (now.found) again = true;
        say('Synced ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
      } catch ({ asleep }) {
        if (asleep) { again = true; return; }
        if (account() === user) notice(user); say('Not Reached', 'bad', 'This device keeps working on its own.');
      }
      finally { busy = false; if (again) { again = false; later(); } }
    }
    function later() { clearTimeout(soon); soon = setTimeout(sync, SOON_MS); }

    // The report Diagnostics shows, for the service to keep: at most every five minutes for the device, whichever tab it is from.
    // Where one tab counts more than the others, these send theirs only once that one has gone quiet.
    async function report(now = false) {
      const age = Date.now() - (reported || Number(keep.read(own('reported'), 0)) || 0), every = options.leads?.() === false ? QUIET_MS : REPORT_MS;
      if (stopped || !address() || !now && age >= 0 && age < every) return;
      reported = keep.set(own('reported'), Date.now()) ? 0 : Date.now();
      try { await post('/diagnostics', { device: device(), label: label(), account: account(), report: facts() }); } catch { /* the next one is not far */ }
    }
    // The same one for as long as the page is open, also where it can't be saved: else this device would take itself for another.
    function device() {
      if (!self) { self = String(keep.read(name('device'), '')); if (!/^[a-z0-9]{16,32}$/.test(self)) keep.set(name('device'), self = random()); }
      return self;
    }
    const chosen = () => String(keep.read(name('device-name'), '') || '');
    function kindOfDevice() { const agent = navigator.userAgent || ''; return /iPad/.test(agent) || /Macintosh/.test(agent) && navigator.maxTouchPoints > 1 ? 'iPad' : (agent.match(/iPhone|Android|Windows|Macintosh|CrOS|Linux/) || ['Unknown'])[0]; }
    const label = () => chosen() || kindOfDevice();

    // Changes are looked for while the page is on screen; the first time, and when somebody else has signed in, in any case. Not while the
    // service is being asked for its time for the first time: a change would get the time of a clock that may be wrong.
    function look() {
      clearTimeout(timer); timer = 0; options.looked?.(); if (stopped) return;
      if (!address()) { if (told) { told = null; changed(); } return; }
      const slept = wakes(), next = slept ? FIRST_MS : LOOK_MS; due = Date.now() + next; timer = setTimeout(look, next); const user = account();
      if (user !== seen) { seen = user; sync(); } else if (!slept && !document.hidden && user && (timed || !busy) && notice(user)?.found) later();
      if (!document.hidden || options.leads?.()) report();
    }
    // Shown again, or given an address: at once.
    const afresh = () => { wakes(); seen = null; look(); }, shown = () => { if (!document.hidden) afresh(); };

    return Object.freeze({
      get address() { return stopped ? '' : address(); }, get status() { return told || { value: address() ? 'On' : 'Off' }; }, get chosen() { return chosen(); }, get kindOfDevice() { return kindOfDevice(); },
      rows: () => address() && options.rows?.() || [], post, report, device, label,
      // Only a person changes where the records go: a page can send events of its own to the field.
      use(text, event) {
        if (!event?.isTrusted) return;
        const typed = String(text).trim().replace(/^https?:\/\//i, '').replace(/\/+$/, ''), next = typed && 'https://' + typed;
        if (next && !ADDRESS.test(next)) return say('Not an Address', 'bad');
        if (!(next ? keep.set(name('address'), next) : keep.remove(name('address')))) return refused();
        told = null; afresh();
      },
      call(text) { const next = String(text).replace(/\s+/g, ' ').trim().slice(0, 30); if (next) keep.set(name('device-name'), next); else keep.remove(name('device-name')); },
      // The same records as a file, for devices without a service. True when it brought something new.
      write() { return { product, records: known(account()).state }; },
      read(file) {
        const user = account(), now = known(user);
        if (!plain(file?.records)) throw Error('This is not a sync file.');
        if (file.product !== product) throw Error('This sync file is from another product or site.');
        const next = merge(now.state, sane(file.records, user), clock()); if (!take(user, next.records)) throw Error(REFUSED);
        if (address()) later(); return next.changed;
      },
      start(wired) { ({ report: facts, changed } = wired); stopped = false; document.addEventListener('visibilitychange', shown); timer = setTimeout(look, FIRST_MS); },
      stop() { stopped = true; clearTimeout(timer); clearTimeout(soon); document.removeEventListener('visibilitychange', shown); },
    });
  }
  return Object.freeze({ create, forget });
})();

/* What happens on a page after it has loaded. onAddress tells about every change of the address, whoever made it: sites
   change it without loading a page. onChange tells which elements got or lost children. */
const ExpPage = (() => {
  function onAddress(callback) {
    const undo = []; let last = location.href;
    const look = () => { if (location.href === last) return; last = location.href; callback(last); };
    const on = (target, type) => { target.addEventListener(type, look); undo.push(() => target.removeEventListener(type, look)); };
    on(globalThis, 'popstate'); on(globalThis, 'hashchange');
    // The page's own calls are only seen here: a script manager may keep the script apart from the page.
    if (globalThis.navigation) on(navigation, 'currententrychange');
    else for (const name of ['pushState', 'replaceState']) {
      const original = history[name], wrapped = function (...args) { const result = Reflect.apply(original, this, args); look(); return result; };
      history[name] = wrapped; undo.push(() => { if (history[name] === wrapped) history[name] = original; });
    }
    return () => { for (const step of undo.splice(0)) step(); };
  }
  // In batches of at most 32, and after 8 ms of work the page gets a turn: one task with a whole page's changes froze
  // Reddit for seconds. Changes inside our own elements, or of nothing but them, are not told.
  function onChange(callback) {
    const WAIT = 60, BATCH = 32, WORK = 8, changed = new Set(), own = node => node.nodeType === 1 && node.dataset?.expOwned === '1'; let timer = 0;
    function tell() {
      const from = performance.now(); timer = 0;
      while (changed.size) {
        const roots = []; for (const node of changed) { changed.delete(node); if (node.isConnected) roots.push(node); if (roots.length === BATCH) break; }
        if (roots.length) callback(roots);
        if (changed.size && performance.now() - from >= WORK) { timer = setTimeout(tell, 0); return; }
      }
    }
    const observer = new MutationObserver(records => {
      for (const { target, addedNodes, removedNodes } of records) if (target.nodeType === 1 && !target.closest('[data-exp-owned="1"]') && ![...addedNodes, ...removedNodes].every(own)) changed.add(target);
      if (changed.size && !timer) timer = setTimeout(tell, WAIT);
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    return () => { observer.disconnect(); clearTimeout(timer); changed.clear(); };
  }
  return Object.freeze({ onAddress, onChange });
})();

/* Puts a stylesheet on a page in whichever way the site and the browser allow: through the script manager, as a constructed
   sheet, or as a plain element. A site's rules can drop a sheet without an error, so each way first has to colour a probe. */
const ExpStyle = (() => {
  // Where a script runs apart from the page (Firefox), only the page's own window takes a constructed sheet.
  const view = () => { try { if (typeof unsafeWindow !== 'undefined' && unsafeWindow?.document) return unsafeWindow; } catch {} return window; };
  function shows(token) {
    const probe = document.createElement('span'); probe.setAttribute('data-' + token, ''); (document.body || document.documentElement).append(probe);
    const seen = getComputedStyle(probe).color === 'rgb(1, 2, 3)'; probe.remove(); return seen;
  }
  function element(make, text) {
    let node = make(text); if (!node) return null;
    const own = () => { node.dataset.expOwned = '1'; }; own();
    return { set(next) { try { node.textContent = next; } catch { const old = node; node = make(next); own(); old.remove(); } }, on: () => node.isConnected, remove() { node.remove(); } };
  }
  function constructed(text) {
    const page = view(), sheet = new page.CSSStyleSheet(), list = () => [...document.adoptedStyleSheets];
    const put = sheets => { try { document.adoptedStyleSheets = sheets; } catch { Object.getOwnPropertyDescriptor(page.Document.prototype, 'adoptedStyleSheets').set.call(document, sheets); } };
    const set = next => { try { sheet.replaceSync(next); } catch { page.Function('sheet', 'text', 'sheet.replaceSync(text)')(sheet, next); } };
    set(text); put([...list(), sheet]);
    return { set, on: () => list().includes(sheet), remove() { put(list().filter(one => one !== sheet)); } };
  }
  const plain = text => { const node = document.createElement('style'); node.textContent = text; document.documentElement.append(node); return node; };
  const WAYS = [
    text => typeof GM_addElement === 'function' && element(next => GM_addElement(document.documentElement, 'style', { textContent: next }), text),
    text => typeof GM_addStyle === 'function' && element(next => GM_addStyle(next), text),
    constructed, text => element(plain, text),
  ];
  // Returns { text, active(), remove() }; text can be set.
  function add(css) {
    let text = String(css || ''), live = null;
    const token = 'exp' + Math.random().toString(36).slice(2, 10), probed = `${text}\n[data-${token}]{color:rgb(1, 2, 3)!important}`;
    for (const way of WAYS) { live = null; try { live = way(probed) || null; if (live && shows(token)) break; } catch {} try { live?.remove(); } catch {} live = null; }
    if (live) live.set(text); else live = element(plain, text);
    return Object.freeze({ get text() { return text; }, set text(next) { text = String(next || ''); live.set(text); }, active: () => live.on(), remove: () => live.remove() });
  }
  return Object.freeze({ add });
})();

/* The colours a product gives its site: the menu's charcoal, with the product's own colour shaded so that it can be read (4.5:1)
   on the page, on panels and on raised parts. System follows the device while it is chosen. */
const ExpSiteColors = (() => {
  const CHARCOAL = Object.freeze({
    light: Object.freeze({ bg: '#dcdad7', panel: '#ebe9e6', raised: '#d2cfcb', inset: '#d8d5d1', line: '#86807a', text: '#1c1a19', muted: '#57524d', onAccent: '#ffffff' }),
    dark: Object.freeze({ bg: '#141416', panel: '#1d1d20', raised: '#29292d', inset: '#0f0f11', line: '#6c6c74', text: '#ececee', muted: '#a8a8ae', onAccent: '#141416' }),
  });
  const ACCENT = Object.freeze({ dropper: Object.freeze({ light: '#7529d2', dark: '#ae74f6' }), ward: Object.freeze({ light: '#0c653e', dark: '#1fbf7a' }), thread: Object.freeze({ light: '#a62d00', dark: '#ff5414' }) });
  const device = () => matchMedia('(prefers-color-scheme: dark)');
  // choice: light or dark; anything else is the device's.
  function sitePalette(choice, product) {
    const id = choice === 'light' || choice === 'dark' ? choice : 'system', mode = id !== 'system' ? id : device().matches ? 'dark' : 'light';
    return { ...CHARCOAL[mode], accent: ACCENT[product][mode], id, mode };
  }
  // css(palette, scope) returns the styles; scope is a selector that only matches while they are wanted.
  function createSiteColors({ product, css }) {
    const root = document.documentElement, scope = `html[data-exp-site-colors="${product}"]`; let choice = 'system', watching = null, style = null;
    function paint() {
      const palette = sitePalette(choice, product), text = css(palette, scope);
      if (!style?.isConnected) { style = document.createElement('style'); style.id = 'exp-site-colors-' + product; style.dataset.expOwned = '1'; (document.head || root).append(style); }
      if (style.textContent !== text) style.textContent = text;
      root.dataset.expSiteColors = product; root.dataset.expSitePalette = 'charcoal-' + palette.mode;
    }
    const follow = () => { if (choice === 'system') paint(); };
    return Object.freeze({
      apply(next) { choice = next; if (!watching) { watching = device(); watching.addEventListener('change', follow); } paint(); },
      clear() { watching?.removeEventListener('change', follow); watching = null; style?.remove(); style = null; if (root.dataset.expSiteColors === product) { delete root.dataset.expSiteColors; delete root.dataset.expSitePalette; } },
    });
  }
  return Object.freeze({ sitePalette, createSiteColors });
})();

/* Where a closed menu may sit: clear of what a site keeps in place, such as a chat button or the buttons in its header.
   What scrolls under it is not avoided, or it would jump around while the page scrolls. */
const ExpPlace = (() => {
  const CONTROL = 'a[href],button,input,select,textarea,summary,iframe,[role=button],[role=link],[role=menuitem],[role=tab]';
  const CLEAR = 8, STEP = 16;
  const up = node => node.parentElement || (node.parentNode instanceof ShadowRoot ? node.parentNode.host : null);

  // The control at a point, if it stays there while the page scrolls.
  function pinnedAt(x, y, own) {
    let hit = document.elementsFromPoint(x, y).find(node => node !== document.documentElement && node !== document.body && node !== own);
    // A widget in an open shadow root (Allbirds' "Shop Deals") hit-tests as its host: look inside.
    for (let depth = 0, inner; hit?.shadowRoot && depth < 4 && (inner = hit.shadowRoot.elementsFromPoint(x, y).find(node => node.getRootNode() === hit.shadowRoot)); depth++) hit = inner;
    let control = hit; while (control && !control.matches(CONTROL)) control = up(control);
    if (!control) return null;
    let scrolls = false;
    for (let node = control; node && node !== document.body && node !== document.documentElement; node = up(node)) {
      if (node.matches('[role=banner]') || node.matches('header') && !node.parentElement?.closest('article,aside,main,nav,section')) return control;
      const style = getComputedStyle(node), scroller = node !== control && /auto|scroll/.test(style.overflowY) && node.scrollHeight > node.clientHeight;
      // An app that scrolls inside a container covering the whole window: its content is the page.
      if (scroller && node.clientWidth >= innerWidth * .9 && node.clientHeight >= innerHeight * .9) return null;
      scrolls ||= scroller;
      if (style.position === 'fixed') return control;
      // A sticky bar stays put; a tall sticky column (Reddit's sidebar) is page content.
      if (style.position === 'sticky') return node.getBoundingClientRect().height <= innerHeight * .25 ? control : null;
    }
    // A window that never scrolls (Twitch signed out) keeps everything outside its scrolling containers in place.
    const page = document.scrollingElement || document.documentElement;
    return !scrolls && page.scrollHeight <= page.clientHeight + 1 ? control : null;
  }
  // Each sample is a full hit test, so the grid is as coarse as the smallest control worth avoiding allows.
  function controlsUnder(box, own) {
    const found = new Set();
    for (let y = box.top; y <= box.bottom; y += STEP) for (let x = box.left; x <= box.right; x += STEP) if (x >= 0 && y >= 0 && x < innerWidth && y < innerHeight) { const control = pinnedAt(x, y, own); if (control) found.add(control); }
    return [...found].map(node => node.getBoundingClientRect()).filter(rect => rect.width && rect.height);
  }
  // How far a box in the window has to move up (negative) or down to be clear of them: as little as possible, and 0 when it
  // is clear already or there is no such place. own: the element whose place this is; known: boxes a product knows of itself.
  function shift({ left, top, right, bottom }, own, known = []) {
    const wide = { left: left - CLEAR, right: right + CLEAR }, at = by => ({ ...wide, top: top - CLEAR + by, bottom: bottom + CLEAR + by });
    const hits = (by, all) => all.some(box => box.left < wide.right && box.right > wide.left && box.top < at(by).bottom && box.bottom > at(by).top);
    const free = (by, all) => top + by >= CLEAR && bottom + by <= innerHeight - CLEAR && !hits(by, all);
    let blockers = [...known], by = 0;
    for (let round = 0; round < 4; round++) {
      const more = controlsUnder(at(by), own); if (!more.length && !hits(by, known)) return by;
      blockers = blockers.concat(more);
      const places = blockers.flatMap(box => [Math.floor(box.top - bottom - CLEAR), Math.ceil(box.bottom - top + CLEAR)]).filter(next => free(next, blockers));
      if (!places.length) return 0;
      by = places.reduce((best, next) => Math.abs(next) < Math.abs(best) ? next : best);
    }
    return by;
  }
  // Such buttons come and go after a page has loaded. check() runs once changes and scrolling pause, and at most every two
  // seconds while they go on (an endless feed never pauses). It returns whether it found something new: a page that keeps
  // changing but gives the same answer is asked less and less often, down to every four seconds.
  function watch(check) {
    const PAUSE = 300, LIMIT = 2000, REST = 4000;
    let timer = 0, changed = 0, since = 0, last = -REST, gap = 0;
    const poke = () => { changed = performance.now(); if (!timer) { since = changed; timer = setTimeout(look, Math.max(PAUSE, last + gap - changed)); } };
    const look = () => {
      const now = performance.now(), wait = Math.min(changed + PAUSE, since + LIMIT) - now;
      if (wait > 1) { timer = setTimeout(look, wait); return; }
      // A hidden page is not measured at all; its next change after it is shown again is.
      timer = 0; if (document.hidden) return;
      last = now; gap = check() ? 0 : Math.min(REST, Math.max(1000, gap * 2));
    };
    const observer = new MutationObserver(poke); observer.observe(document.documentElement, { childList: true, subtree: true });
    addEventListener('scroll', poke, { passive: true, capture: true }); addEventListener('resize', poke);
    poke();
    return () => { clearTimeout(timer); observer.disconnect(); removeEventListener('scroll', poke, { capture: true }); removeEventListener('resize', poke); };
  }
  return Object.freeze({ shift, watch });
})();

/* The menu: one object per product. Its closed form (Dropper's card, an edge tab) is the top of the open menu, and
   messages are drawers of the same object. A product describes what is in it; only this file touches its DOM.

   describe(state) returns { title, sub, percent, quick, card, drawers }. The state is one of open, tab, card (the top with the
   card's details), line (the top alone) and none; closed() chooses among the last four.
   quick    { icon, label, press }                a button in the top itself, while the menu is closed
   card     { big, small, state, tone, buttons }
   drawer   { id, name, icon, live, rows }        rows may be a function: it is only asked while the drawer is open
   row      { kind, id, label, … }, one of
     switch  on, set(on)                           pick   value, options [value | [value, label]], set(value)
     field   value, placeholder, number, set(text, event)  find   value, placeholder, set(text) with every key
     line    sub, value, tone, bar (0 to 1), buttons; with options (they may be a function) and set(value) the value is a choice
     more    a line with rows and open: its details unfold
     wide    buttons                               text   value, to read and select
     gap
   button   { id, label, tone, press(), disabled, pressed } */
const ExpMenu = (() => {
  const ICONS = Object.freeze({
    gift: '<path d="M4 9h16v3H4zM5.5 12v8h13v-8M12 9v11M12 9C9 9 7.5 7.8 7.5 6.200S9.700 4 12 9c2.300-5 4.500-4.400 4.500-2.800S15 9 12 9Z"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3M13 5v4M7 10v4M13 15v4"/>',
    pen: '<path d="M5 19l1-4L16.500 4.500l3 3L9 18l-4 1ZM14.500 6.500l3 3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.500v3M12 17.500v3M3.500 12h3M17.500 12h3M6 6l2.100 2.100M15.900 15.900 18 18M18 6l-2.100 2.100M8.100 15.900 6 18"/>',
    shield: '<path d="M12 3.500 19 6v5.500c0 4.300-2.900 7.400-7 9-4.100-1.600-7-4.700-7-9V6l7-2.500Z"/>',
    bag: '<path d="M5.500 8.500h13l-.800 11.500H6.300L5.500 8.500ZM9 8.500V7a3 3 0 0 1 6 0v1.500"/>',
    feed: '<path d="M4.500 5h15v14h-15zM8 9h8M8 12h8M8 15h5"/>',
    book: '<path d="M12 6.500C10 5 7.500 4.500 4 4.500v13c3.500 0 6 .500 8 2 2-1.500 4.500-2 8-2v-13c-3.500 0-6 .500-8 2Zm0 0v13"/>',
    funnel: '<path d="M4 5h16l-6.200 7.500V19l-3.600-2v-4.500L4 5Z"/>',
    notes: '<path d="M6 3.500h12v17H6zM9 8h6M9 12h6M9 16h4"/>',
    chat: '<path d="M5 5h14a1.500 1.500 0 0 1 1.500 1.500v8A1.500 1.500 0 0 1 19 16h-6.500L8.500 19.500V16H5a1.500 1.500 0 0 1-1.500-1.500v-8A1.500 1.500 0 0 1 5 5Z"/>',
    unchat: '<path d="M7.500 5H19a1.500 1.500 0 0 1 1.500 1.500v8c0 .8-.6 1.400-1.300 1.500M15 16h-2.500L8.500 19.500V16H5a1.500 1.500 0 0 1-1.500-1.500v-8c0-.4.200-.8.400-1M4 3l16 17"/>',
    heart: '<path d="M12 20C5 15.500 3.500 12 3.500 9A4.500 4.500 0 0 1 12 6.700 4.500 4.500 0 0 1 20.500 9c0 3-1.500 6.500-8.500 11Z" fill="currentColor" stroke="none"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
  });
  const MESSAGE_MS = 30000;
  let pulls = 0;

  // One of our own drawings, element by element: some pages allow scripts no markup.
  function drawn(markup) {
    const all = document.createDocumentFragment(), into = [all];
    for (const [, end, tag, attributes, single, words] of markup.matchAll(/<(\/?)([\w-]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>|([^<]+)/g)) {
      if (end) into.pop();
      else if (!tag) { if (words.trim()) into.at(-1).append(words); }
      else {
        const node = document.createElementNS('http://www.w3.org/2000/svg', tag); into.at(-1).append(node); if (!single) into.push(node);
        for (const [, name, value] of attributes.matchAll(/([\w:-]+)="([^"]*)"/g)) if (name !== 'xmlns') node.setAttribute(name, value);
      }
    }
    return all.firstElementChild;
  }
  const icon = name => drawn(`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`);
  // A cup pull like on an apothecary's chest: back plate, cup, and the shadow under its lip.
  const pull = () => { const id = 'pull' + ++pulls; return drawn(`<svg class="pull" viewBox="0 0 32 14" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--r1)"/><stop offset=".22" stop-color="var(--r2)"/><stop offset=".48" stop-color="var(--r4)"/><stop offset=".6" stop-color="var(--r2)"/><stop offset="1" stop-color="var(--r5)"/></linearGradient></defs><path class="lip" d="M3.500 6.500h25c0 4.200-4.800 6.700-12.500 6.700S3.500 10.700 3.500 6.500Z"/><path class="cup" fill="url(#${id})" d="M2.500.8h27c.7 0 1.200.5 1.200 1.200v1.200c0 5-5.400 7.900-14.700 7.900S1.300 8.200 1.300 3.200V2C1.300 1.300 1.800.8 2.500.8Z"/><path class="glint" d="M4 2.300h24"/></svg>`); };
  const el = (tag, className = '', ...children) => { const node = document.createElement(tag); if (className) node.className = className; if (tag === 'button') node.type = 'button'; node.append(...children); return node; };
  // Every write is compared first: the menu is described again on each change, and most of it stays the same.
  const text = (node, value) => { const next = String(value ?? ''); if (node.textContent !== next) node.textContent = next; };
  const attribute = (node, name, value) => { if (value == null || value === false) { if (node.hasAttribute(name)) node.removeAttribute(name); } else if (node.getAttribute(name) !== String(value)) node.setAttribute(name, value); };
  const hide = (node, hidden) => { if (node.hidden !== Boolean(hidden)) node.hidden = Boolean(hidden); };
  const named = (node, id) => attribute(node, 'id', id || null);

  // Keeps the children of a parent in step with a list of descriptions, reusing what is there.
  function sync(parent, items, keyOf, build, update) {
    const have = new Map([...parent.children].map(node => [node.expKey, node])), used = new Map();
    let at = parent.firstElementChild;
    for (const item of items) {
      let key = keyOf(item); const count = used.get(key) || 0; used.set(key, count + 1); if (count) key += ' ' + count;
      let node = have.get(key);
      if (node) have.delete(key); else { node = build(item); node.expKey = key; }
      node.expItem = item;
      if (node === at) at = at.nextElementSibling; else parent.insertBefore(node, at);
      update(node, item);
    }
    for (const node of have.values()) node.remove();
  }

  const syncButtons = (parent, buttons = []) => sync(parent, buttons.filter(Boolean), button => button.id || button.label, () => el('button', 'btn'), (node, button) => {
    text(node, button.label); named(node, button.id); attribute(node, 'data-tone', button.tone); attribute(node, 'aria-pressed', button.pressed == null ? null : String(Boolean(button.pressed)));
    attribute(node, 'aria-label', button.name); if (node.disabled !== Boolean(button.disabled)) node.disabled = Boolean(button.disabled);
  });

  // The words, value and progress a line and the summary of its details share.
  const LINE = row => [el('span', 'words', el('span'), el('small')), row.options ? CHOICE() : el('em'), el('span', 'btns'), el('i', 'bar', el('i'))];
  const CHOICE = () => el('label', 'pick', el('b'), el('select'));
  function fill(select, list) {
    const options = list.map(option => Array.isArray(option) ? option : [option, option]), listed = JSON.stringify(options);
    if (select.expOptions !== listed) { select.replaceChildren(...options.map(([value, name]) => new Option(name, value))); select.expOptions = listed; }
    return options;
  }
  function updateChoice(node, row, name) {
    const [shown, select] = node.children, later = typeof row.options === 'function';
    // A list given as a function is long: it is filled in when someone goes for it, and stays while they are at it.
    const options = !later ? fill(select, row.options) : select.getRootNode().activeElement === select ? [] : fill(select, [row.value]);
    if (select.value !== String(row.value)) select.value = row.value;
    text(shown, options.find(([value]) => String(value) === String(row.value))?.[1] ?? row.value); attribute(select, 'aria-label', name); named(select, row.id);
    if (select.disabled !== Boolean(row.disabled)) select.disabled = Boolean(row.disabled);
  }
  function updateLine(node, row) {
    const [words, value, buttons, bar] = node.children;
    text(words.firstChild, row.label); text(words.lastChild, row.sub); hide(words.lastChild, !row.sub);
    if (row.options) updateChoice(value, row, row.name || row.label);
    else { text(value, row.value); hide(value, row.value == null || row.value === ''); attribute(value, 'data-tone', row.tone); }
    syncButtons(buttons, row.buttons); hide(buttons, !row.buttons?.length);
    hide(bar, row.bar == null); if (row.bar != null) { const width = Math.round(Math.max(0, Math.min(1, row.bar)) * 1000) / 10 + '%'; if (bar.firstChild.style.width !== width) bar.firstChild.style.width = width; }
  }

  // What is being typed stays until it is done, or belongs to nobody any more: forget, or a row with another owner. Then the field shows
  // what was saved.
  const typed = (input, row) => { if (input.expOwner !== row.owner) { input.expOwner = row.owner; input.expTyping = false; } if (!input.expTyping && input.value !== String(row.value ?? '')) input.value = row.value ?? ''; };

  const KINDS = {
    gap: { build: () => el('div', 'gap'), update() {} },
    switch: {
      build: () => { const button = el('button', 'sw', el('i')); button.setAttribute('role', 'switch'); return el('div', 'row', el('span'), button); },
      update(node, row) {
        const [label, button] = node.children;
        text(label, row.label); attribute(button, 'aria-label', row.label); attribute(button, 'aria-checked', String(Boolean(row.on))); named(button, row.id);
        if (button.disabled !== Boolean(row.disabled)) button.disabled = Boolean(row.disabled);
      },
    },
    pick: {
      build: () => el('div', 'row', el('span'), CHOICE()),
      update(node, row) { text(node.firstChild, row.label); updateChoice(node.lastChild, row, row.label); },
    },
    field: {
      build: () => el('div', 'row', el('span'), el('input')),
      update(node, row) {
        const [label, input] = node.children;
        text(label, row.label); attribute(input, 'aria-label', row.label); attribute(input, 'placeholder', row.placeholder); attribute(input, 'inputmode', row.number ? 'numeric' : null); attribute(input, 'class', row.number ? 'num' : null); named(input, row.id);
        typed(input, row);
      },
    },
    find: {
      build: () => { const input = el('input'); input.type = 'search'; return el('div', 'row find', input); },
      update(node, row) {
        const input = node.firstChild;
        attribute(input, 'aria-label', row.label || row.placeholder); attribute(input, 'placeholder', row.placeholder); named(input, row.id);
        typed(input, row);
      },
    },
    line: { build: row => el('div', 'row line', ...LINE(row)), update(node, row) { updateLine(node, row); if (!row.options) named(node, row.id); } },
    wide: { build: () => el('div', 'row wide'), update(node, row) { syncButtons(node, row.buttons); } },
    text: { build: () => { const node = el('pre', 'row text'); node.tabIndex = 0; return node; }, update(node, row) { text(node, row.value); named(node, row.id); } },
    more: {
      build: row => {
        const summary = el('summary', 'row line', ...LINE({})), rows = el('div', 'rows'), node = el('details', 'more', summary, rows);
        node.open = Boolean(row.open);
        node.addEventListener('toggle', () => { drawMore(node); node.dispatchEvent(new CustomEvent('exp-menu-height', { bubbles: true })); });
        return node;
      },
      update(node, row) { updateLine(node.firstChild, row); named(node, row.id); drawMore(node); },
    },
  };
  const drawMore = node => { if (node.open) drawRows(node.lastChild, node.expItem.rows); };
  const drawRows = (parent, rows) => sync(parent, (typeof rows === 'function' ? rows() : rows || []).filter(Boolean), row => row.kind + (row.options ? '? ' : ' ') + (row.id || row.label || row.placeholder || ''), row => KINDS[row.kind].build(row), (node, row) => KINDS[row.kind].update(node, row));

  // options: { name, mark, describe(state), closed(), place(unit, state): true when it sits somewhere else now, onState(state), drawer, onDrawer(id), actions: [{ icon, label, press }] }
  function create(options) {
    const grip = el('button', 'grip'), mark = el('span', 'mark'), name = el('span'), sub = el('small'), ruler = el('i', 'ruler'), title = el('h2', '', name, sub, ruler), percent = el('b'), actions = el('span', 'acts');
    const quick = el('button', 'quick', el('span')), head = el('header', 'head', grip, mark, title, el('span', 'swap', el('span', 'shut', quick, percent, pull()), actions));
    const edge = el('i', 'bar edge', el('i')), minutes = el('span', 'min', el('b'), el('span')), state = el('em', 'state'), cardButtons = el('span', 'btns');
    const fold = (name, child) => el('div', 'fold ' + name, el('div', '', child));
    const card = fold('f-card', el('section', 'card', minutes, state, cardButtons)), slot = el('div', 'drawers'), drawers = el('div', 'drawers'), messages = fold('f-msg', slot), all = fold('f-menu', drawers);
    const unit = el('article', 'unit', el('div', 'in', head, edge, el('div', 'scroll', card, messages, all)));
    unit.setAttribute('aria-label', options.name); edge.setAttribute('role', 'progressbar'); edge.setAttribute('aria-label', 'Progress');
    let opened = false, shown = null, openDrawer = options.drawer || null, message = null, timer = 0, left = 0, since = 0, measured = '';

    mark.append(typeof options.mark === 'string' ? drawn(options.mark) : options.mark);
    for (const action of [...(options.actions || []), { icon: 'close', label: 'Close Menu', press: () => close(true) }]) {
      const button = el('button', '', icon(action.icon)); button.setAttribute('aria-label', action.label); button.expItem = action; actions.append(button);
    }

    const place = () => options.place?.(unit, unit.dataset.state);
    const choose = id => { openDrawer = id; options.onDrawer?.(id); };
    // How high all of it is once it has unfolded, whatever the window has room for.
    const height = () => [[card, !card.hidden && /card|open/.test(unit.dataset.state)], [messages, unit.hasAttribute('data-msg')], [all, opened]].reduce((sum, [part, out]) => sum + (out ? part.firstElementChild.scrollHeight : 0), 3 + parseFloat(getComputedStyle(unit).getPropertyValue('--head')) + edge.offsetHeight);
    const form = () => opened ? 'open' : options.closed?.() || 'tab';
    function setState() {
      const next = form(), changed = unit.dataset.state !== next;
      if (changed) unit.dataset.state = next;
      attribute(grip, 'aria-label', (opened ? 'Close ' : 'Open ') + options.name + ' Menu'); attribute(grip, 'aria-expanded', String(opened));
      return changed;
    }
    // A name too long for one line gets two, except where the top is a single line. Measured only when something of it has changed.
    function wrap() {
      const now = [unit.dataset.state, name.textContent, percent.textContent, quick.hidden, unit.dataset.size, unit.style.getPropertyValue('--w')].join('|'); if (now === measured || !name.clientWidth) return; measured = now;
      const wide = node => node.getBoundingClientRect().width, long = wide(ruler) > wide(name); if (long !== unit.hasAttribute('data-long')) { unit.toggleAttribute('data-long', long); place(); }
    }
    // The page has changed around it: another place, or another closed form.
    const settle = () => { if (form() !== unit.dataset.state || place()) update(); else wrap(); };
    function update() {
      const changed = setState(); shown = options.describe(unit.dataset.state);
      text(name, shown.title || options.name); text(ruler, name.textContent); text(sub, shown.sub); hide(sub, !shown.sub);
      const share = shown.percent == null ? null : Math.max(0, Math.min(100, shown.percent));
      text(percent, share == null ? '' : Math.floor(share) + '%'); hide(edge, share == null); if (share != null && edge.firstChild.style.width !== share + '%') edge.firstChild.style.width = share + '%';
      attribute(edge, 'aria-valuenow', share == null ? null : Math.floor(share));
      hide(quick, !shown.quick); if (shown.quick) { quick.expItem = shown.quick; if (quick.expIcon !== shown.quick.icon) { quick.expIcon = shown.quick.icon; quick.replaceChildren(icon(quick.expIcon)); } attribute(quick, 'aria-label', shown.quick.label); }
      hide(card, !shown.card);
      if (shown.card) { text(minutes.firstChild, shown.card.big); text(minutes.lastChild, shown.card.small); hide(minutes, !shown.card.big && !shown.card.small); text(state, shown.card.state); attribute(state, 'data-tone', shown.card.tone); syncButtons(cardButtons, shown.card.buttons); }
      openDrawer ??= shown.drawers[0]?.id;
      sync(drawers, shown.drawers, drawer => drawer.id, drawer => {
        const front = el('button', 'front', icon(drawer.icon), el('span'), el('em'), pull());
        const node = el('section', 'drawer', front, el('div', 'body')); node.dataset.drawer = drawer.id; return node;
      }, (node, drawer) => {
        const [front, body] = node.children, on = drawer.id === openDrawer && message?.kind !== 'changelog';
        text(front.children[1], drawer.name); text(front.children[2], drawer.live); attribute(front, 'aria-expanded', String(on)); attribute(node, 'data-open', on ? '' : null); node.style.setProperty('--i', [...drawers.children].indexOf(node));
        if (opened && on) drawRows(body, drawer.rows);
      });
      place(); wrap(); if (changed) options.onState?.(unit.dataset.state);
    }

    function open(drawer) { if (drawer) choose(drawer); if (opened && !drawer) return; opened = true; update(); }
    function close(focus = false) {
      if (!opened) return; opened = false; if (message?.kind === 'changelog') dismiss(); update();
      if (focus) grip.focus({ preventScroll: true });
    }

    // A message is a drawer that is pulled out: { kind, title, version, notes, buttons, stay }. Unless it stays it goes
    // after 30 seconds, and the time stands still while the pointer or the focus is on it.
    const run = () => { clearTimeout(timer); since = performance.now(); timer = setTimeout(dismiss, left); attribute(slot, 'data-held', null); };
    const hold = () => { if (!timer) return; clearTimeout(timer); timer = 0; left -= performance.now() - since; attribute(slot, 'data-held', ''); };
    function say(next) {
      const node = el('section', 'drawer msg'), heading = el('span'), shut = el('button', 'x', icon('close')), list = el('ul', '', ...(next.notes || []).map(note => el('li', '', note))), buttons = el('div', 'btns end');
      message = next; clearTimeout(timer); timer = 0; heading.textContent = next.title; shut.setAttribute('aria-label', 'Close Message'); syncButtons(buttons, next.buttons);
      const front = el('div', 'front', icon('notes'), heading, el('em', '', next.version || ''), shut); front.setAttribute('role', 'heading'); front.setAttribute('aria-level', '3');
      node.setAttribute('data-open', ''); node.setAttribute('role', 'status'); node.append(front, el('div', 'body', list, buttons)); if (!next.stay) node.append(el('i', 'time'));
      slot.replaceChildren(node); attribute(unit, 'data-msg', next.kind || 'note'); if (!next.stay) { left = next.ms || MESSAGE_MS; node.style.setProperty('--left', left + 'ms'); run(); } update();
    }
    // The focus was in the message: it stays in the menu.
    function dismiss() {
      if (!message) return; const old = message, focused = slot.contains(unit.getRootNode().activeElement); message = null; clearTimeout(timer); timer = 0; attribute(unit, 'data-msg', null);
      update(); if (focused) grip.focus({ preventScroll: true }); old.closed?.();
    }

    // Only a person changes something here. A page can reach the menu and press its buttons as well: that counts for nothing.
    unit.addEventListener('click', event => {
      if (!event.isTrusted) return;
      const button = event.target.closest('button'), more = event.target.closest('summary')?.parentElement;
      // What unfolds is there from its first moment on.
      if (!button && more && !more.open) drawRows(more.lastChild, more.expItem.rows);
      if (!button || button.disabled) return;
      if (button === grip) return opened ? close(true) : open();
      if (button.classList.contains('front')) { const id = button.parentElement.expItem.id; if (message?.kind === 'changelog') { choose(id); dismiss(); } else { choose(openDrawer === id ? '' : id); update(); } return; }
      if (button.classList.contains('x')) return dismiss();
      if (button.classList.contains('sw')) { const row = button.parentElement.expItem; row.set(!row.on); return update(); }
      const item = button.expItem; if (item?.press) { event.preventDefault(); item.press(event); update(); }
    });
    unit.addEventListener('change', event => {
      const control = event.target, row = control.closest('.row')?.expItem; control.expTyping = false; if (!event.isTrusted || !row?.set || row.kind === 'find') return;
      row.set(control.value, event); update();
      // A row that took another place has lost the focus on the way.
      if (control.isConnected && control.getRootNode().activeElement !== control) control.focus({ preventScroll: true });
    });
    for (const type of ['pointerdown', 'focusin']) unit.addEventListener(type, event => {
      const select = event.target.matches?.('select') ? event.target : event.target.closest?.('.pick')?.lastChild, row = select?.closest('.row')?.expItem;
      if (typeof row?.options !== 'function') return; const value = select.value; fill(select, row.options()); select.value = value;
    }, true);
    unit.addEventListener('input', event => { const row = event.target.closest('.row')?.expItem; event.target.expTyping = true; if (row?.kind === 'find') { row.set(event.target.value); update(); } });
    unit.addEventListener('focusout', event => { event.target.expTyping = false; });
    unit.addEventListener('exp-menu-height', place);
    // The icon grows and shrinks with the form, and the room beside it with the icon.
    head.addEventListener('transitionend', event => { if (event.target === head || event.target === mark) { measured = ''; wrap(); } });
    slot.addEventListener('pointerenter', hold); slot.addEventListener('focusin', hold);
    for (const type of ['pointerleave', 'focusout']) slot.addEventListener(type, event => { if (message && !message.stay && !timer && !slot.contains(event.relatedTarget)) run(); });
    // Escape takes the last thing that opened: the message, then the menu.
    unit.addEventListener('keydown', event => { if (event.key !== 'Escape' || !message && !opened) return; event.preventDefault(); event.stopPropagation(); if (message) dismiss(); else close(true); });

    // What is being typed was somebody else's.
    function forget() { for (const input of unit.querySelectorAll('input')) input.expTyping = false; update(); }
    return Object.freeze({ element: unit, update, forget, settle, open, close, toggle: () => { if (opened) return close(true); open(); grip.focus({ preventScroll: true }); }, say, dismiss, height, get hasCard() { return !card.hidden; }, get isOpen() { return opened; }, get message() { return message; }, focus: () => grip.focus({ preventScroll: true }) });
  }
  // The build puts menu.css here.
  const css = "/* The look \"Metal\": rim, pulls, switches and progress are cut from the product icon's own metal (ramp r1 to r6), the\n   rest is neutral. Everything a product draws in its menu is one of the parts below; none needs a rule of its own. */\n/* The element it hangs on, out of reach of the page's own styles. */\n:host { all: initial !important; position: fixed !important; top: 0 !important; left: 0 !important; right: auto !important; bottom: auto !important; display: block !important; width: 0 !important; height: 0 !important; min-width: 0 !important; min-height: 0 !important; max-width: none !important; max-height: none !important; margin: 0 !important; padding: 0 !important; border: 0 !important; overflow: visible !important; visibility: visible !important; opacity: 1 !important; pointer-events: auto !important; z-index: 2147483647 !important; isolation: isolate !important; transform: none !important; filter: none !important; clip: auto !important; clip-path: none !important; contain: none !important; content-visibility: visible !important; mix-blend-mode: normal !important; }\n.unit { --e: cubic-bezier(.2,.8,.2,1); --t: .24s; --head: 50px; --row: 34px; --font: 13px; --small: 12px; all: initial; position: fixed; z-index: 1; box-sizing: border-box; display: flex; flex-direction: column; width: var(--w, 340px); max-width: calc(100vw - 16px); max-height: var(--room, calc(100vh - 16px)); padding: 1.5px; border-radius: 14px; color: var(--text); color-scheme: var(--mode); background: linear-gradient(135deg, var(--r1), var(--r2) 9%, var(--r3) 24%, var(--r5) 44%, var(--r2) 58%, var(--r4) 78%, var(--r5)); box-shadow: 0 22px 48px -12px #000a, 0 4px 12px #0005; font: 400 var(--font)/1.35 \"Segoe UI\", system-ui, -apple-system, sans-serif; text-align: left; -webkit-font-smoothing: antialiased; pointer-events: auto; transition: border-radius var(--t) var(--e); }\n/* It glides when its form changes. While it follows the page or a finger it doesn't. */\n.unit[data-moves] { transition: width var(--t) var(--e), right var(--t) var(--e), top var(--t) var(--e), border-radius var(--t) var(--e); }\n.unit[data-size=standard] { --row: 38px; --font: 14px; --small: 13px; }\n.unit[data-size=mini] { --row: 30px; --font: 12px; --small: 11px; }\n.unit * { box-sizing: border-box; }\n.unit [hidden] { display: none !important; }\n.unit { --r1: #ffe3c9; --r2: #ffc285; --r3: #f89167; --r4: #f05442; --r5: #a31b45; --r6: #741236; --deep: #a31b45; }\n.unit[data-product=dropper] { --r1: #f2d9ff; --r2: #e0afff; --r3: #c97bff; --r4: #8b35d6; --r5: #60219d; --r6: #3d116e; --deep: #6420a8; }\n.unit[data-product=ward] { --r1: #f0ffd9; --r2: #caf899; --r3: #9bf04b; --r4: #2db85c; --r5: #1a8045; --r6: #0b5233; --deep: #0f6636; }\n.unit[data-product=thread] { --r1: #ffebd2; --r2: #ffcc8e; --r3: #ff9e3d; --r4: #d94826; --r5: #942d1e; --r6: #571a12; --deep: #a1321c; }\n.unit { --mode: dark; --bg: #141416; --panel: #1d1d20; --inset: #0e0e10; --text: #ececee; --muted: #a8a8ae; --hair: #ffffff12; --edge: #ffffff24; --good: #5fd38d; --bad: #ff8f8f; --warn: #f0c25a; --ink: var(--r3); --tint: var(--r6); --tint-top: 62%; --tint-low: 26%; --lit: #ffffff1c; }\n.unit[data-mode=light] { --mode: light; --bg: #dcdad7; --panel: #ebe9e6; --inset: #d3d0cc; --text: #1c1a19; --muted: #57524d; --hair: #0000001a; --edge: #00000038; --good: #0f6437; --bad: #a3202b; --warn: #7a5200; --ink: var(--deep); --tint: var(--r2); --tint-top: 60%; --tint-low: 24%; --lit: #fffc; box-shadow: 0 18px 34px -14px #0006, 0 3px 8px #0002; }\n\n.unit button, .unit input, .unit select { margin: 0; font: inherit; color: inherit; letter-spacing: inherit; }\n.unit button { cursor: pointer; }\n.unit button:disabled, .unit select:disabled { cursor: default; opacity: .5; }\n.unit svg { display: block; flex: none; width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }\n.unit em { font-style: normal; color: var(--muted); }\n.unit [data-tone=good] { color: var(--good); }\n.unit [data-tone=bad], .unit .btn[data-tone=danger] { color: var(--bad); }\n.unit [data-tone=warn] { color: var(--warn); }\n.unit[data-marks] em[data-tone=good]::before { content: \"✓ \"; }\n.unit[data-marks] em:is([data-tone=bad], [data-tone=warn])::before { content: \"! \"; }\n.unit :focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }\n.in { display: flex; flex-direction: column; min-height: 0; overflow: hidden; border-radius: 12.5px; background: linear-gradient(180deg, color-mix(in oklab, var(--tint) var(--tint-top), var(--bg)), color-mix(in oklab, var(--tint) var(--tint-low), var(--bg)) 52px, var(--bg) 150px); }\n\n/* The top: the icon, the name with the buttons beside it, and a line that runs on under both. Closed, all of it opens the menu; the pull on the right says so. */\n.head { position: relative; flex: none; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 10px; align-content: center; align-items: center; width: calc(var(--w, 340px) - 3px); height: var(--head); padding: 0 6px 0 12px; transition: height var(--t) var(--e), padding var(--t) var(--e); }\n.head > :not(.grip) { position: relative; pointer-events: none; }\n.grip { position: absolute; inset: 0; padding: 0; border: 0; border-radius: 12px; background: none; }\n.unit .grip:focus-visible { outline-offset: -3px; }\n.mark { grid-row: 1 / 3; margin-block: -20px; width: 34px; height: 34px; transition: width var(--t) var(--e), height var(--t) var(--e); }\n.unit .mark > * { display: block; width: 100%; height: 100%; }\n.head h2 { display: contents; font-size: calc(var(--font) + 1.5px); font-weight: 650; line-height: 1.25; }\n.head h2 > * { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.head h2 > .ruler { position: absolute; visibility: hidden; font-style: normal; }\n/* A name too long for one line gets two, except where the top is a single line. */\n.unit[data-long]:not([data-state=line], [data-state=tab]) { --head: 69px; }\n.unit[data-long]:not([data-state=line], [data-state=tab]) h2 > span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; white-space: normal; overflow-wrap: anywhere; }\n.head h2 > small { grid-area: 2 / 2 / auto / 4; margin-top: 1px; font-size: calc(var(--small) + .5px); font-weight: 400; color: var(--muted); }\n.swap { grid-area: 1 / 3; display: grid; justify-items: end; align-items: center; margin-block: -22px; }\n.swap > * { grid-area: 1/1; transition: opacity .16s, visibility 0s; }\n.shut { display: flex; align-items: center; gap: 10px; padding-right: 8px; }\n.shut b { font-size: calc(var(--font) + 3px); font-weight: 650; font-variant-numeric: tabular-nums; }\n.acts { display: flex; justify-content: end; }\n.unit .quick { position: relative; display: grid; place-items: center; width: 32px; height: 34px; margin: 0 -4px; padding: 0; border: 0; border-radius: 6px; background: none; opacity: .75; pointer-events: auto; }\n.quick:hover { opacity: 1; background: color-mix(in srgb, var(--text) 10%, transparent); }\n.acts button { position: relative; display: grid; place-items: center; width: 32px; height: 36px; padding: 0; border: 0; border-radius: 6px; background: none; opacity: .75; pointer-events: auto; }\n.acts button:hover { opacity: 1; background: color-mix(in srgb, var(--text) 10%, transparent); }\n.unit:not([data-state=open]) .acts, .unit[data-state=open] .shut { opacity: 0; visibility: hidden; }\n.pull { width: 32px !important; height: 14px !important; stroke: none !important; }\n.pull .lip { fill: #000; opacity: .55; }\n.pull .glint { stroke: #fff; stroke-opacity: .75; stroke-width: 1; }\n.unit[data-mode=light] .pull .lip { opacity: .28; }\n\n.bar { display: block; height: 5px; border-radius: 2.5px; overflow: hidden; background: var(--inset); box-shadow: inset 0 1px 2px #0007; }\n.bar > i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(180deg, #fff6, #fff0 50%, #0003), linear-gradient(90deg, var(--r5), var(--r4) 35%, var(--r3) 85%, var(--r1)); }\n.edge { flex: none; border-radius: 0; }\n.edge > i { border-radius: 0 2.5px 2.5px 0; }\n\n/* What unfolds: the card's details, a message, the drawers. */\n.fold { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows var(--t) var(--e), visibility 0s var(--t); }\n.fold > div { min-height: 0; overflow: hidden; }\n.unit:is([data-state=card], [data-state=open]) .f-card, .unit[data-msg] .f-msg, .unit[data-state=open] .f-menu { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows var(--t) var(--e), visibility 0s; }\n/* Everything below the top scrolls together, so a low window still reaches all of it. It has its full width at once:\n   while the menu widens nothing wraps anew, and its height is known from the start. */\n.scroll { width: calc(var(--w, 340px) - 3px); min-height: 0; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; }\n.card { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 12px; padding: 10px 12px 11px; }\n.min { font-variant-numeric: tabular-nums; color: var(--muted); }\n.min b { margin-right: 4px; font-size: calc(var(--font) + 6px); font-weight: 650; color: var(--text); }\n.state { margin-right: auto; font-weight: 600; }\n.unit .state:not([data-tone]) { color: var(--ink); }\n\n.drawers { display: flex; flex-direction: column; gap: 6px; padding: 8px; }\n.unit[data-msg] .f-menu .drawers { padding-top: 0; }\n.f-menu .drawer { opacity: 0; transform: translateY(-10px); transition: opacity .14s, transform .14s; }\n.unit[data-state=open] .f-menu .drawer { opacity: 1; transform: none; transition: opacity .12s calc(var(--i) * 24ms), transform var(--t) calc(var(--i) * 24ms) var(--e); }\n.front { position: relative; display: flex; align-items: center; gap: 10px; width: 100%; height: calc(var(--row) + 8px); padding: 0 12px; border: 0; border-radius: 8px; background: linear-gradient(180deg, color-mix(in srgb, var(--text) 5%, var(--panel)), var(--panel) 60%, color-mix(in srgb, #000 12%, var(--panel))); box-shadow: inset 0 1px 0 var(--lit), inset 0 0 0 1px var(--hair), 0 1px 2px #0006; text-align: left; font-size: calc(var(--font) + .5px) !important; font-weight: 600 !important; }\n.unit[data-mode=light] .front { box-shadow: inset 0 1px 0 var(--lit), inset 0 0 0 1px #0000001f, 0 1px 2px #0002; }\nbutton.front:hover { background: color-mix(in srgb, var(--text) 8%, var(--panel)); }\n.front > span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.front em { font-size: var(--font); font-weight: 400; }\n.front > svg:first-child { color: var(--ink); }\n[data-open] > .front, [data-open] > button.front:hover { border-radius: 8px 8px 0 0; background: linear-gradient(180deg, color-mix(in oklab, var(--r4) 46%, var(--panel)), color-mix(in oklab, var(--r5) 46%, var(--panel))); }\n.unit[data-mode=light] [data-open] > .front { background: linear-gradient(180deg, color-mix(in oklab, var(--r3) 42%, var(--panel)), color-mix(in oklab, var(--r4) 30%, var(--panel))); }\n[data-open] > .front > svg:first-child { color: var(--r2); }\n.unit[data-mode=light] [data-open] > .front > svg:first-child { color: var(--deep); }\n[data-open] > .front em { color: inherit; opacity: .85; }\n[data-open] > .front .cup { fill: var(--r1); }\n[data-open] > .front .pull { transform: translateY(1px); }\n.body { padding: 6px 12px 8px; border-radius: 0 0 8px 8px; background: var(--inset); box-shadow: inset 0 7px 9px -7px #000a, inset 0 0 0 1px var(--hair); }\n.unit[data-mode=light] .body { box-shadow: inset 0 7px 9px -7px #0004, inset 0 0 0 1px #00000014; }\n.drawer:not([data-open]) > .body { display: none; }\n\n/* Rows. */\n.row { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: var(--row); padding: 3px 0; border-bottom: 1px solid var(--hair); }\n.row > span:first-child { min-width: 0; overflow-wrap: anywhere; }\n.row:last-child, .row:has(+ .gap), .more:last-child:not([open]) > .row { border-bottom: 0; }\n.gap { height: 10px; }\n.btns { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }\n.btn { min-height: calc(var(--row) - 8px); padding: 0 11px; border: 1px solid var(--edge); border-radius: 6px; background: color-mix(in srgb, var(--text) 6%, transparent); white-space: nowrap; }\n.btn:hover:not(:disabled) { background: color-mix(in srgb, var(--text) 13%, transparent); }\n.btn[aria-pressed=true] { border-color: var(--ink); background: color-mix(in srgb, var(--ink) 22%, transparent); }\n.btn[data-tone=danger] { border-color: color-mix(in srgb, var(--bad) 45%, transparent); }\n.btn[data-tone=main] { border-color: transparent; font-weight: 600; color: var(--r6); background: linear-gradient(180deg, var(--r2), var(--r3)); }\n.unit[data-mode=light] .btn[data-tone=main] { color: #fff; background: var(--deep); }\n.text { display: block; max-height: 240px; margin: 4px 0; padding: 8px; border: 1px solid var(--hair); border-radius: 6px; overflow: auto; font: var(--small)/1.45 ui-monospace, Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }\n.wide { flex-wrap: wrap; gap: 6px; border: 0; }\n.wide .btn { flex: 1; min-height: calc(var(--row) - 5px); }\n.line { flex-wrap: wrap; gap: 5px 10px; }\n/* Where a name would get less than this, the buttons go below it. */\n.line .words { flex: 1 1 8em; }\n.line .btns { margin-left: auto; }\n.line small { display: block; font-size: var(--small); color: var(--muted); }\n.line em { text-align: right; font-variant-numeric: tabular-nums; }\n.line .bar { order: 1; flex: 0 0 100%; margin-bottom: 4px; }\n.pick { position: relative; display: flex; align-items: center; gap: 7px; min-width: 0; cursor: pointer; }\n.pick b { font-weight: 400; text-align: right; }\n.pick::after, summary::after { content: \"\"; flex: none; width: 6px; height: 6px; margin: -3px 2px 0 0; border: solid currentColor; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); opacity: .8; }\n.pick select { position: absolute; inset: -6px 0; width: 100%; opacity: 0; cursor: pointer; }\n.pick:has(select:focus-visible) { outline: 2px solid var(--ink); outline-offset: 4px; border-radius: 4px; }\n.pick:has(select:disabled) { opacity: .5; }\n.unit input { width: 55%; min-width: 0; height: calc(var(--row) - 8px); padding: 0 8px; border: 1px solid var(--edge); border-radius: 6px; background: var(--inset); }\n.unit input:placeholder-shown { text-overflow: ellipsis; }\n.unit input.num { width: 64px; text-align: right; }\n.unit input::placeholder { color: var(--muted); opacity: 1; }\n.find { border: 0; }\n.find input { width: 100%; height: calc(var(--row) - 4px); }\n.sw { flex: none; position: relative; width: 38px; height: 22px; padding: 0; border: 0; border-radius: 6px; background: color-mix(in srgb, var(--text) 20%, transparent); }\n.sw i { position: absolute; top: 4px; left: 4px; width: 14px; height: 14px; border-radius: 3.5px; background: var(--text); transition: transform .16s var(--e); }\n.sw[aria-checked=true] { background: linear-gradient(180deg, #fff4, #fff0 50%, #0002), linear-gradient(90deg, var(--r4), var(--r3)); }\n.sw[aria-checked=true] i { transform: translateX(16px); background: linear-gradient(90deg, #fff 0 50%, var(--r1) 50%); box-shadow: 0 0 0 1px var(--r5), 0 1px 2px #0006; }\n.unit[data-mode=light] .sw[aria-checked=true] { background: linear-gradient(180deg, #fff3, #fff0 50%, #0002), linear-gradient(90deg, var(--r5), var(--r4)); }\n/* A finger gets more than is drawn, but never what belongs to the neighbour. */\n.sw::before { content: \"\"; position: absolute; inset: -6px; }\n.acts button::before, .quick::before { content: \"\"; position: absolute; inset: -6px 0; }\nsummary { position: relative; list-style: none; cursor: pointer; }\nsummary::-webkit-details-marker { display: none; }\nsummary::after { margin: 0 3px; transform: rotate(-45deg); transition: transform .16s; }\ndetails[open] > summary::after { transform: rotate(45deg); }\n/* A row with buttons has no room for the arrow at its end: it stands before the name. */\nsummary:has(> .btns:not([hidden]))::after { position: absolute; left: -17px; top: calc(50% - 4px); }\n.rows { padding-left: 14px; }\n\n/* A message is a drawer that is pulled out; the line at its foot is the time it has left. */\n.msg { position: relative; }\n.msg .front { cursor: default; }\n.x { position: relative; display: grid; place-items: center; width: 30px; height: 30px; margin-right: -6px; padding: 0; border: 0; border-radius: 6px; background: none; opacity: .8; }\n.x:hover { opacity: 1; background: #8883; }\n.msg ul { margin: 4px 0 10px; padding: 0; list-style: none; line-height: 1.45; }\n.msg li { position: relative; padding: 3px 0 3px 15px; }\n.msg li::before { content: \"\"; position: absolute; left: 1px; top: 10px; width: 6px; height: 6px; border-radius: 2px; background: var(--ink); }\n.end { padding-bottom: 4px; }\n/* In a low window the notes scroll, and the buttons under them stay in view. */\n@media (max-height: 420px) { .msg ul { max-height: max(3em, calc(var(--room, 100vh) - 160px)); overflow: hidden auto; } }\n.time { position: absolute; left: 8px; right: 8px; bottom: 0; height: 2px; border-radius: 1px; background: var(--ink); transform-origin: left; animation: time var(--left) linear forwards; }\n[data-held] .time { animation-play-state: paused; }\n@keyframes time { to { transform: scaleX(0); } }\n\n/* A low, wide window: the top stays where it is and the drawers unfold beside it, over the window's whole height. */\n.unit[data-low][data-state=open] { width: calc(var(--w, 340px) * 2); height: var(--room); }\n.unit[data-low][data-state=open] .in { flex: 1; display: grid; grid-template: \"menu head\" auto \"menu edge\" auto \"menu card\" auto \"menu msg\" minmax(0, 1fr) / minmax(0, 1fr) var(--w, 340px); }\n.unit[data-low][data-state=open] .scroll { display: contents; }\n.unit[data-low][data-state=open] .head { grid-area: head; justify-self: end; }\n.unit[data-low][data-state=open] .edge { grid-area: edge; }\n.unit[data-low][data-state=open] .f-card { grid-area: card; }\n.unit[data-low][data-state=open] .f-msg { grid-area: msg; overflow: hidden auto; }\n.unit[data-low][data-state=open] .f-menu { grid-area: menu; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; border-right: 1px solid var(--hair); }\n.unit[data-low][data-state=open] .f-menu > div { overflow: visible; }\n\n/* The left edge of the open menu can be pulled. */\n.side { position: absolute; inset: 0 auto 0 0; width: 7px; cursor: ew-resize; touch-action: none; }\n.side::after { content: \"\"; position: absolute; inset: 14px auto 14px 2px; width: 3px; border-radius: 1.5px; }\n.side:hover::after, .side:focus-visible::after { background: var(--ink); }\n.unit .side:focus-visible { outline: none; }\n\n/* For fingers everything is larger. A field with smaller letters than 16px makes an iPad zoom into the page. */\n@media (pointer: coarse) {\n  .unit { --row: 42px; }\n  .unit[data-size=standard] { --row: 46px; }\n  .unit[data-size=mini] { --row: 38px; }\n  .unit :is(input, select) { font-size: 16px; }\n  .unit input.num { width: 76px; }\n  .unit .quick, .acts button { width: 38px; }\n  .acts button::before, .quick::before { inset: 0 0 -12px; }\n  .x { width: 40px; height: 40px; }\n  .sw { width: 46px; height: 28px; }\n  .sw i { width: 20px; height: 20px; }\n  .sw[aria-checked=true] i { transform: translateX(18px); }\n  .side { width: 12px; }\n}\n\n/* A tab on the window's edge that widens into the top of the menu. */\n.unit[data-state=tab]:not([data-msg]) { width: 34px; padding-right: 0; border-radius: 12px 0 0 12px; }\n.unit[data-state=tab]:not([data-msg]) .in { border-radius: 10.5px 0 0 10.5px; }\n.unit[data-state=tab]:not([data-msg]) { --head: 41px; }\n.unit[data-state=tab]:not([data-msg]) .head { padding-left: 3px; }\n.unit[data-state=tab]:not([data-msg]) .mark { width: 27px; height: 27px; }\n.unit[data-state=tab]:not([data-msg]) :is(h2, .swap, .edge) { visibility: hidden; }\n/* A finger moves the closed menu, not the page under it. */\n.unit:not([data-state=open]) .grip { touch-action: none; }\n.unit[data-state=none]:not([data-msg]) { display: none; }\n/* The top alone, as high with progress as without. */\n.unit[data-state=line] { --head: 36px; }\n.unit[data-state=line]:has(> .in > .edge[hidden]) { --head: 41px; }\n.unit[data-state=line] .mark { width: 28px; height: 28px; }\n.unit[data-state=line] .shut b { font-size: calc(var(--font) + 2px); }\n.unit[data-state=line] .acts { width: 0; }\n.unit[data-state=line] .shut .pull { translate: 0 2px; }\n.unit[data-state=line] .quick { height: 20px; }\n.unit[data-state=line] .quick::before { inset: 0 0 -16px; }\n/* One of the site's own menus is open over it. */\n.unit[inert] { opacity: 0; }\n\n/* Nothing moves: what would unfold is there at once, and a message goes without showing the time it has left. */\n.unit[data-still], .unit[data-still] * { transition: none !important; }\n.unit[data-still] .time { display: none; }\n@media (prefers-reduced-motion: reduce) { .unit, .unit * { transition: none !important; } .time { display: none; } }\n@media (forced-colors: active) { .unit, .front, .body, .sw, .btn { border: 1px solid; } .sw[aria-checked=true] { background: Highlight; } .bar > i { background: Highlight; } }";
  return Object.freeze({ create, drawn, icon, ICONS, css });
})();

/* New versions: asks GitHub for the newest release, remembers which news were shown and which version ran last.
   Everything is in the script manager. The request goes without cookies and says nothing about the person. */
const ExpUpdates = (() => {
  const EVERY = 12 * 60 * 60 * 1000, LEASE = 30 * 1000, SHOWN = 20, VERSION = /^\d+\.\d+\.\d+$/;
  // Whether version a came after version b.
  function later(a, b) {
    const [one, other] = [a, b].map(version => String(version).split('.').map(Number)), at = one.findIndex((part, index) => part !== other[index]);
    return at >= 0 && one[at] > other[at];
  }
  // The first section of a release's text: its bullets, and whether the heading says "(quiet)".
  function details(body, version) {
    const [heading = '', ...lines] = (String(body || '').split(/^## +/m)[1] || '').split(/\r?\n/);
    const notes = lines.map(line => line.match(/^\s*[-*]\s+(.+)/)?.[1].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_]/g, '').trim().slice(0, 220)).filter(Boolean).slice(0, 4);
    return { details: notes, quiet: heading.replace(/^v/, '').startsWith(version) && /\(quiet\)\s*$/.test(heading) };
  }
  function create({ id, version, repository, enabled, keep }) {
    const { read, set: write } = keep;
    const cache = `exp:v3:${id}:update-cache`, shown = `exp:v3:${id}:notices-shown`, ran = `exp:v3:${id}:installed-version`;
    const page = `https://github.com/${repository}/releases`, result = (state, name) => ({ state: name, latest: state.latest || '', details: state.details || [], quiet: Boolean(state.quiet), available: Boolean(state.latest && later(state.latest, version)), installUrl: `${page}/latest/download/${id}.user.js` });
    const request = () => new Promise((resolve, reject) => GM_xmlhttpRequest({ method: 'GET', url: `https://api.github.com/repos/${repository}/releases/latest`, anonymous: true, timeout: 10000, headers: { Accept: 'application/vnd.github+json', 'Cache-Control': 'no-cache' },
      onload: answer => answer.status === 200 ? resolve(answer.responseText) : reject(Error('HTTP ' + answer.status)), onerror: () => reject(Error('Network')), ontimeout: () => reject(Error('Timeout')) }));
    async function check(force = false) {
      if (!enabled() && !force) return result({}, 'disabled');
      // The first check of a version starts afresh: what the last one knew was about an older script.
      let state = read(cache, {}); if (state.for !== version) state = { for: version };
      const now = Date.now();
      if (!force && state.busy > now) return result(state, 'checking');
      if (!force && now - (state.at || 0) < EVERY) return result(state, 'known');
      write(cache, { ...state, at: now, busy: now + LEASE });
      try {
        const answer = JSON.parse(await request()), latest = String(answer.tag_name || '').replace(/^v/, ''); if (!VERSION.test(latest)) throw Error('Version');
        state = { for: version, at: Date.now(), latest, ...details(answer.body, latest) }; write(cache, state); return result(state, 'checked');
      } catch { write(cache, { ...state, at: now, busy: 0 }); return result(state, 'failed'); }
    }
    // True the first time a piece of news is claimed, in whichever tab.
    function claim(news) { const list = read(shown, []), had = Array.isArray(list) ? list : []; if (had.includes(news)) return false; write(shown, [...had, news].slice(-SHOWN)); return true; }
    // The version that ran here before this one, once; '' when nothing changed or another tab has said it.
    function installed() { const before = String(read(ran, '') || ''); if (before === version) return ''; write(ran, version); return before && claim('updated:' + version) ? before : ''; }
    return Object.freeze({ check, claim, installed });
  }
  return Object.freeze({ create, details, later });
})();

/* What a person can hand over when something is wrong: a long report for Diagnostics and a short one for GitHub. Both
   stay on this device until they are pasted somewhere. Page text, forms and addresses are left out. */
const ExpReport = (() => {
  const LIMIT = 100, entries = [], hooks = [], startedAt = new Date().toISOString();
  let omitted = 0, recording = false, active = true;
  // The names pages give to sign-in data: inside a text, as the key of a value, or beside a value they log.
  const HEADERS = 'authorization|cookie', SIGN_IN = 'token|passw|passphrase|secret|credential|csrf|session[-_]?id(?!ent)|api[-_]?key';
  const HEADER_TEXT = new RegExp(`((?:${HEADERS})[\\w-]{0,40})[\\\\"'\`]*\\s*[:=]\\s*[^\\n]*`, 'gi');
  const SIGN_IN_TEXT = new RegExp(`((?:${SIGN_IN})[\\w-]{0,40})[\\\\"'\`]*\\s*[:=]\\s*(?!\\[redacted\\])(?:"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|[^\\n]*)`, 'gi');
  const SIGN_IN_NAME = new RegExp(`${HEADERS}|${SIGN_IN}`, 'i');
  // Cut before matching: a page can log any amount of text, and every pattern below runs on it.
  const MATCHED = 4000;
  const namesSignIn = value => typeof value === 'string' && SIGN_IN_NAME.test(value.slice(0, MATCHED));
  const redact = value => String(value).slice(0, MATCHED)
    .replace(/\b(?:https?|wss?|file):\/\/[^\s"<>]+/gi, '[url]')
    .replace(/[\w.+-]{1,64}@[\w-]{1,63}(?:\.[\w-]{1,63}){0,8}\.[a-z]{2,24}/gi, '[email]')
    // What names itself sign-in data goes: a header, which can hold several values, with all that follows on its line,
    // anything else up to the closing quote, or without quotes the same way. A stored text is cleaned again in a report.
    .replace(HEADER_TEXT, '$1=[redacted]')
    .replace(SIGN_IN_TEXT, '$1=[redacted]')
    .replace(/\b(Bearer|Basic|OAuth)\s+\S+/gi, '$1 [redacted]')
    .replace(/\b\d{3}-\d{7}-\d{7}\b/g, '[order-id]')
    .replace(/\b(?:eyJ[\w-]+(?:\.[\w-]+)+|[A-Za-z0-9_-]{40,})\b/g, '[opaque-id]')
    // Twitch's sign-in token (30 lowercase letters and digits) and 32-digit hex device IDs.
    .replace(/\b(?:[a-z0-9]{30}|[a-f0-9]{32})\b/g, '[opaque-id]')
    .slice(0, 2000);
  // Addresses without their https: another host's, a path of the page's own, and a query or fragment by itself.
  const withoutPaths = text => text
    .replace(/(?<![\w:/])\/\/[^\s"'`<>]+/g, '[url]')
    .replace(/(?<![\w/)\]])\.{0,2}\/(?!\/)[^\s"'`<>]+/g, '[path]')
    // A relative one: two slashes or more, or a folder and a file.
    .replace(/(?<![\w./%~+-])[\w.%~+-]+(?:(?:\/[\w.%~+-]+){2}|\/[\w.%~+-]*\.[a-z][a-z0-9]{1,4}\b)[^\s"'`<>]*/gi, '[path]')
    .replace(/[?&#][^\s"'`<>=]{1,60}=[^\s"'`<>]*/g, '[query]');
  // Error messages quote the selectors, JSON and paths they failed on. For messages only (not every report string,
  // and not stacks below their first line): quoted text goes unless it is one identifier such as a property name,
  // page paths and runs of three or more digits go, and the message is capped at 200 characters.
  const cleanErrorMessage = value => withoutPaths(redact(value)
    .replace(/(?<![\w])(["'`])((?:\\.|(?!\1)[^\\])*)\1(?![\w])/g, (match, quote, inner) => /^[A-Za-z_$][\w$]{0,40}$/.test(inner) ? match : quote + '…' + quote))
    .replace(/\d{3,}/g, '#')
    .replace(/\s*\n\s*/g, ' ')
    .slice(0, 200);
  // A stack repeats the message before its frames ("Name: message" in V8). That known header is removed whole,
  // then only lines that look like frames are kept (redacted) under the cleaned message, so the stack cannot carry
  // what the message drops, even when message text resembles a frame.
  const STACK_FRAME = /^\s*at\s|@.*:\d+:\d+\)?\s*$/;
  const cleanErrorStack = (stack, message, name) => {
    if (!stack) return '';
    const label = String(name || 'Error'), text = String(message ?? '');
    const raw = String(stack);
    const first = raw.split('\n')[0];
    // The exact header first: "Name: message", "message", or "Name" alone for an error without a message (V8).
    const head = [`${label}: ${text}`, text, text ? '' : label].find(value => value && raw.startsWith(value + '\n'));
    let frames = [];
    if (head) frames = raw.slice(head.length + 1).split('\n').filter(line => STACK_FRAME.test(line));
    // Frames only (Firefox, Safari): kept, unless the first line is a header in disguise ("Name: …@file:1:2").
    else if (STACK_FRAME.test(first) && first !== label && !first.startsWith(label + ':')) frames = raw.split('\n').filter(line => STACK_FRAME.test(line));
    // Any other header (a stack captured before the message changed) is not trusted: no frames.
    // The script's own lines lie at the address of the extension that runs it, and say where the fault is.
    const cleaned = redact(frames.join('\n')).split('\n').map(line => /-extension:\/\//.test(line) ? line : withoutPaths(line)).join('\n');
    return `${redact(label)}: ${cleanErrorMessage(text)}` + (frames.length ? '\n' + cleaned : '');
  };
  const RESOURCE_INITIATOR_TYPES = new Set(['audio','beacon','css','embed','fetch','font','iframe','img','link','navigation','object','ping','script','track','video','xmlhttprequest','other']);
  const resourceInitiatorType = value => {
    const type = String(value || '').trim().toLowerCase();
    return RESOURCE_INITIATOR_TYPES.has(type) ? type : 'other';
  };
  function clean(value, depth = 0, seen = new WeakSet(), text = redact, logged = false) {
    if (depth > 8) return '[depth limit]';
    if (typeof value === 'string') return text(value);
    if (typeof value === 'bigint') return String(value);
    if (typeof value === 'function' || typeof value === 'symbol') return undefined;
    if (!value || typeof value !== 'object') return value;
    if (value instanceof Node || value === window) return undefined;
    if (seen.has(value)) return '[circular]';
    seen.add(value);
    // In what a page logs or rejects, a value can also stand beside its name: console.log('token', value), { name: 'password', value }.
    const cleanAll = items => {
      const named = logged && items.some(namesSignIn);
      return items.map(item => named && !namesSignIn(item) ? '[redacted]' : clean(item, depth + 1, seen, text, logged));
    };
    try {
      if (value instanceof Error) return { name: redact(value.name), message: cleanErrorMessage(value.message), stack: cleanErrorStack(value.stack || '', value.message, value.name) };
      if (Array.isArray(value)) return cleanAll(value.slice(0, 100));
      const fields = Object.entries(Object.getOwnPropertyDescriptors(value)).slice(0, 150).filter(([key, field]) => 'value' in field
        && !namesSignIn(key) && !/pageText|innerHTML|outerHTML|formValue|matchText|__proto__|constructor|prototype/i.test(key));
      const items = cleanAll(fields.map(([, field]) => field.value)), result = {};
      fields.forEach(([key], index) => {
        const safeKey = text(key);
        if (items[index] !== undefined && safeKey) result[safeKey] = items[index];
      });
      return result;
    } catch { return '[unavailable]'; } finally { seen.delete(value); }
  }
  function record(level, kind, values) {
    if (recording || !active) return;
    recording = true;
    try {
      entries.push({ at: new Date().toISOString(), level, kind, values: clean(values.slice(0, 10), 0, new WeakSet(), value => withoutPaths(redact(value)), /console|rejection/.test(kind)) });
      if (entries.length > LIMIT) { entries.shift(); omitted += 1; }
    } catch {} finally { recording = false; }
  }
  // Something in the product itself went wrong and was caught.
  const failed = (error, where) => record('error', 'product-error', [error instanceof Error ? error : Error(String(error)), { where, code: error?.code }]);
  for (const level of ['debug', 'log', 'info', 'warn', 'error']) {
    try {
      const original = console[level];
      if (typeof original !== 'function') continue;
      const wrapped = function(...args) { record(level, 'console', args); return Reflect.apply(original, this, args); };
      console[level] = wrapped;
      if (console[level] === wrapped) hooks.push({ level, original, wrapped });
    } catch {}
  }
  function resourceErrorDetails(target) {
    const element = target?.tagName || 'unknown';
    const root = target?.getRootNode?.();
    const host = root?.host || null;
    const owned = host?.dataset?.expOwned === '1' || target?.dataset?.expOwned === '1';
    let assetHost = null;
    try {
      const raw = target?.currentSrc || target?.src || target?.href || '';
      assetHost = raw ? new URL(raw, location.href).hostname : null;
    } catch {}
    return {
      element,
      owner: owned ? 'extrapotions' : 'page',
      assetHost,
    };
  }
  const onError = event => record('error', event.target === window ? 'runtime-error' : 'resource-error',
    event.target === window
      ? [event.error || cleanErrorMessage(event.message || ''), { line: event.lineno, column: event.colno }]
      : [resourceErrorDetails(event.target)]);
  const onRejection = event => record('error', 'unhandled-rejection', [event.reason]);
  addEventListener('error', onError, true);
  addEventListener('unhandledrejection', onRejection);

  // Diagnostics: the hardest-to-read text on screen and what covers the page, so a washed-out site can be
  // diagnosed from a copied report. Records colors and element names only, never page text.
  function readabilityScan({limit=25,budget=6000}={}){
    const RGB_RE=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/;
    const colorCache=new Map();
    let context=null;
    const rgba=color=>{
      const key=String(color||'');
      const cached=colorCache.get(key);
      if(cached)return cached;
      const m=RGB_RE.exec(key);
      let out;
      if(m){
        out=[Number(m[1])/255,Number(m[2])/255,Number(m[3])/255,m[4]===undefined?1:Math.max(0,Math.min(1,Number(m[4])))];
      }else{
        if(!context){const canvas=document.createElement('canvas');canvas.width=canvas.height=1;context=canvas.getContext('2d',{willReadFrequently:true});}
        context.clearRect(0,0,1,1);context.fillStyle='#000';context.fillStyle=key;context.fillRect(0,0,1,1);
        out=[...context.getImageData(0,0,1,1).data].map(n=>n/255);
      }
      colorCache.set(key,out);
      return out;
    };
    const channel=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,luminance=c=>.2126*channel(c[0])+.7152*channel(c[1])+.0722*channel(c[2]);
    const up=node=>node.parentElement||node.getRootNode?.().host||null;
    const css=color=>'rgb('+color.slice(0,3).map(v=>Math.round(v*255)).join(', ')+')';
    const name=node=>({tag:node.tagName.toLowerCase(),id:node.id?String(node.id).slice(0,40):'',cls:String(node.className?.baseVal??node.className??'').slice(0,80),host:node.getRootNode?.().host?.tagName.toLowerCase()||''});
    const WHITE=[1,1,1],styleCache=new WeakMap(),backdropCache=new WeakMap();
    const styleOf=node=>{let s=styleCache.get(node);if(!s){s=getComputedStyle(node);styleCache.set(node,s);}return s;};
    const backdrop=node=>{
      const trail=[];
      let base=WHITE,n=node;
      while(n){
        if(backdropCache.has(n)){base=backdropCache.get(n);break;}
        const c=rgba(styleOf(n).backgroundColor);
        trail.push([n,c]);
        if(c[3]>=.99)break;
        n=up(n);
      }
      for(let i=trail.length-1;i>=0;i--){
        const [el,c]=trail[i];
        if(c[3]>0)base=[c[0]*c[3]+base[0]*(1-c[3]),c[1]*c[3]+base[1]*(1-c[3]),c[2]*c[3]+base[2]*(1-c[3])];
        backdropCache.set(el,base);
      }
      return base;
    };
    const isOwned=node=>node.dataset?.expOwned==='1';
    const nodes=[];
    const walk=root=>{
      const stack=[],initial=root.children||[];
      for(let i=initial.length-1;i>=0;i--)stack.push(initial[i]);
      while(stack.length&&nodes.length<budget){
        const node=stack.pop();
        if(isOwned(node))continue;
        nodes.push(node);
        const kids=node.children||[];
        for(let i=kids.length-1;i>=0;i--)stack.push(kids[i]);
        if(node.shadowRoot){
          const shadowKids=node.shadowRoot.children||[];
          for(let i=shadowKids.length-1;i>=0;i--)stack.push(shadowKids[i]);
        }
      }
    };
    walk(document);
    const rows=[];
    for(const node of nodes){
      const text=[...node.childNodes].reduce((sum,child)=>sum+(child.nodeType===3?child.textContent.trim().length:0),0);
      if(!text)continue;
      const box=node.getBoundingClientRect();
      if(!box.width||!box.height||box.bottom<0||box.top>innerHeight*2)continue;
      const style=styleOf(node),fg=rgba(style.color),bg=backdrop(node),mixed=fg.slice(0,3).map((v,i)=>v*fg[3]+bg[i]*(1-fg[3]));
      const a=luminance(mixed),b=luminance(bg);
      rows.push({ratio:Math.round((Math.max(a,b)+.05)/(Math.min(a,b)+.05)*100)/100,...name(node),textLength:text,color:style.color,background:css(bg),opacity:style.opacity,
        ...(style.filter!=='none'?{filter:style.filter}:{})});
    }
    rows.sort((x,y)=>x.ratio-y.ratio);
    const layer=node=>{const style=styleOf(node);return {...name(node),background:style.backgroundColor,opacity:style.opacity,position:style.position,...(style.filter!=='none'?{filter:style.filter}:{}),...(style.backdropFilter&&style.backdropFilter!=='none'?{backdropFilter:style.backdropFilter}:{}),...(style.mixBlendMode!=='normal'?{blend:style.mixBlendMode}:{})};};
    const points=[[.5,.4],[.1,.4],[.5,.85]].map(([x,y])=>{
      const px=Math.round(innerWidth*x),py=Math.round(innerHeight*y);
      const stack=document.elementsFromPoint(px,py).filter(node=>!node.closest('[data-exp-owned="1"]')).slice(0,6).map(layer);
      let root=document,deepest=null;for(let i=0;i<20;i++){const hit=root.elementFromPoint(px,py);if(!hit||hit===deepest)break;deepest=hit;if(!hit.shadowRoot)break;root=hit.shadowRoot;}
      const chain=[];for(let n=deepest;n&&chain.length<10;n=up(n))chain.push(layer(n));
      return {x:px,y:py,stack,chain};
    });
    // Click-through layers (pointer-events:none) never show up at a point, so list large painted layers too.
    const overlays=[];
    for(const node of nodes){
      if(overlays.length>=8)break;
      const style=styleOf(node);if(style.position!=='fixed'&&style.position!=='absolute'&&style.position!=='sticky')continue;
      const box=node.getBoundingClientRect(),area=Math.max(0,Math.min(box.right,innerWidth)-Math.max(box.left,0))*Math.max(0,Math.min(box.bottom,innerHeight)-Math.max(box.top,0));
      if(area<innerWidth*innerHeight*.5)continue;
      const painted=rgba(style.backgroundColor)[3]>0||style.filter!=='none'||(style.backdropFilter&&style.backdropFilter!=='none')||style.mixBlendMode!=='normal';
      if(painted)overlays.push({...layer(node),coverage:Math.round(area/(innerWidth*innerHeight)*100)/100,pointerEvents:style.pointerEvents,zIndex:style.zIndex});
    }
    return {scanned:nodes.length,truncated:nodes.length>=budget,viewport:{width:innerWidth,height:innerHeight},colorScheme:styleOf(document.documentElement).colorScheme,worst:rows.slice(0,limit),overlays,points};
  }
  // options: { id, name, version, own, unit, scan }. scan adds the hardest-to-read text and what covers the page, for the
  // products that change a site's colours.
  function long({ id, name, version, own = {}, unit = null, scan = false }) {
    const count = selector => document.querySelectorAll(selector).length;
    const navigation = performance.getEntriesByType('navigation')[0];
    const resources = performance.getEntriesByType('resource');
    const byType = {};
    for (const entry of resources) {
      const summary = byType[resourceInitiatorType(entry.initiatorType)] ||= { count: 0, durationMs: 0, transferBytes: 0 };
      summary.count++; summary.durationMs += Math.round(entry.duration); summary.transferBytes += entry.transferSize || 0;
    }
    const page = { origin: location.origin, protocol: location.protocol, readyState: document.readyState, contentType: document.contentType, characterSet: document.characterSet, compatibilityMode: document.compatMode, language: document.documentElement?.lang || null, direction: document.documentElement?.dir || 'auto',
      structure: { elements: count('*'), headings: count('h1,h2,h3,h4,h5,h6'), links: count('a[href]'), forms: count('form'), inputs: count('input,select,textarea'), buttons: count('button,[role="button"]'), images: count('img'), videos: count('video'), audio: count('audio'), frames: count('iframe'), scripts: count('script'), stylesheets: document.styleSheets.length },
      layout: { documentWidth: document.documentElement?.scrollWidth || 0, documentHeight: document.documentElement?.scrollHeight || 0, scrollX, scrollY, horizontalOverflow: (document.documentElement?.scrollWidth || 0) > innerWidth },
      preferences: { reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches, darkColorScheme: matchMedia('(prefers-color-scheme: dark)').matches, forcedColors: matchMedia('(forced-colors: active)').matches },
      performance: { navigation: navigation ? { type: navigation.type, durationMs: Math.round(navigation.duration), responseMs: Math.round(navigation.responseEnd), domInteractiveMs: Math.round(navigation.domInteractive), domContentLoadedMs: Math.round(navigation.domContentLoadedEventEnd), loadMs: Math.round(navigation.loadEventEnd), redirectCount: navigation.redirectCount } : null, resources: { count: resources.length, byType }, paint: performance.getEntriesByType('paint').map(e => ({ name: e.name, startMs: Math.round(e.startTime) })) },
      privacy: { pageText: 'excluded', formValues: 'excluded', urlPathsAndQueries: 'excluded', resourceUrls: 'excluded', cookiesAndStorage: 'excluded' } };
    const environment = { hostname: location.hostname, topLevelContext: window.top === window.self, visibility: document.visibilityState, online: navigator.onLine, language: navigator.language, userAgent: navigator.userAgent, viewport: { width: innerWidth, height: innerHeight, pixelRatio: devicePixelRatio } };
    const rect = node => { const box = node.getBoundingClientRect(); return { left: Math.round(box.left), top: Math.round(box.top), width: Math.round(box.width), height: Math.round(box.height) }; };
    let manager = null;
    try { if (typeof GM_info === 'object') manager = { name: GM_info.scriptHandler || null, version: GM_info.version || null, injectInto: GM_info.injectInto || null }; } catch {}
    return { ...clean(own), report: name + ' Diagnostics', product: { id, version }, generatedAt: new Date().toISOString(), manager, page, environment,
      menu: unit ? { state: unit.dataset.state, size: unit.dataset.size, theme: unit.dataset.mode, box: rect(unit) } : null,
      console: { startedAt, limit: LIMIT, omitted, hooks: hooks.map(h => ({ level: h.level, installed: console[h.level] === h.wrapped })), entries: clean(entries) },
      ...(scan ? { readability: (() => { try { return readabilityScan(); } catch (error) { return { error: String(error?.message || error) }; } })() } : {}) };
  }
  const plain=(value,limit=200)=>String(value||'').replace(/https?:\/\/\S+/gi,'[link]').replace(/\S+@\S+/g,'[address]').replace(/\s+/g,' ').trim().slice(0,limit);
  function browserName(agent=''){
    const version=pattern=>(agent.match(pattern)||[])[1];
    const name=version(/Edg\/(\d+)/)?'Edge '+version(/Edg\/(\d+)/):version(/OPR\/(\d+)/)?'Opera '+version(/OPR\/(\d+)/):version(/Firefox\/(\d+)/)?'Firefox '+version(/Firefox\/(\d+)/):version(/Chrome\/(\d+)/)?'Chrome '+version(/Chrome\/(\d+)/):version(/Version\/(\d+)[^ ]* Safari/)?'Safari '+version(/Version\/(\d+)[^ ]* Safari/):'Unknown browser';
    const os=/Windows/.test(agent)?'Windows':/Android/.test(agent)?'Android':/iPhone|iPad/.test(agent)?'iOS':/Mac OS X/.test(agent)?'macOS':/CrOS/.test(agent)?'ChromeOS':/Linux/.test(agent)?'Linux':'Unknown OS';
    return name+' · '+os;
  }
  // The minimum to look into a problem, short enough to be read before it is pasted. changed: the settings that differ
  // from the defaults.
  function short(report, { name, status, changed } = {}) {
    const lines = [], add = (label, value) => { if (value) lines.push('- ' + label + ': ' + value); }, env = report.environment || {};
    add('Product', name + ' ' + report.product.version); add('Status', [plain(status?.value), plain(status?.reason)].filter(Boolean).join(' - '));
    add('Userscript manager', report.manager?.name ? plain(report.manager.name + ' ' + (report.manager.version || ''), 60) : '');
    add('Browser', env.userAgent ? browserName(env.userAgent) : ''); add('Site', plain(env.hostname, 100));
    if (env.viewport) add('Window', env.viewport.width + '×' + env.viewport.height + ' @' + env.viewport.pixelRatio + 'x');
    if (changed) add('Changed settings', Object.entries(changed).slice(0, 25).map(([key, value]) => key + ': ' + plain(JSON.stringify(value), 60)).join(', ') || 'none');
    // A recorded message is a list of values: texts, and errors with a name and a message.
    const said = entry => (entry.values || []).map(value => typeof value === 'string' ? value : value?.message ? [value.name, value.message].filter(Boolean).join(': ') : '').filter(Boolean).join(' ');
    const errors = (report.console?.entries || []).filter(entry => /error|warn/.test(entry.level)).map(said).filter(Boolean).slice(-5);
    if (errors.length) lines.push('- Recent errors:', ...errors.map(error => '  - ' + plain(error, 200)));
    const recent = (Array.isArray(report.activity) ? report.activity : []).filter(entry => entry?.message).slice(-5);
    if (recent.length) lines.push('- Recent activity:', ...recent.map(entry => '  - ' + new Date(entry.at).toLocaleTimeString() + ' · ' + plain(entry.message, 120)));
    return lines.join('\n');
  }
  // The address of GitHub's form says only the product and its version.
  function issueUrl({ name, version, repository, copied }) {
    const body = 'Product: ' + name + ' v' + version + '\n\nWhat happened?\n\nSteps to reproduce\n1. \n\nExpected behavior\n\nActual behavior\n\n' + (copied ? 'Report\n(It is on your clipboard. Paste it here and remove what you do not want to share.)\n' : 'Browser and userscript manager\n\n');
    return 'https://github.com/' + repository + '/issues/new?title=' + encodeURIComponent('[' + name + ' ' + version + '] Issue') + '&body=' + encodeURIComponent(body);
  }
  function dispose() {
    active = false;
    for (const { level, original, wrapped } of hooks) if (console[level] === wrapped) console[level] = original;
    removeEventListener('error', onError, true); removeEventListener('unhandledrejection', onRejection);
  }
  return Object.freeze({ long, short, issueUrl, failed, dispose, cleanErrorMessage, cleanErrorStack });
})();

/* Puts a product's menu on a page: its host on top of it, its place and look, the rows every product has (Look and
   System) and its messages. What the menu remembers about itself is in the script manager, where a site can't read it.

   ExpProduct.mount({ id, name, version, mark, repository, support, notes, keep, shortcut,
     loud,                           the newest version that was not marked quiet: only news of that kind is told after an update
     settings(), change(patch),      the product's settings: uiTheme, siteColors, reduceMotion, updateNotifications, marks, …
     describe(),                     { title, sub, percent, card, status: { value, tone, buttons }, drawers, look(), system() }
     closed(),                       which closed form: tab, card, line or none
     spot(state, width),             a place of the product's own for a menu that is this wide while it is closed, or null for the one
                                     on the window's edge: { top, right or left, width or room, at }: exactly this wide, or at
                                     most; at names what it sits on, and it glides when that changes
     placed(state, height),          told how high it is there
     keepClear(),                    boxes of the site's own controls that the closed menu on the window's edge stays off
     siteTheme,                      false where the product does not colour the site
     idle(),                         how long an open menu nobody touches stays, in milliseconds (0: until it is closed)
     report(), changed(), scan,      facts for Diagnostics; settings that differ from the defaults; see ExpReport.long
     ready(),                        whether the settings are the person's own yet; until then no update check
     transfer: { name, write(), read(value) },
     sync,                           see ExpSync.create
     resetting()                     what else to clear at a Reset, before the page loads again }) */
const ExpProduct = (() => {
  const WIDTH = Object.freeze({ compact: 304, standard: 324, mini: 252 }), EDGE = 8, TAB = { width: 34, height: 44 }, ARM_MS = 4000, TOLD_MS = 2000, IDLE_MS = 15000, READ_MS = 30000, LARGEST = 200e6, WIDEST = 720, PAGE_ROOM = 160, LOW = 420, STAYS = 400, GLIDE_MS = 300, HOLD_MS = 2000;
  const MODES = [['system', 'System'], ['light', 'Light'], ['dark', 'Dark']], SIZES = [['compact', 'Compact'], ['standard', 'Standard'], ['mini', 'Mini']];

  // Size, width, the tab's place on the edge and the last drawer. Up to 4.x they were in every site's own storage: they
  // move here once, and what is left there is deleted as soon as they are saved. What can't be read there is tried again
  // on the next page: until then only what the person has chosen is saved. After a Reset nothing older is taken any more.
  function memory(id, keep) {
    const key = `exp:v3:${id}:menu`, old = name => { try { return keep.resets ? null : localStorage.getItem(name); } catch { closed = true; return null; } };
    let value = keep.read(key, null), closed = false, moved = true, chosen = value?.later ? value : { later: true };
    const save = () => keep.set(key, closed ? chosen : value);
    if (!value || typeof value !== 'object' || value.later) {
      const size = old('exp:suite:menu-size'); value = { size: Object.hasOwn(WIDTH, size) ? size : 'compact', width: Number(old('exp:suite:menu-width')) || 0, drawer: '' };
      const delta = Number(old('exp:v3:launcher-grid-delta')); if (delta) value.top = Math.max(0, Math.min(1, (innerHeight - 60 + delta) / innerHeight)); value = { ...value, ...chosen }; delete value.later; moved = !closed && save();
    }
    if (moved) for (const name of ['exp:suite:menu-size', 'exp:suite:menu-width', 'exp:suite:menu-tab:' + id, 'exp:v3:launcher-order', 'exp:v3:launcher-grid-delta', `exp:v3:${id}:update-cache`]) try { localStorage.removeItem(name); } catch {}
    return Object.freeze({ get: name => value[name], set(name, next) { if (value[name] === next) return; value = { ...value, [name]: next }; chosen = { ...chosen, [name]: next }; save(); } });
  }

  // Sites take foreign elements out, hide them or build their page anew. The menu's comes back each time, in the top layer.
  function hold(host) {
    const root = document.documentElement, attributes = ['hidden', 'inert', 'aria-hidden', 'popover']; host.dataset.expOwned = '1';
    function ensure() {
      if (host.parentNode !== root) root.append(host);
      for (const name of attributes.slice(0, 3)) host.removeAttribute(name);
      if (host.getAttribute('popover') !== 'manual') host.setAttribute('popover', 'manual');
      try { if (!host.matches(':popover-open')) host.showPopover(); } catch {}
    }
    const soon = () => queueMicrotask(ensure), own = new MutationObserver(soon), page = new MutationObserver(() => { if (host.parentNode !== root) soon(); }), timer = setInterval(ensure, HOLD_MS);
    ensure(); own.observe(host, { attributes: true, attributeFilter: attributes }); page.observe(root, { childList: true }); host.addEventListener('toggle', soon);
    return () => { own.disconnect(); page.disconnect(); clearInterval(timer); host.removeEventListener('toggle', soon); };
  }

  function mount(options) {
    const { id, name, version, sync, keep = ExpKeep.open(options.id) } = options, kept = memory(id, keep), host = document.createElement('div'), root = host.attachShadow({ mode: 'open' });
    const dark = matchMedia('(prefers-color-scheme: dark)'), told = new Map(), cleanups = [];
    let shows = false, armed = 0, resetting = false, frame = 0, gone = false, update = null, refused = false, shift = 0, drag = null, idle = 0, pull = null, spot = null, was = '', glide = 0;
    const on = (node, type, run, how) => { node.addEventListener(type, run, how); cleanups.push(() => node.removeEventListener(type, run, how)); };
    host.id = `exp-${id}-root`;
    // A button, known by its label or an id of its own, says for two seconds what came of it; then it has its name again.
    const tell = (button, text) => { told.set(button, text); menu.update(); setTimeout(() => { if (told.get(button) === text) { told.delete(button); if (!gone) menu.update(); } }, TOLD_MS); };
    const button = (label, press, rest = {}) => ({ id: `${id}-${label.toLowerCase().replace(/\W+/g, '-')}`, press, ...rest, label: told.get(rest.id || label) || label });
    const releaseUrl = `https://github.com/${options.repository}/releases`;

    // Look and System: the same rows in the same order everywhere, the product's own after them.
    const look = own => { const now = options.settings(); return [
      { kind: 'pick', id: 'ui-theme', label: 'Menu Theme', options: MODES, value: now.uiTheme, set: uiTheme => options.change({ uiTheme }) },
      options.siteTheme !== false && { kind: 'pick', id: 'site-colors', label: 'Site Theme', options: MODES, value: now.siteColors, set: siteColors => options.change({ siteColors }) },
      { kind: 'pick', id: 'menu-size', label: 'Menu Size', options: kept.get('width') ? [['custom', 'Custom'], ...SIZES] : SIZES, value: kept.get('width') ? 'custom' : kept.get('size'), set: size => { if (size !== 'custom') { kept.set('size', size); kept.set('width', 0); } } },
      { kind: 'switch', id: 'reduce-motion', label: 'Reduce Motion', on: now.reduceMotion, set: reduceMotion => options.change({ reduceMotion }) },
      { kind: 'gap' }, ...(own.look?.() || [])]; };
    const system = own => { const now = options.settings(), status = own.status || {}; return [
      keep.outdated() ? { kind: 'line', id: 'status', label: 'Status', sub: wasReset, value: 'Needs Attention', tone: 'bad', buttons: [reload] }
        : { kind: 'line', id: 'status', label: 'Status', sub: status.reason, value: status.value, tone: status.tone, buttons: status.buttons },
      ...(sync ? [shared()] : []), ...(own.system?.() || []),
      { kind: 'switch', id: 'update-notifications', label: 'Update Notifications', on: now.updateNotifications, set: updateNotifications => { options.change({ updateNotifications }); if (updateNotifications) check(true); } },
      { kind: 'gap' },
      ...(options.transfer ? [{ kind: 'line', label: 'Settings Transfer', buttons: [button('Export', () => save('Export', options.transfer.name, options.transfer.write)), button('Import', () => load('settings', async value => await options.transfer.read(value) !== false && tell('Import', 'Imported')))] }] : []),
      { kind: 'line', label: 'Diagnostics', buttons: [button(shows ? 'Hide' : 'Show', () => { shows = !shows; }), button('Copy', () => { copy('Copy', () => JSON.stringify(report(), null, 2)); sync?.report(true); })] },
      ...(shows ? [{ kind: 'text', id: 'diagnostics', value: JSON.stringify(report(), null, 2) }] : []),
      { kind: 'wide', id: 'report', buttons: [button('Report a Problem', complain)] },
      { kind: 'wide', id: 'reset', buttons: [button(resetting ? 'Resetting…' : armed ? 'Tap Again to Reset' : 'Reset All Settings', reset, { id: `${id}-reset`, tone: 'danger', disabled: resetting })] }]; };
    // Closed until somebody wants it. A file does the same for devices without a service.
    const shared = () => { const { value, tone, sub } = sync.status, saved = `${id}-sync-export`, merged = `${id}-sync-merge`; return { kind: 'more', id: 'sync', label: 'Sync', sub, value, tone, rows: () => [
      { kind: 'field', id: 'sync-address', label: 'Address', placeholder: 'https://', value: sync.address, set: sync.use },
      { kind: 'field', id: 'sync-device', label: 'Device', placeholder: sync.kindOfDevice, value: sync.chosen, set: sync.call }, ...sync.rows(),
      { kind: 'line', id: 'sync-file', label: 'Sync File', buttons: [button('Export', () => save(saved, `${id}-sync.json`, sync.write), { id: saved }), button('Merge', () => load('sync', value => tell(merged, sync.read(value) ? 'Merged' : 'Nothing New')), { id: merged })] }] }; };
    const describe = state => { const own = options.describe(state); return { ...own, drawers: [...own.drawers, { id: 'look', name: 'Look', icon: 'pen', rows: () => look(own) }, { id: 'system', name: 'System', icon: 'gear', rows: () => system(own) }] }; };

    const report = () => ExpReport.long({ id, name, version, unit, own: options.report?.(), scan: options.scan });
    async function copy(label, text) { try { await navigator.clipboard.writeText(text()); tell(label, 'Copied'); return true; } catch { tell(label, 'Copy Failed'); return false; } }
    // GitHub's form gets the product and its version; the short report goes to the clipboard, to be read and pasted.
    async function complain() {
      let copied = false; try { await navigator.clipboard.writeText(ExpReport.short(report(), { name, status: options.describe().status, changed: options.changed?.() })); copied = true; } catch {}
      visit(ExpReport.issueUrl({ name, version, repository: options.repository, copied }));
    }
    function visit(href) { const link = document.createElement('a'); Object.assign(link, { href, target: '_blank', rel: 'noopener noreferrer' }); link.click(); }
    const failed = (title, reason) => menu.say({ kind: 'note', title, notes: [reason] });
    function save(key, file, write) {
      let data; try { data = JSON.stringify(write(), null, 2); } catch (error) { return failed('Not Exported', String(error.message)); }
      const link = document.createElement('a'), url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      Object.assign(link, { href: url, download: file }); link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); tell(key, 'Saved');
    }
    function load(kind, read) {
      const input = document.createElement('input'); Object.assign(input, { type: 'file', accept: '.json,application/json' });
      input.addEventListener('change', async () => {
        try { const file = input.files[0]; if (!file) return; if (file.size > LARGEST) throw Error(`The file is larger than ${LARGEST / 1e6} MB.`); await read(JSON.parse(await file.text())); }
        catch (error) { failed(kind === 'sync' ? 'Not Merged' : 'Not Imported', error instanceof SyntaxError ? `This is not a ${kind} file.` : String(error.message)); }
      });
      input.click();
    }
    // The first tap arms it, the second within four seconds resets.
    async function reset() {
      if (!armed) { armed = setTimeout(() => { armed = 0; if (!gone) menu.update(); }, ARM_MS); return; }
      clearTimeout(armed); armed = 0; resetting = true;
      try { refused = true; keep.reset(); await options.resetting?.(); location.reload(); }
      catch { resetting = refused = false; menu.say({ kind: 'note', title: 'Reset Did Not Complete', notes: ['The script manager kept something. Try again.'] }); }
    }

    // Another tab has reset the product: said once, when this page first wants to save something.
    const wasReset = keep.unread ? 'Saved settings could not be read. Reload this page to save again.' : `${name} was reset. Reload this page to save again.`, reload = { id: `${id}-reload`, label: 'Reload', tone: 'main', press: () => location.reload() };
    keep.onRefused(() => { if (refused || gone) return; refused = true; menu.say({ kind: 'note', title: keep.unread ? 'Not Saved' : `${name} Was Reset`, notes: ['Reload this page to save again.'], stay: true, buttons: [reload] }); });

    // Messages: after an update, for a new version, and the changelog on request.
    const versionNote = (kind, title, of, notes, buttons = []) => menu.say({ kind, title, version: 'v' + of, notes, stay: kind === 'changelog', buttons: [button('GitHub Release', () => visit(`${releaseUrl}/tag/v${of}`)), ...buttons] });
    const changelog = () => { if (menu.message?.kind === 'changelog') return menu.dismiss(); menu.open(); versionNote('changelog', 'Changelog', version, options.notes); };
    const updates = ExpUpdates.create({ id, version, repository: options.repository, keep, enabled: () => (options.ready?.() ?? true) && options.settings().updateNotifications });
    async function check(force = false) {
      const found = await updates.check(force); if (gone) return found;
      update = found.available ? found : null; if (update) host.dataset.expUpdate = '1'; else delete host.dataset.expUpdate; menu.update();
      if (update && !found.quiet && (force || updates.claim('available:' + found.latest))) versionNote('available', `${name} ${found.latest} Is Ready`, found.latest, found.details, [button('Install Update', () => { visit(found.installUrl); options.installing?.(found.latest); }, { tone: 'main' })]);
      if (force && found.state === 'failed') menu.say({ kind: 'note', title: 'Update Check Failed', notes: ['GitHub did not answer. The next check comes by itself.'], ms: 8000 });
      return found;
    }

    const menu = ExpMenu.create({ name, mark: options.mark, describe, closed: options.closed, place, drawer: kept.get('drawer'), onDrawer: drawer => kept.set('drawer', drawer), onState: state => { used(); if (state === 'open') raise(); options.onState?.(state); },
      actions: [...(options.support ? [{ icon: 'heart', label: 'Support ' + name, press: () => visit(options.support) }] : []), { icon: 'notes', label: 'Changelog', press: changelog }] });
    const unit = menu.element; unit.dataset.product = id;

    // The open menu can be made wider at its left edge, by hand or with the arrow keys, Home and End. A double click or a
    // Menu Size sets it back.
    const side = document.createElement('div'), preset = () => WIDTH[kept.get('size')] || WIDTH.compact, widest = () => Math.min(WIDEST, innerWidth - PAGE_ROOM);
    const fit = width => Math.round(Math.max(WIDTH.mini, Math.min(Math.max(preset(), widest()), width))), wide = () => { const chosen = pull?.to || kept.get('width'); return chosen && fit(chosen); }, widen = width => { kept.set('width', width && fit(width)); menu.update(); };
    side.className = 'side'; side.tabIndex = 0; for (const [key, value] of [['role', 'separator'], ['aria-orientation', 'vertical'], ['aria-label', 'Menu Width'], ['aria-valuemin', WIDTH.mini], ['aria-valuemax', WIDEST]]) side.setAttribute(key, value);
    unit.append(side);
    on(side, 'pointerdown', event => { if (event.button !== 0) return; event.preventDefault(); try { side.setPointerCapture(event.pointerId); } catch {} pull = { from: event.clientX, width: wide() || preset(), to: 0 }; });
    on(side, 'pointermove', event => { if (pull) { pull.to = pull.width + pull.from - event.clientX; layout(); } });
    for (const type of ['pointerup', 'pointercancel']) on(side, type, () => { if (!pull) return; const { to } = pull; pull = null; if (to) widen(to); else layout(); });
    on(side, 'dblclick', () => widen(0));
    on(side, 'keydown', event => { const now = wide() || preset(), next = { ArrowLeft: now + 16, ArrowRight: now - 16, Home: WIDTH.mini, End: WIDEST }[event.key]; if (next) { event.preventDefault(); widen(next); } });
    // Whatever layer the site has opened since, the menu comes on top when it opens.
    function raise() { try { if (host.matches(':popover-open')) host.hidePopover(); host.showPopover(); } catch {} }

    // On the window's edge the closed menu keeps its height, clear of the site's own buttons, and can be moved. The open one
    // starts there and moves up only as far as it must to fit. In a place of the product's own it stays as long as it has
    // STAYS below it.
    const isTab = () => unit.dataset.state === 'tab' && !unit.hasAttribute('data-msg'), closedHeight = () => isTab() ? TAB.height : menu.height();
    const savedTop = () => Math.max(EDGE, Math.min(innerHeight - closedHeight() - EDGE, Math.round(drag?.to ?? (kept.get('top') ?? .2) * innerHeight))), edgeTop = () => savedTop() + shift;
    const move = to => { kept.set('top', Math.max(0, Math.min(1, to / innerHeight))); shift = 0; clear(); layout(); };
    function clear() {
      if (drag || menu.isOpen || spot) return false;
      const tab = unit.dataset.state === 'tab', right = document.documentElement.clientWidth - (tab ? 0 : EDGE), left = right - (tab ? TAB.width : parseFloat(unit.style.getPropertyValue('--w'))), top = savedTop();
      const next = ExpPlace.shift({ left, right, top, bottom: top + (tab ? TAB.height : menu.height()) }, host, options.keepClear?.());
      if (next === shift) return false; shift = next; place(unit, unit.dataset.state); return true;
    }
    function place(node, state) {
      const now = options.settings(), open = state === 'open', message = node.hasAttribute('data-msg');
      const closed = Math.min(innerWidth - 2 * EDGE, preset()); spot = options.spot?.(state, closed) || null;
      const room = spot?.room ?? innerWidth - 2 * EDGE, low = menu.hasCard && innerHeight < LOW && room >= (spot?.width || closed) * 2, whole = low && open;
      const width = spot?.width || Math.min(whole ? Math.floor(room / 2) : room, open && wide() || closed), form = state + message + (spot?.at || '');
      const set = (name, value) => { if (node.style.getPropertyValue(name) !== value) node.style.setProperty(name, value); }, mark = (name, value) => { if (node.dataset[name] !== value) node.dataset[name] = value; };
      mark('mode', now.uiTheme === 'light' || now.uiTheme === 'dark' ? now.uiTheme : dark.matches ? 'dark' : 'light'); mark('size', kept.get('size')); node.toggleAttribute('data-still', now.reduceMotion === true); node.toggleAttribute('data-marks', now.marks === true);
      const moved = Boolean(was) && was !== form; was = form; if (moved) { node.dataset.moves = ''; clearTimeout(glide); glide = setTimeout(() => delete node.dataset.moves, GLIDE_MS); }
      set('--w', width + 'px'); node.toggleAttribute('data-low', low);
      side.hidden = !open || low || Boolean(spot?.width) || Math.min(widest(), room) <= preset(); if (side.getAttribute('aria-valuenow') !== String(width)) side.setAttribute('aria-valuenow', width);
      const high = isTab() ? TAB.height : menu.height(), from = spot ? spot.top : edgeTop(), needs = whole ? innerHeight : spot ? Math.min(high, STAYS) : high;
      const top = Math.max(Math.min(from, EDGE), Math.min(from, innerHeight - EDGE - needs)), wideOut = whole ? width * 2 : width;
      const right = spot ? spot.right ?? innerWidth - spot.left - wideOut : isTab() ? 0 : EDGE, exact = !spot || spot.width && !whole;
      set('--room', innerHeight - EDGE - top + 'px'); set('top', top + 'px'); set('right', (exact ? right : Math.max(EDGE, Math.min(right, innerWidth - EDGE - wideOut))) + 'px');
      if (spot && !open && !message) options.placed?.(state, high);
      return moved;
    }
    // An open menu nobody touches closes by itself, not before there was time to read a message in it.
    function used() { clearTimeout(idle); const after = options.idle?.() ?? IDLE_MS; if (menu.isOpen && after) idle = setTimeout(() => menu.close(), menu.message ? Math.max(after, READ_MS) : after); }
    const layout = () => { if (!frame && !gone) frame = requestAnimationFrame(() => { frame = 0; menu.settle(); }); };
    // A constructed sheet also works where a site's rules forbid style elements. Where the browser doesn't take one, an element.
    try { const sheet = new CSSStyleSheet(); sheet.replaceSync(ExpMenu.css); root.adoptedStyleSheets = [sheet]; } catch {}
    root.append(unit); document.documentElement.append(host);
    if (getComputedStyle(unit).position !== 'fixed') { const style = document.createElement('style'); style.textContent = ExpMenu.css; root.prepend(style); }
    cleanups.push(hold(host));
    on(window, 'resize', layout); on(dark, 'change', layout);
    // A press outside closes the menu. It reaches the page as well: nothing is taken away from the site.
    on(document, 'pointerdown', event => { if (menu.isOpen && !event.composedPath().includes(host)) menu.close(); }, true);
    if (options.shortcut) on(window, 'keydown', event => { if (event.altKey && event.shiftKey && !event.repeat && event.key.toLowerCase() === options.shortcut) { event.preventDefault(); menu.toggle(); } });
    for (const type of ['pointerdown', 'click', 'wheel', 'keydown', 'input', 'change']) on(unit, type, used, { passive: true });
    // On the window's edge the closed menu can be moved along it, by hand or with Alt and the arrow keys.
    on(unit, 'pointerdown', event => { if (!menu.isOpen && !spot && event.button === 0 && event.target.closest('.grip')) drag = { from: event.clientY, top: edgeTop(), to: 0 }; });
    on(window, 'pointermove', event => { if (!drag || !drag.to && Math.abs(event.clientY - drag.from) < 5) return; drag.to = Math.max(1, drag.top + event.clientY - drag.from); shift = 0; layout(); }, true);
    for (const type of ['pointerup', 'pointercancel']) on(window, type, () => {
      if (!drag) return; const { to } = drag; drag = null; if (!to) return;
      move(to); unit.dataset.moved = ''; setTimeout(() => delete unit.dataset.moved, 0);
    }, true);
    on(unit, 'click', event => { if (unit.hasAttribute('data-moved')) { event.stopPropagation(); event.preventDefault(); } }, true);
    on(unit, 'keydown', event => { const by = { ArrowUp: -16, ArrowDown: 16 }[event.key]; if (!by || !event.altKey || menu.isOpen || spot) return; event.preventDefault(); move(edgeTop() + by); });
    cleanups.push(ExpPlace.watch(clear));

    menu.update(); clear();
    const before = updates.installed();
    if (before && options.settings().updateNotifications && ExpUpdates.later(options.loud || version, before)) versionNote('updated', `${name} Updated`, version, options.notes);
    check(); sync?.start({ report, changed: () => { if (!gone) menu.update(); } });
    return Object.freeze({ host, root, menu, layout, button, tell, changelog, check, open: menu.open, close: () => menu.close(), update: menu.update, get newer() { return update; },
      destroy() { gone = true; sync?.stop(); cancelAnimationFrame(frame); for (const timer of [armed, idle, glide]) clearTimeout(timer); for (const undo of cleanups.splice(0)) undo(); host.remove(); } });
  }
  return Object.freeze({ mount });
})();

// WARD's settings: one record in the script manager for all stores. Every tab works on its own copy, and a change is made
// to the newest saved one, so two tabs don't undo each other.
EXP.Settings = (() => {
  const PREFIX = 'exp:v3:ward', KEY = `${PREFIX}:settings`, SCHEMA = 1, PAGE_COPY_MAX = 64 * 1024;
  const defaults = Object.freeze({
    schema: SCHEMA,
    enabled: true,
    retailers: Object.freeze({ amazon: true, walmart: true, ebay: true, etsy: true, target: true, bestbuy: true, shopify: true }),
    protectionLevel: 'balanced',
    contentAction: 'automatic',
    confidencePolicy: 'confirmed-supported',
    defaultAction: 'collapse',
    safeMode: false,
    autoClipCoupons: true,
    compactSearch: false,
    siteColors: 'system',
    recommendationCleanup: true,
    sellerClarity: true,
    sellerClaritySearch: true,
    sellerClarityAlways: false,
    trustedBrands: [],
    disabledHosts: [],
    reducedMotion: 'system',
    nonColorIndicators: true,
    updateNotifications: true,
    uiTheme: 'system',
    menuAutoClose: true,
    categories: {},
    pageExceptions: [],
    patterns: {}
  });
  const CHOICES = { protectionLevel: ['essential', 'balanced', 'custom'], contentAction: ['automatic', 'hide', 'dim'], confidencePolicy: ['confirmed', 'confirmed-supported'], defaultAction: ['hide', 'dim', 'collapse', 'annotate', 'allow'], reducedMotion: ['system', 'reduce'], uiTheme: ['light', 'dark', 'system'], siteColors: ['light', 'dark', 'system'] };
  const PATTERN = /^[a-z][a-z0-9.-]+$/, copy = ExpKeep.copy, keep = ExpKeep.open('ward'), listeners = new Set();
  const plain = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  // fault: '' or why the settings on this page are not the saved ones: 'unread' (nothing is saved then) or 'unsaved'.
  // owed: they were damaged, and Sync has not forgotten yet what it knew of them. What is saved then would count as chosen, on every device.
  let state = copy(defaults), fault = '', owed = false;
  const save = () => { if (owed && !ExpSync.forget(keep, 'ward')) return false; owed = false; return keep.set(KEY, state); };
  const asleep = () => ({ ...copy(defaults), safeMode: true }), aside = () => keep.names(`${PREFIX}:recovery:`).map(name => keep.read(name));

  function validate(candidate) {
    if (!plain(candidate)) throw Error('Settings must be an object.');
    const next = copy(defaults), list = (value, test, most) => Array.isArray(value) ? [...new Set(value.filter(item => typeof item === 'string').filter(test))].slice(-most) : [];
    for (const [name, value] of Object.entries(defaults)) if (typeof value === 'boolean' && typeof candidate[name] === 'boolean') next[name] = candidate[name];
    for (const [name, values] of Object.entries(CHOICES)) if (values.includes(candidate[name])) next[name] = candidate[name];
    // One switch per store. The earlier single amazonEnabled setting migrates into it.
    if (typeof candidate.amazonEnabled === 'boolean') next.retailers.amazon = candidate.amazonEnabled;
    if (plain(candidate.retailers)) for (const store of Object.keys(next.retailers)) if (typeof candidate.retailers[store] === 'boolean') next.retailers[store] = candidate.retailers[store];
    for (const field of ['categories', 'patterns']) if (plain(candidate[field])) next[field] = Object.fromEntries(Object.entries(candidate[field]).filter(([id, value]) => PATTERN.test(id) && ['inherit', 'on', 'off'].includes(value)));
    if (Array.isArray(candidate.pageExceptions)) next.pageExceptions = candidate.pageExceptions.filter(item => item && typeof item.path === 'string' && item.path.length <= 500 && typeof item.patternId === 'string' && PATTERN.test(item.patternId)).slice(0, 200).map(({ path, patternId }) => ({ path, patternId }));
    next.trustedBrands = list(candidate.trustedBrands, brand => /^[a-z0-9]{1,60}$/.test(brand), 200);
    // Shopify stores WARD is switched off on, one by one, with or without "www.".
    next.disabledHosts = list(Array.isArray(candidate.disabledHosts) ? candidate.disabledHosts.map(host => typeof host === 'string' ? host.replace(/^www\./, '') : host) : [], host => host.length <= 253 && /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host), 200);
    return next;
  }

  // Settings an older WARD kept in the page's own storage, where the store can read them. Only the named stores can hold
  // some; anywhere else that storage belongs to the page. They count when the script manager has none and WARD was never
  // reset, and are then removed.
  function pageCopy() { if (!EXP.storeHost) return null; try { const text = localStorage.getItem(KEY); return typeof text === 'string' && text.length <= PAGE_COPY_MAX ? text : null; } catch { return null; } }
  function load() {
    let saved; fault = '';
    const known = keep.unread ? null : keep.sure(() => [keep.read(KEY)]); if (!known) { fault = 'unread'; state = asleep(); return snapshot(); }
    [saved] = known; if (saved === undefined && keep.names(KEY).includes(KEY)) saved = null;
    const old = pageCopy(), taken = saved === undefined && old !== null && !keep.resets;
    if (taken) try { saved = JSON.parse(old); } catch { saved = old; }
    if (saved === undefined) state = copy(defaults);
    else if (plain(saved)) { state = validate(saved); if (taken && !keep.set(KEY, state)) fault = 'unsaved'; }
    // Not settings at all: kept as they are under a name of their own. Nobody knows what was chosen, so WARD changes nothing until
    // somebody says so, and on other devices nothing either.
    else { state = asleep(); owed = true; if (!keep.set(`${PREFIX}:recovery:${Date.now()}`, saved)) fault = 'unread'; else if (!save()) fault = 'unsaved'; }
    if (old !== null && !fault) try { localStorage.removeItem(KEY); } catch {}
    // Up to 3.14 a copy of them was put aside for each store. Nothing reads those.
    for (const name of keep.names(`${PREFIX}:page-settings-backup:`)) keep.remove(name);
    return snapshot();
  }
  const snapshot = () => copy(state);
  function tell(reason) { for (const listener of listeners) listener(snapshot(), reason); return snapshot(); }
  function replace(value, reason = 'replace') {
    if (fault === 'unread') return snapshot();
    state = validate(value); fault = save() ? '' : 'unsaved'; return tell(reason);
  }
  // The newest saved settings; this tab's own while they could not be saved.
  function newest() { if (fault) return state; try { return validate(keep.read(KEY, state)); } catch { keep.missed(); return state; } }
  // patch: what changes, or a function that makes it from the newest settings.
  function update(patch, reason = 'update') { const now = newest(); return replace({ ...now, ...(typeof patch === 'function' ? patch(copy(now)) : patch) }, reason); }
  // Takes over what another tab has saved since.
  function follow() { const now = newest(); if (JSON.stringify(now) === JSON.stringify(state)) return; state = now; tell('other-tab'); }

  // For reports: brands and addresses are only counted.
  function diagnosticSnapshot(value = snapshot()) {
    const { trustedBrands, pageExceptions, disabledHosts, ...settings } = value;
    return { ...settings, trustedBrandCount: trustedBrands.length, pageExceptionCount: pageExceptions.length, disabledHostCount: disabledHosts.length };
  }
  function changed() {
    const now = diagnosticSnapshot(), before = diagnosticSnapshot(copy(defaults));
    return Object.fromEntries(Object.entries(now).filter(([name, value]) => JSON.stringify(value) !== JSON.stringify(before[name])));
  }
  const exportData = () => { const damaged = aside(); return { product: 'ward', generation: 3, schema: SCHEMA, settings: snapshot(), ...(damaged.length ? { damaged } : {}) }; };
  function prepareImport(file) { if (!file || file.product !== 'ward' || file.generation !== 3 || file.schema !== SCHEMA) throw Error('This is not a WARD settings file.'); return validate(file.settings); }
  return Object.freeze({ PREFIX, SCHEMA, KEY, defaults, keep, validate, load, snapshot, replace, update, follow, diagnosticSnapshot, changed, exportData, prepareImport, get fault() { return fault; }, get damaged() { return aside().length > 0; }, retry() { keep.read(KEY); return replace(state, 'retry'); }, subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); } });
})();

EXP.Patterns = (() => {
  const definitions = [
    { id: 'upsell.membership.prime', category: 'upsell', label: 'Prime Membership Promotion', plural: 'Prime Upsells', defaultAction: 'collapse', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'pressure.urgency', category: 'urgency', label: 'Urgency Message', plural: 'Urgency Messages', defaultAction: 'dim', allowedActions: ['dim', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'pressure.scarcity', category: 'scarcity', label: 'Scarcity Message', plural: 'Scarcity Messages', defaultAction: 'annotate', allowedActions: ['dim', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'pressure.subscription', category: 'subscription', label: 'Subscription Promotion', plural: 'Subscribe & Save Pressure', defaultAction: 'collapse', allowedActions: ['dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'upsell.financial-product', category: 'upsell', label: 'Credit or Installment Promotion', plural: 'Credit and Installment Promotions', defaultAction: 'collapse', allowedActions: ['dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'upsell.protection-plan', category: 'upsell', label: 'Protection-Plan Promotion', plural: 'Protection Plans', defaultAction: 'collapse', allowedActions: ['dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'upsell.business-membership', category: 'upsell', label: 'Amazon Business Promotion', plural: 'Amazon Business Promotions', defaultAction: 'collapse', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'sponsorship.placement', category: 'sponsored', label: 'Sponsored Placement', plural: 'Sponsored Placements', defaultAction: 'hide', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'complete-placement-only' },
    { id: 'cross-sell.recommendation', category: 'cross-sell', label: 'Cross-Sell Recommendation', plural: 'Cross-Sell Recommendations', defaultAction: 'collapse', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'complete-placement-only' },
    { id: 'upsell.amazon-service', category: 'upsell', label: 'Amazon Service Promotion', plural: 'Amazon Service Promotions', defaultAction: 'collapse', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'pressure.shopping-assistant', category: 'shopping-assistant', label: 'AI Shopping Assistant Prompt', plural: 'Amazon AI Shopping Prompts', defaultAction: 'collapse', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'complete-placement-only' },
    { id: 'pressure.social-proof', category: 'social-proof', label: 'Popularity Claim', plural: 'Popularity Claims', defaultAction: 'dim', allowedActions: ['dim', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'upsell.store-membership', category: 'upsell', label: 'Store Membership Promotion', plural: 'Store Membership Promotions', defaultAction: 'collapse', allowedActions: ['hide', 'dim', 'collapse', 'annotate', 'allow'], essentialPolicy: 'mixed-annotate' },
    { id: 'pressure.signup-popup', category: 'signup-popup', label: 'Email Sign-Up Pop-Up', plural: 'Email Sign-Up Pop-Ups', defaultAction: 'hide', allowedActions: ['hide', 'dim', 'allow'], essentialPolicy: 'complete-placement-only' },
    { id: 'promotion.announcement-bar', category: 'announcement', label: 'Announcement Bar', plural: 'Announcement Bars', defaultAction: 'dim', allowedActions: ['hide', 'dim', 'collapse', 'allow'], essentialPolicy: 'complete-placement-only' },
    { id: 'pricing.reference-price', category: 'pricing', label: 'Reference price, not verified', plural: 'Reference Prices', defaultAction: 'annotate', allowedActions: ['annotate', 'allow'], essentialPolicy: 'mixed-annotate' }
  ].map((item) => Object.freeze({ ...item }));
  const byId = new Map(definitions.map((item) => [item.id, item]));
  function validate() {
    if (byId.size !== definitions.length) throw Object.assign(new Error('Duplicate pattern ID'), { code: 'PATTERN_DUPLICATE' });
    for (const item of definitions) if (!item.allowedActions.includes(item.defaultAction) || !item.essentialPolicy) throw Object.assign(new Error('Invalid pattern definition'), { code: 'PATTERN_INVALID' });
    return true;
  }
  validate();
  return Object.freeze({ all: () => definitions.slice(), get: (id) => byId.get(id), has: (id) => byId.has(id), validate });
})();

EXP.Audit = (() => {
  let sequence = 0;
  let nodeIds = new WeakMap();
  let detections = new Set();
  let decisions = new Set();
  let revealedTargets = new Set();
  const targets = new Map();

  function idFor(node) {
    let id = nodeIds.get(node);
    if (!id) {
      id = `target-${++sequence}`;
      nodeIds.set(node, id);
    }
    return id;
  }

  function targetFor(node) {
    const targetId = idFor(node);
    let target = targets.get(targetId);
    if (!target) {
      target = {
        targetId,
        node,
        detections: new Map(),
        decisions: new Map(),
        requestedAction: null,
        appliedAction: null,
        confidence: null,
        structuralSafe: null,
        reason: null,
        revealed: false
      };
      targets.set(targetId, target);
    }
    return target;
  }

  function detected(node, data = {}) {
    if (!(node instanceof Element)) return;
    const target = targetFor(node);
    const detectorId = String(data.detectorId || 'unknown');
    const patternId = String(data.patternId || 'unknown');
    const key = `${target.targetId}|${detectorId}|${patternId}`;
    detections.add(key);
    target.detections.set(`${detectorId}|${patternId}`, {
      detectorId,
      patternId,
      confidence: String(data.confidence || 'unknown'),
      structuralSafe: data.structuralSafe === true,
      structuralReason: data.structuralReason ? String(data.structuralReason) : null
    });
  }

  function decision(node, data = {}) {
    if (!(node instanceof Element)) return;
    const target = targetFor(node);
    const detectorId = String(data.detectorId || 'unknown');
    const patternId = String(data.patternId || 'unknown');
    const key = `${target.targetId}|${detectorId}|${patternId}`;
    decisions.add(key);
    const current = {
      detectorId,
      patternId,
      requestedAction: String(data.requestedAction || 'allow'),
      appliedAction: String(data.appliedAction || 'allow'),
      confidence: String(data.confidence || 'unknown'),
      structuralSafe: data.structuralSafe === true,
      reason: data.reason ? String(data.reason) : null
    };
    target.decisions.set(`${detectorId}|${patternId}`, current);
    target.requestedAction = current.requestedAction;
    target.appliedAction = current.appliedAction;
    target.confidence = current.confidence;
    target.structuralSafe = current.structuralSafe;
    target.reason = current.reason;
  }

  function revealed(node) {
    if (!(node instanceof Element)) return;
    const target = targetFor(node);
    revealedTargets.add(target.targetId);
    target.revealed = true;
  }

  function concealed(node) {
    if (!(node instanceof Element)) return;
    const targetId = nodeIds.get(node);
    if (!targetId) return;
    revealedTargets.delete(targetId);
    const target = targets.get(targetId);
    if (target) target.revealed = false;
  }

  function prune() {
    for (const [targetId, target] of targets) {
      if (target.node?.isConnected) continue;
      targets.delete(targetId);
      revealedTargets.delete(targetId);
      for (const key of [...detections]) if (key.startsWith(`${targetId}|`)) detections.delete(key);
      for (const key of [...decisions]) if (key.startsWith(`${targetId}|`)) decisions.delete(key);
    }
  }

  function snapshot() {
    const rows = [...targets.values()].map((target) => {
      const detectionsList = [...target.detections.values()];
      return {
        targetId: target.targetId,
        duplicate: detectionsList.length > 1,
        detections: detectionsList,
        decisions: [...target.decisions.values()],
        confidence: target.confidence,
        requestedAction: target.requestedAction,
        appliedAction: target.appliedAction,
        structuralSafe: target.structuralSafe,
        reason: target.reason,
        revealed: target.revealed
      };
    });

    const decided = rows.filter((item) => item.appliedAction !== null);
    const counts = {
      detected: detections.size,
      acted: decided.filter((item) => item.appliedAction !== 'allow').length,
      downgraded: decided.filter((item) => item.requestedAction !== item.appliedAction).length,
      skipped: decided.filter((item) => item.appliedAction === 'allow').length,
      revealed: revealedTargets.size,
      duplicateTargets: rows.filter((item) => item.duplicate).length,
      structuralCollapseSkipped: decided.filter((item) =>
        (item.requestedAction === 'hide' || item.requestedAction === 'collapse') &&
        item.appliedAction !== item.requestedAction &&
        item.structuralSafe === false
      ).length
    };

    return {
      schemaVersion: 1,
      privacy: 'Detector and action metadata only. Page text, form values, selectors, URLs, and DOM markup are excluded.',
      counts,
      targets: rows
    };
  }

  function resetRoute() {
    sequence = 0;
    nodeIds = new WeakMap();
    detections = new Set();
    decisions = new Set();
    revealedTargets = new Set();
    targets.clear();
  }

  return Object.freeze({ detected, decision, revealed, concealed, prune, snapshot, resetRoute });
})();

// Store adapters register here. The engine, settings and menu talk to EXP.Retailer,
// which forwards to whichever registered adapter matches the current site, so
// supporting another store means adding an adapter and registering it.
//
// An adapter provides: key, label, patternIds, features, eligible(), classify(),
// detect(roots), structuralSafety(node), diagnose(), nextEpoch(), cleanup().
// Optional: couponCandidates(roots), verifyCouponTarget(control),
// cosmeticRecommendationCandidates(roots), sellerFacts(root), listingBrands(roots).
EXP.Retailers = (() => {
  const adapters = new Map();
  const REQUIRED = ['eligible', 'classify', 'detect', 'structuralSafety', 'diagnose', 'nextEpoch', 'cleanup'];

  function register(adapter) {
    if (!adapter || typeof adapter.key !== 'string' || !/^[a-z][a-z0-9-]*$/.test(adapter.key)) {
      throw Object.assign(new Error('Retailer adapter needs a lowercase key'), { code: 'RETAILER_KEY' });
    }
    if (adapters.has(adapter.key)) throw Object.assign(new Error(`Duplicate retailer adapter: ${adapter.key}`), { code: 'RETAILER_DUPLICATE' });
    for (const name of REQUIRED) {
      if (typeof adapter[name] !== 'function') throw Object.assign(new Error(`Retailer adapter ${adapter.key} is missing ${name}()`), { code: 'RETAILER_INTERFACE' });
    }
    adapters.set(adapter.key, adapter);
    return adapter;
  }

  function all() { return [...adapters.values()]; }
  function get(key) { return adapters.get(key) || null; }
  function keys() { return [...adapters.keys()]; }
  // The adapter for the page being viewed, or null on an unsupported site.
  function current() {
    for (const adapter of adapters.values()) {
      try { if (adapter.eligible()) return adapter; } catch { /* a broken adapter never claims a page */ }
    }
    return null;
  }

  // An ExtraPotions menu: nothing that holds one is ever acted on. WARD's own labels and buttons inside an item (all have an
  // exp-ward- class) are not meant, or a hidden ad with a label in it would come back at the next scan.
  const MENUS = '[data-exp-owned="1"]:not([class^="exp-ward-"])';

  return Object.freeze({ register, all, get, keys, current, MENUS });
})();

// What the engine and menu call. Everything falls back to a safe answer on a page
// that no adapter supports.
EXP.Retailer = (() => {
  const idle = Object.freeze({ id: 'none', key: 'none', label: 'Store', health: 'inactive', eligible: false, pageType: 'unsupported' });
  const none = () => [];
  function adapter() { return EXP.Retailers.current(); }
  const address = () => location.hostname.replace(/^www\./, '');
  function optional(name, fallback) {
    return (...args) => {
      const active = adapter();
      return active && typeof active[name] === 'function' ? active[name](...args) : fallback(...args);
    };
  }

  return Object.freeze({
    address,
    key: () => adapter()?.key || 'none',
    label: () => adapter()?.label || 'Store',
    features: () => adapter()?.features || Object.freeze({}),
    patternIds: () => new Set(adapter()?.patternIds || []),
    eligible: () => Boolean(adapter()),
    // WARD acts on this page only if the master switch and this store's own switch are on. Shopify is many stores, so each
    // can be switched off by its address.
    enabled: (settings) => Boolean(settings?.enabled) && Boolean(adapter()) && settings.retailers?.[adapter().key] !== false && !(adapter().key === 'shopify' && settings.disabledHosts?.includes(address())),
    classify: optional('classify', () => 'other'),
    detect: optional('detect', none),
    couponCandidates: optional('couponCandidates', none),
    verifyCouponTarget: optional('verifyCouponTarget', () => ({ eligible: false, reason: 'unsupported-store' })),
    shownText: optional('shownText', (node) => node.textContent || ''),
    cosmeticRecommendationCandidates: optional('cosmeticRecommendationCandidates', none),
    structuralSafety: optional('structuralSafety', () => ({ safe: false, reason: 'unsupported-store' })),
    supportsSellerClarity: () => typeof adapter()?.sellerFacts === 'function',
    supportsBrandLabels: () => typeof adapter()?.listingBrands === 'function',
    sellerFacts: optional('sellerFacts', () => null),
    listingBrands: optional('listingBrands', none),
    theme: optional('theme', () => null),
    diagnose: () => adapter()?.diagnose() || idle,
    nextEpoch: () => { for (const item of EXP.Retailers.all()) item.nextEpoch(); },
    cleanup: () => { for (const item of EXP.Retailers.all()) item.cleanup(); },
  });
})();

EXP.AmazonAdapter = (() => {
  const ID = 'ward.retailer.amazon';
  const VERSION = '3';
  const errors = [];
  let health = 'inactive';
  let epoch = 0;
  let lastScan = null;
  let routeMatchedTargets = new WeakSet();
  let routeMatchedTargetCount = 0;
  const routeMatchedDetectors = new Set();
  const supportedHosts = new Set(['www.amazon.com']);
  // These identify complete ad units, not arbitrary containers with ad text.
  // Their iframe/carousel children belong to the ad and can hide with the unit.
  const heroWrapperSelector = '#hqpWrapper, #heroQuickPromoContainer, div.celwidget[data-feature-name="heroQuickPromo"]';
  const sponsoredWrapperSelector = `div.ape-wrapper[id^="ape_"][id$="_wrapper"], ${heroWrapperSelector}`;
  // A result row whose widget carries Amazon's own row-level Sponsored label (Shop by feature, Trending now,
  // Shop by brand) is a complete ad unit too. Only a label of the row itself counts: a row that wraps another
  // result row with the label is not the ad, the inner row is.
  const ownRowLabel = (label) => `.s-result-item:has(${label}):not(:has(.s-result-item ${label}))`;
  const sponsoredSearchSelector = ['.s-result-item.AdHolder', ...['.sb-desktop', '.s-widget-sponsored-label-text', '.sb-mbc-sponsored-label'].map(ownRowLabel)].join(', ');
  const completeSponsoredSelectors = [
    '[data-component-type="s-sponsored-result"]',
    sponsoredSearchSelector,
    sponsoredWrapperSelector,
    'div.ape-placement[id^="ape_"][id$="_placement"]',
    'div.ape-feedback[id^="ape_"][id*="_placement_Feedback"]',
    'div.a-carousel-container[id^="sp_detail"][data-a-carousel-options]',
    'li.dpx-smidget-desktop-pill-list-item:has(button[data-action-id^="related_questions_sponsored_related_question_"])'
  ];
  const completeSponsoredSelector = completeSponsoredSelectors.join(',');
  const primePlanPromotion = '.mobile-gateway-strategic_prime-retention-plan-switch-homepage-wd-widget-cx';
  const ordersBusinessPromotion = '[data-card-metrics-id^="abxs-yo-dsk-dynamic-upsell_"]';
  const essentialSelector = ['.order-card', '.js-order-card', '#searchOrdersInput', '#time-filter', 'form[action^="/your-orders/"]', '[data-buybox-component]', '#buybox', '#desktop_buybox', '#price', '#corePrice_feature_div', '#availability', '#deliveryBlockMessage', '#mir-layout-DELIVERY_BLOCK', '#addToCart', '#buyNow', '#checkout', '[name="placeYourOrder1"]', '[data-testid*="checkout"]'].join(',');
  const structuralCollapseSelectors = [primePlanPromotion, ordersBusinessPromotion, '#sims-fbt','#buyItWith','[data-feature-name="sims-fbt"]','#primeDPUpsellStaticContainerNPA','#primeDPUpsellStaticContainer','#businessPrimeDPUpsellStaticContainer','#businessSavings_feature_div','[data-feature-name="businessSavings"]','[data-csa-c-content-id*="business-savings" i]','#primeSavingsUpsellAccordionRow','#attach-warranty-pane','#protectionPlan_feature_div','#insuranceAndWarranty_feature_div','[data-feature-name="insuranceAndWarranty"]','[data-csa-c-content-id*="insurance-and-warranty" i]','#snsAccordionRowMiddle','#subscribeAndSaveAccordionRow','#creditCard_feature_div','#installmentCalculator_feature_div','#audible-promo'];
  const structuralCollapseSelector = structuralCollapseSelectors.join(',');
  // For Coverage: a detector with at least one selector WARD may hide or collapse whole.
  const complete = ({ selectors }) => selectors.some(selector => structuralCollapseSelectors.includes(selector) || completeSponsoredSelectors.includes(selector));
  const structuralRiskSelector = ['#rufus-container','video','audio','iframe','.a-carousel','.a-carousel-container','[role="slider"]','[aria-live]','[data-testid*="rufus" i]','[data-testid*="video" i]','[data-testid*="follow" i]','[data-feature-name*="video" i]','[data-feature-name*="creator" i]','[data-feature-name*="follow" i]','[data-cel-widget*="video" i]','[data-cel-widget*="media" i]'].join(',');
  const detectors = Object.freeze([
    { id: 'amazon.prime.product', patternId: 'upsell.membership.prime', pages: ['product', 'search', 'cart', 'checkout', 'home', 'orders', 'other'], selectors: [primePlanPromotion, '[data-feature-name="desktop-dp-ilm"]', '#primeDPUpsellStaticContainerNPA', '#primeDPUpsellStaticContainer', '#nav-join-prime', '#osu-prime-recommendations', '#prime-spc-stripe-recommendations', '.isoa-wrapper-radio', '.udm-primary-delivery-message:has(.prime-signup-ingress)', 'span[data-csa-c-owner="PromotionsDiscovery"]:has(label[id^="greenBadge"])', '#businessPrimeDPUpsellStaticContainer', '#primeSavingsUpsellAccordionRow', '#pep_feature_div'] },
    { id: 'amazon.urgency.deal', patternId: 'pressure.urgency', pages: ['product', 'search', 'cart'], selectors: ['.a-badge[data-a-badge-type="deal"]', '#dealBadge_feature_div', '#dealProgress_feature_div', '.sc-delight-pricing', '#delightPricingBadge_feature_div'] },
    { id: 'amazon.scarcity.stock', patternId: 'pressure.scarcity', pages: ['product', 'search', 'cart'], selectors: ['.sc-product-scarcity', '[class*="_scarcityMessage_"]', 'span[aria-label*="left in stock" i]'] },
    { id: 'amazon.subscription.sns', patternId: 'pressure.subscription', pages: ['product', 'cart'], selectors: ['.sc-subscribe-and-save-upsell-message', '#snsAccordionRowMiddle', '#subscribeAndSaveAccordionRow'] },
    { id: 'amazon.financial.credit', patternId: 'upsell.financial-product', pages: ['product', 'cart', 'checkout', 'search'], selectors: ['#creditCard_feature_div', '#installmentCalculator_feature_div', '[data-feature-name*="creditCard" i]', '[data-csa-c-content-id*="credit" i]'] },
    { id: 'amazon.plan.protection', patternId: 'upsell.protection-plan', pages: ['product', 'cart'], selectors: ['#attach-warranty-pane', '#protectionPlan_feature_div', '#insuranceAndWarranty_feature_div', '[data-feature-name*="protectionPlan" i]', '[data-feature-name="insuranceAndWarranty"]', '[data-csa-c-content-id*="insurance-and-warranty" i]'] },
    { id: 'amazon.business.promo', patternId: 'upsell.business-membership', pages: ['product', 'search', 'cart', 'home', 'orders'], selectors: [ordersBusinessPromotion, '#businessPrimeDPUpsellStaticContainer', '#businessSavings_feature_div', '[data-feature-name="businessSavings"]', '[data-feature-name*="business" i][class*="promo" i]', '[data-csa-c-content-id*="business-savings" i]'] },
    { id: 'amazon.sponsored.placement', patternId: 'sponsorship.placement', pages: ['product', 'search', 'home', 'orders'], selectors: [...completeSponsoredSelectors, '[data-ad-details]', '#sp_detail', '[data-cel-widget^="sp_"]'] },
    { id: 'amazon.cross-sell.recommendation', patternId: 'cross-sell.recommendation', pages: ['product', 'cart', 'home'], selectors: ['#sims-fbt', '#desktop-dp-sims_session-similarities-sims-feature', '#buyItWith', '[data-feature-name="sims-fbt"]'] },
    { id: 'amazon.service.promo', patternId: 'upsell.amazon-service', pages: ['product', 'home', 'orders', 'other'], selectors: ['#audible-promo', '[data-feature-name*="audible" i][class*="promo" i]', '[data-feature-name*="music" i][class*="promo" i]'] },
    { id: 'amazon.ai.rufus', patternId: 'pressure.shopping-assistant', pages: ['product', 'search', 'home'], selectors: ['#rufus-container', '[data-testid*="rufus" i]'] }
  ]);

  // Urgency and scarcity wrappers render empty until Amazon fills them; only a shown message is evidence.
  const MESSAGE_PATTERNS = new Set(['pressure.urgency', 'pressure.scarcity']);
  function showsMessage(node) {
    if (!node.textContent.trim() && !node.getAttribute('aria-label')?.trim() && !node.querySelector('img,svg,[aria-label]')) return false;
    try { const box = node.getBoundingClientRect(); return box.width > 0 && box.height > 0; } catch { return false; }
  }
  function classify(pathname = location.pathname) {
    if (/^\/(?:your-orders\/(?:orders|search)|gp\/(?:your-account|css)\/order-history)(?:\/|$)/.test(pathname)) return 'orders';
    if (/\/dp\/|\/gp\/product\//.test(pathname)) return 'product';
    if (/\/s(?:\/|$)/.test(pathname)) return 'search';
    if (/\/cart|\/gp\/cart/.test(pathname)) return 'cart';
    if (/\/checkout|\/gp\/buy/.test(pathname)) return 'checkout';
    if (pathname === '/' || pathname === '') return 'home';
    return 'other';
  }

  function eligible() { return supportedHosts.has(location.hostname); }
  function isProtectedPageRoot(node) {
    return !node ||
      node === document.documentElement ||
      node === document.head ||
      node === document.body ||
      node === document.scrollingElement ||
      node.matches?.('#a-page, #pageContent, main, [role~="main"]') ||
      Boolean(node.querySelector?.(`#a-page, #pageContent, main, [role~="main"], ${EXP.Retailers.MENUS}`));
  }
  function safeQueryAll(root, selector) { try { return [...root.querySelectorAll(selector)]; } catch (error) { record(error, 'DETECTOR_SELECTOR'); return []; } }
  function essentialOverlap(node) { return Boolean(node.matches?.(essentialSelector) || node.closest?.(essentialSelector) || safeQueryAll(node, essentialSelector).length); }
  function structuralSafety(node) {
    if (!node?.isConnected) return { safe: false, reason: 'detached' };
    if (isProtectedPageRoot(node) || node.closest?.('[data-exp-owned="1"]')) return { safe: false, reason: 'protected-root' };
    if (node.matches?.(completeSponsoredSelector) && !essentialOverlap(node)) return { safe: true, reason: 'complete-sponsored-placement' };
    const risky = node.matches?.(structuralRiskSelector) || node.closest?.(structuralRiskSelector) || safeQueryAll(node, structuralRiskSelector).length;
    if (risky) return { safe: false, reason: 'dynamic-widget' };
    if (node.matches?.(structuralCollapseSelector)) return { safe: true, reason: 'known-static' };
    return { safe: false, reason: 'unverified-container' };
  }
  function record(error, code) { errors.push({ code, at: Date.now() }); if (errors.length > 8) errors.shift(); health = 'degraded'; ExpReport.failed(Object.assign(error || new Error(code), { code }), ID); }
  function resetCoverage() {
    lastScan = null;
    routeMatchedTargets = new WeakSet();
    routeMatchedTargetCount = 0;
    routeMatchedDetectors.clear();
  }

  function detect(roots = [document]) {
    if (!eligible()) { health = 'inactive'; lastScan = null; return []; }
    const pageType = classify();
    if (lastScan && lastScan.pageType !== pageType) resetCoverage();
    const found = new Map();
    const eligibleDetectors = detectors.filter((detector) => detector.pages.includes(pageType));
    health = 'healthy';
    for (const detector of eligibleDetectors) {
      try {
        for (const root of roots) for (const selector of detector.selectors) for (const match of [...(root.matches?.(selector) ? [root] : []), ...safeQueryAll(root, selector)]) {
          // Light ads put the disclosure beside the creative inside a wrapper.
          // Treat that whole unit once, including on incremental child scans.
          const node = detector.id === 'amazon.sponsored.placement'
            ? match.closest('#hqpWrapper') || match.closest('#heroQuickPromoContainer') || match.closest(sponsoredSearchSelector) || match.closest(sponsoredWrapperSelector) || match
            : match;
          if (!node.isConnected || isProtectedPageRoot(node) || node.closest('[data-exp-owned="1"]')) continue;
          if (MESSAGE_PATTERNS.has(detector.patternId) && !showsMessage(node)) continue;
          routeMatchedDetectors.add(detector.id);
          if (!routeMatchedTargets.has(node)) {
            routeMatchedTargets.add(node);
            routeMatchedTargetCount += 1;
          }
          const essential = essentialOverlap(node);
          const structural = structuralSafety(node);
          const confidence = essential ? 'ambiguous' : 'confirmed';
          EXP.Audit?.detected?.(node, { detectorId: detector.id, patternId: detector.patternId, confidence, structuralSafe: structural.safe, structuralReason: structural.reason });
          const key = `${detector.id}:${selector}:${node.dataset.wardInstance || ''}`;
          if (!found.has(node)) found.set(node, Object.freeze({ evidenceId: key, detectorId: detector.id, patternId: detector.patternId, pageType, node, signals: ['adapter-selector'], exclusions: essential ? ['essential-overlap'] : [], essentialOverlap: essential, structuralSafe: structural.safe, structuralReason: structural.reason, confidence, epoch }));
        }
      } catch (error) { record(error, 'DETECTOR_FAILURE'); }
    }
    lastScan = {
      pageType,
      eligibleDetectors: eligibleDetectors.map(({ id }) => id),
      matchedDetectors: [...routeMatchedDetectors],
      matchedTargets: routeMatchedTargetCount
    };
    return [...found.values()];
  }

  // Amazon shows coupons for a subscription or for members in the same place: only one whose whole text is a plain discount counts.
  const couponUnit = '[data-component-type="s-coupon-component"], .ct-coupon-tile';
  const plainCoupon = (control) => { const text = shownText(control.closest(couponUnit)); return /\$\s?\d|\d\s*%/.test(text) && plainDiscount(text); };
  function couponCandidates(roots = [document]) {
    if (!eligible()) return [];
    const selector = '[data-component-type="s-coupon-component"] .s-coupon-tile.unclaimed input[type="checkbox"]:not(:checked), .ct-coupon-tile.unclaimed input[type="checkbox"]:not(:checked)';
    const controls = roots.flatMap((root) => safeQueryAll(root, selector)).filter(plainCoupon);
    if (classify() === 'product') controls.push(...roots.flatMap(root => safeQueryAll(root, '#ppd button, #ppd a, #ppd input[type="button"], #ppd [role="button"]')).filter(control => redeemComponent(control)));
    return controls.filter((node, index, all) => all.indexOf(node) === index);
  }

  // A plain discount, as Amazon words it ("15% off orders $35+ promo code: ABC123 Shop items", "Save 10% with coupon"), is an amount, a code and these words.
  // Any other word may name a condition (a card, an approval, a lender, a membership, a service): that offer is the shopper's to press.
  const plainOfferWords = /\b(?:redeem|promotion available|extra|get|save|use|off|instantly|an?|the|on|of|all|any|each|your|this|(?:(?:select|eligible|qualifying) )?(?:orders?|items?|products?|purchases?)|(?:when you )?(?:buy|spend|apply|clip|use|redeem)|or more|over|with|coupons?|clip|apply|some (?:sizes\/colors|sizes|colors)|at checkout|shop|terms|(?:see )?details|learn more)\b/gi;
  function plainDiscount(text) {
    const rest = text.replace(/\bpromo\s*code\b[^\p{L}\p{N}]*(\w*)/giu, (all, next) => /^[A-Z\d]{2,}$/.test(next) ? ' ' : ` ${next} `).replace(/\$?\s?\d[\d,]*(?:\.\d+)?\s?%?\+?/g, ' ').replace(plainOfferWords, ' ');
    return !/[\p{L}\p{N}]/u.test(rest);
  }
  // What the shopper reads: every text that is really on the page, a picture (the Prime logo) by its label, neighbours kept apart. The
  // text itself is measured: its element may have no box of its own (display: contents).
  function shownText(node) {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), range = document.createRange(), parts = [];
    while (walker.nextNode()) {
      const part = walker.currentNode, picture = part.nodeType === Node.ELEMENT_NODE;
      if (picture && !part.matches('img, [role="img"]')) continue;
      range.selectNode(part);
      if (range.getClientRects().length) parts.push(picture ? part.getAttribute('aria-label') || part.getAttribute('alt') || '' : part.data);
    }
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  }

  function redeemComponent(control) {
    if (classify() !== 'product' || !control.closest('#ppd') || (control.value || control.textContent || '').trim().toLowerCase() !== 'redeem') return null;
    if (control.matches('a[href]') && control.getAttribute('href') && !control.getAttribute('href').startsWith('#')) return null;
    if (control.form && control.type === 'submit') return null;
    for (let node = control.parentElement, depth = 0; node && node.id !== 'ppd' && depth < 5; node = node.parentElement, depth += 1) {
      const text = shownText(node);
      if (text.length > 700) return null;
      if (/\bpromo\s*code\b/i.test(text) && /\$\s?\d|\d\s*%/.test(text) && /\b(?:off|save)\b/i.test(text)) {
        // The whole line belongs to the offer, also what stands in the next piece of it.
        let line = node;
        while (line.id !== 'ppd' && /^(?:inline|contents)/.test(getComputedStyle(line).display)) line = line.parentElement;
        if (!plainDiscount(shownText(line))) return null;
        if (node.querySelector('input[type="radio"], input[type="checkbox"], select, [name="placeYourOrder1"], #addToCart, #buyNow')) return null;
        const controls = [...node.querySelectorAll('button, a, input[type="button"], [role="button"]')].filter(item => (item.value || item.textContent || '').trim().toLowerCase() === 'redeem');
        return controls.length === 1 ? node : null;
      }
    }
    return null;
  }

  function cosmeticRecommendationCandidates(roots = [document]) {
    if (!eligible()) return [];
    const selector = '#sims-fbt, #buyItWith, [data-feature-name="sims-fbt"]';
    return roots.flatMap((root) => safeQueryAll(root, selector)).filter((node, index, all) => all.indexOf(node) === index && !essentialOverlap(node) && structuralSafety(node).safe);
  }

  function verifyCouponTarget(control) {
    if (!control?.isConnected || control.disabled || control.checked || control.hidden || control.dataset.wardCouponAttempted === '1') return { eligible: false, reason: 'not-unclaimed' };
    if (control.getAttribute('aria-disabled') === 'true' || control.closest('[inert], [hidden]')) return { eligible: false, reason: 'not-unclaimed' };
    const promotion = redeemComponent(control);
    const component = promotion || control.closest(couponUnit);
    if (!component) return { eligible: false, reason: 'ambiguous-control' };
    if (!promotion && !plainCoupon(control)) return null;
    if (component.closest('#addToCart, #buyNow, #checkout, [name="placeYourOrder1"], [data-testid*="checkout"]')) return { eligible: false, reason: 'unsafe-context' };
    const tile=promotion?null:control.closest('.s-coupon-tile, .ct-coupon-tile');
    return { eligible: true, component, tile, kind: promotion ? 'redeem' : 'checkbox' };
  }

  // Seller Clarity facts. Read-only: text the product page already shows.
  const textOf = (node) => (node?.textContent || '').replace(/\s+/g, ' ').trim();
  function firstText(root, selectors) {
    for (const selector of selectors) { const value = textOf(safeQueryAll(root, selector)[0]); if (value) return value; }
    return '';
  }
  function sellerFacts(root = document) {
    if (!eligible() || classify() !== 'product') return null;
    const byline = safeQueryAll(root, '#bylineInfo')[0];
    let brand = firstText(root, ['#productOverview_feature_div tr.po-brand td.a-span9 span']);
    if (!brand && byline) brand = textOf(byline).replace(/^Visit the\s+/i, '').replace(/\s+Store$/i, '').replace(/^Brand:\s*/i, '');
    const seller = firstText(root, ['#sellerProfileTriggerId', '[offer-display-feature-name="desktop-merchant-info"] .offer-display-feature-text-message', '#merchantInfoFeature_feature_div .offer-display-feature-text-message']);
    const shipsFrom = firstText(root, ['[offer-display-feature-name="desktop-fulfiller-info"] .offer-display-feature-text-message', '#fulfillerInfoFeature_feature_div .offer-display-feature-text-message']);
    const ratingTitle = safeQueryAll(root, '#acrPopover')[0]?.getAttribute('title') || '';
    const rating = Number((/([\d.]+)\s+out of 5/i.exec(ratingTitle) || [])[1]) || 0;
    const ratingCount = Number(firstText(root, ['#acrCustomerReviewText']).replace(/[^\d]/g, '')) || 0;
    const distribution = {};
    for (const link of safeQueryAll(root, '#cm_cr_dp_d_rating_histogram a[aria-label], #histogramTable a[aria-label]')) {
      const match = /(\d+)\s*percent of reviews have (\d) stars?/i.exec(link.getAttribute('aria-label') || '');
      if (match) distribution[match[2]] = Number(match[1]);
    }
    // The newer product layout puts the byline and the star rating side by side in one row. A note placed inside
    // that row becomes a third column and pushes the rating off, so it goes after the whole row.
    const anchor = byline?.closest('#byline_ratings_container') || byline?.closest('#bylineInfo_feature_div') || byline || safeQueryAll(root, '#title_feature_div')[0] || null;
    if (!brand && !seller) return null;
    return { brand, seller, firstParty: /^amazon(?:\.com)?(?:\s+services(?:\s+llc)?)?$/i.test(seller), shipsFrom, rating, ratingCount, distribution, anchor };
  }
  function listingBrands(roots = [document]) {
    if (!eligible() || classify() !== 'search') return [];
    const selector = '[data-component-type="s-search-result"] [data-cy="title-recipe"] h2.a-size-mini > span.a-size-base-plus.a-color-base';
    const nodes = roots.flatMap((root) => [...(root.matches?.(selector) ? [root] : []), ...safeQueryAll(root, selector)]);
    return nodes.filter((node, index) => nodes.indexOf(node) === index && !node.closest('[data-exp-owned="1"]')).map((brandNode) => ({ brand: textOf(brandNode), brandNode }));
  }

  function diagnose() { return { id: ID, version: VERSION, health, eligible: eligible(), pageType: eligible() ? classify() : 'unsupported', detectorCount: detectors.length, coverage: lastScan ? { ...lastScan, eligibleDetectors:lastScan.eligibleDetectors.slice(), matchedDetectors:lastScan.matchedDetectors.slice() } : null, errors: errors.map(({ code }) => ({ code })) }; }
  function nextEpoch() { epoch += 1; health = eligible() ? 'healthy' : 'inactive'; resetCoverage(); return epoch; }
  function cleanup() { epoch += 1; health = 'inactive'; resetCoverage(); errors.length = 0; }
  const patternIds = Object.freeze([...new Set(detectors.map((detector) => detector.patternId))]);
  // Colour facts for the site palette. In Light, the header band keeps Amazon's own colours: its logo and search
  // button are images and fixed colours drawn for that dark band. In Dark, dark drawings are inverted: small icons,
  // and the department logo pictures in the bar under the header (dark lettering on a clear background).
  const theme = Object.freeze({
    keepInLight: /#nav(?:bar|-[\w-]+)\b|\.nav-[\w-]+/,
    keepInLightRoot: '#navbar',
    darkInvert: ['.ssf-share-trigger', 'i.a-icon-dropdown', 'i.a-icon-popover', 'i.a-icon-section-expand', 'i.a-icon-section-collapse', 'i.a-icon-map-marker'],
    darkInvertPicture: ['img.nav-categ-image']
  });
  return Object.freeze({ key: 'amazon', label: 'Amazon', features: Object.freeze({ coupons: true, compactSearch: true, recommendationCleanup: true }), patternIds, ID, VERSION, classify, eligible, detect, couponCandidates, cosmeticRecommendationCandidates, structuralSafety, verifyCouponTarget, shownText, sellerFacts, listingBrands, diagnose, nextEpoch, cleanup, theme: () => theme, patterns: () => detectors.map(detector => ({ id: detector.id, patternId: detector.patternId, pages: detector.pages.slice(), complete: complete(detector) })) });
})();
EXP.Retailers.register(EXP.AmazonAdapter);

// Every store module is a config for this factory, which owns the safety contract: protected page roots, purchase
// controls, structural safety and the evidence it reports. A match that touches a purchase control is always
// "ambiguous" (labelled at most, never hidden).
//
// Config: key, label, hosts or eligible(), routes or classify(), detectors, and optionally
//   essential        selector for the store's own purchase controls (replaces the generic one)
//   purchaseWording  wording of buttons/links that count as purchase controls
//   protectedRoots   selector for page roots that are never acted on, nor anything that contains one
//   modules          selector for whole modules whose own item links are not the shopper's purchase controls
//   safeUnits        [[selector, reason, test?], ...]: the only nodes known to be self-contained
//   confidence       'confirmed' for exact store hooks (default 'supported')
//   sellerFacts      facts for Seller Clarity on a product page (root) => facts or null
// Detector: id, patternId, pages, selectors, and optionally text (wording test), match(node), unit(node) (a containing
// node to act on instead), complete (a self-contained unit, used for safety and Coverage), confidence (as above, for
// this detector alone).
EXP.createRetailerModule = (config) => {
  const ID = `ward.retailer.${config.key}`;
  let epoch = 0, health = 'inactive', coverage = null;
  const errors = [];
  const owned = '[data-exp-owned="1"]', menus = EXP.Retailers.MENUS;
  const eligible = config.eligible || (() => config.hosts.includes(location.hostname));
  const classify = config.classify || ((path = location.pathname) => config.routes.find(([expression]) => expression.test(path))?.[1] || (path === '/' ? 'home' : 'other'));
  const essential = config.essential || `button:not([class^="exp-ward-"]),input,select,textarea,form,[role="button"],[aria-live],video,audio,iframe,${menus}`;
  const purchaseWording = config.purchaseWording || /add to cart|buy now|checkout|place order/i;
  function record(code, error) {
    errors.push({ code, at: Date.now() }); if (errors.length > 8) errors.shift(); health = 'degraded';
    if (error) ExpReport.failed(Object.assign(error, { code }), ID);
  }
  function query(root, selector) { try { return [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)]; } catch (error) { record('DETECTOR_SELECTOR'); return []; } }
  function protectedRoot(node) {
    if (!node || node === document.body || node === document.documentElement || node === document.head || node.closest?.(owned)) return true;
    if (config.protectedRoots) return Boolean(node.matches?.(config.protectedRoots) || node.querySelector?.(`${config.protectedRoots}, ${menus}`));
    return Boolean(node.matches?.('main,header,nav,footer,[role="main"]'));
  }
  function hasPurchaseControl(node) {
    const controls = config.purchaseWording ? [...(node.querySelectorAll?.('button, a, input[type="submit"]') || [])] : query(node, 'a');
    return controls.some(control => purchaseWording.test(control.textContent || control.value || control.getAttribute('aria-label') || ''));
  }
  function essentialOverlap(node) {
    if (config.modules && node.matches?.(config.modules)) return Boolean(node.querySelector?.(essential));
    return hasPurchaseControl(node) || Boolean(node.matches?.(essential) || node.closest?.(config.essential ? essential : 'form') || node.querySelector?.(essential));
  }
  function matches(node, selector) { try { return Boolean(node.matches?.(selector)); } catch { return false; } }
  function structuralSafety(node) {
    if (!node?.isConnected) return { safe:false, reason:'detached' };
    if (protectedRoot(node)) return { safe:false, reason:'protected-root' };
    if (essentialOverlap(node)) return { safe:false, reason:'essential-overlap' };
    if (config.safeUnits) {
      const unit = config.safeUnits.find(([selector, , test]) => matches(node, selector) && (!test || test(node)));
      return unit ? { safe:true, reason:unit[1] } : { safe:false, reason:'unverified-container' };
    }
    const detector = config.detectors.find(item => item.selectors.some(selector => matches(node, selector)));
    return { safe:Boolean(detector?.complete), reason:detector?.complete ? 'known-static' : 'unverified-container' };
  }
  function detect(roots = [document]) {
    if (!eligible()) { health = 'inactive'; coverage = null; return []; }
    const pageType = classify(), found = new Map(), matched = new Set(); health = 'healthy';
    const detectors = config.detectors.filter(item => item.pages.includes(pageType));
    for (const item of detectors) {
      const detectorId = `${config.key}.${item.id}`;
      try {
        // What makes a card match can be filled in after the card itself, so the card around a changed part counts too.
        const around = (root, selector) => { const card = item.match && root.parentElement?.closest(selector); return card ? [card, ...query(root, selector)] : query(root, selector); };
        for (const root of roots) for (const selector of item.selectors) for (const match of around(root, selector)) {
          if (item.match && !item.match(match)) continue;
          const node = (item.unit && item.unit(match)) || match;
          if (!node.isConnected || protectedRoot(node) || (item.text && !item.text.test((node.textContent || '').trim()))) continue;
          const essentialOverlapValue = essentialOverlap(node), structural = structuralSafety(node);
          const confidence = essentialOverlapValue ? 'ambiguous' : (item.confidence || config.confidence || 'supported');
          matched.add(detectorId);
          EXP.Audit?.detected?.(node, { detectorId, patternId:item.patternId, confidence, structuralSafe:structural.safe, structuralReason:structural.reason });
          if (!found.has(node)) found.set(node, Object.freeze({ detectorId, evidenceId:detectorId, patternId:item.patternId, pageType, node, signals:['retailer-selector'], exclusions:essentialOverlapValue ? ['essential-overlap'] : [], essentialOverlap:essentialOverlapValue, structuralSafe:structural.safe, structuralReason:structural.reason, confidence, epoch }));
        }
      } catch (error) { record('DETECTOR_FAILURE', error); }
    }
    coverage = { pageType, eligibleDetectors:detectors.map(item => `${config.key}.${item.id}`), matchedDetectors:[...matched], matchedTargets:found.size };
    return [...found.values()];
  }
  return Object.freeze({ key:config.key, label:config.label, ID, VERSION:'1', patternIds:Object.freeze([...new Set(config.detectors.map(item => item.patternId))]), features:Object.freeze({ coupons:false, compactSearch:false, recommendationCleanup:false }), eligible, classify, detect, structuralSafety, theme:() => config.theme || null,
    diagnose:() => ({ id:ID, version:'1', health, eligible:eligible(), pageType:eligible() ? classify() : 'unsupported', detectorCount:config.detectors.length, coverage, errors:errors.slice() }),
    ...(config.sellerFacts ? { sellerFacts:(root = document) => eligible() && classify() === 'product' ? config.sellerFacts(root) : null } : {}),
    nextEpoch() { epoch++; coverage = null; health = eligible() ? 'healthy' : 'inactive'; return epoch; }, cleanup() { epoch++; coverage = null; health = 'inactive'; errors.length = 0; }
  });
};

// Walmart's class names are hashed and change often, so this adapter leans on the
// stable data-testid hooks the pages expose. Its badges share one testid and are
// told apart by their wording, which is why detectors here may carry a text test.
(() => {
  const badge = '[data-testid="badgeTagComponent"]';
  const purchaseWording = /check ?out|place (?:your )?order|add to cart|buy now|continue/i;
  const hasPurchaseControl = node => [...node.querySelectorAll('button, a, input[type="submit"]')].some(control => purchaseWording.test(control.textContent || control.value || control.getAttribute('aria-label') || ''));
  // The page's own data for the product it was loaded with, parsed once. Going on to another product leaves it as it was, so it
  // counts only while the address still names that product.
  let page = { script: null };
  function pageData() {
    const script = document.getElementById('__NEXT_DATA__');
    if (script !== page.script) {
      let data = null; try { data = JSON.parse(script.textContent).props.pageProps.initialData.data; } catch { /* the page then says less */ }
      page = { script, product: data?.product || {}, reviews: data?.reviews || {} };
    }
    const item = /^\/ip\/(?:[^/]+\/)?(\d+)/.exec(location.pathname)?.[1];
    return item && String(page.product?.usItemId) === item ? page : { product: {}, reviews: {} };
  }
  function sellerFacts(root) {
    const find = selector => { const nodes = [...root.querySelectorAll(selector)]; return nodes.find(node => node.getClientRects().length) || nodes[0]; };
    const text = selector => (find(selector)?.textContent || '').replace(/\s+/g, ' ').trim();
    const { product, reviews } = pageData(), named = text('a[data-seo-id="brand-name"]'), brand = /^(?:unbranded|generic)$/i.test(named) ? '' : named;
    const sold = find('[data-testid="product-seller-info"]')?.getAttribute('aria-label') || '';
    const seller = text('[data-testid="product-seller-info"] [data-testid="seller-name-link"]') || /^sold (?:and shipped )?by (.+)$/i.exec(sold)?.[1].trim() || product.sellerDisplayName || '';
    if (!brand && !seller) return null;
    const score = /([\d.]+) out of 5 stars rating, ([\d,]+) ratings?/i.exec(find('[data-testid="reviews-and-ratings"] [role="group"]')?.getAttribute('aria-label') || '') || [];
    const split = { 5: reviews.percentageFiveCount, 4: reviews.percentageFourCount, 3: reviews.percentageThreeCount, 2: reviews.percentageTwoCount, 1: reviews.percentageOneCount };
    return { brand, seller, firstParty: /^walmart(?:\.com)?$/i.test(seller), shipsFrom: /^sold and shipped by/i.test(sold) ? seller : '', rating: Number(score[1]) || 0, ratingCount: Number((score[2] || '').replaceAll(',', '')) || 0, distribution: split,
      anchor: find('[data-testid="reviews-and-ratings"]') || find('section[data-dca-ctx="productTitle"]') || find('h1#main-title') || null };
  }
  EXP.WalmartAdapter = EXP.createRetailerModule({
    sellerFacts,
    key: 'walmart', label: 'Walmart', hosts: ['www.walmart.com', 'walmart.com'], confidence: 'confirmed', purchaseWording,
    essential: ['[data-testid*="add-to-cart" i]', '[data-testid="ugpp-main-price"]', '[data-testid="product-title"]', '[data-testid*="checkout" i]', '[data-testid*="fulfillment" i]', 'form[action*="cart" i]', 'button[type="submit"]'].join(','),
    protectedRoots: '[data-testid="maincontent"], [data-testid="main-content-container"], [data-testid="layout-container"], [data-testid="item-stack"], main, [role~="main"]',
    // Only whole badges and complete ad units are known to be self-contained.
    safeUnits: [
      [badge, 'known-badge'],
      ['section', 'membership-banner', node => node.querySelector('[data-testid="wplus-banner-title-cart"]')],
      ['[data-testid="item-addon-services-new"], [data-testid="oneDebitCardBannerLink"], [data-testid="save-with-walmart-plus-badge"], [data-testid="wplus-opt-out-banner"], [data-testid="more-ways-to-pay-component-wrapper"]', 'known-static'],
      ['[data-testid="skyline-ad"], [data-testid="brand-box-ad"], [data-testid="sp"], [data-testid="sb-container"]', 'complete-sponsored-placement']
    ],
    classify(pathname = location.pathname) {
      if (/^\/ip\//.test(pathname)) return 'product';
      if (/^\/(?:search|browse|shop|cp)(?:\/|$)/.test(pathname)) return 'search';
      if (/^\/cart(?:\/|$)/.test(pathname)) return 'cart';
      if (/^\/checkout(?:\/|$)/.test(pathname)) return 'checkout';
      if (/^\/(?:orders|account|purchase-history)(?:\/|$)/.test(pathname)) return 'orders';
      if (pathname === '/' || pathname === '') return 'home';
      return 'other';
    },
    detectors: [
      { id: 'social-proof.badge', patternId: 'pressure.social-proof', pages: ['search', 'product', 'home', 'cart'], selectors: [badge], text: /\bbought since\b|\bin [\d.,]+k?\+? people'?s carts?\b|\bpeople (?:are )?(?:viewing|looking)\b|\b[\d.,]+k?\+? (?:viewed|bought)\b/i, complete: true },
      { id: 'scarcity.badge', patternId: 'pressure.scarcity', pages: ['search', 'product', 'cart'], selectors: [badge], text: /\blow stock\b|\bonly \d+ left\b|\balmost gone\b/i, complete: true },
      { id: 'urgency.badge', patternId: 'pressure.urgency', pages: ['search', 'product'], selectors: [badge], text: /^(?:deal|flash deal|ends (?:in|soon).*)$/i, complete: true },
      { id: 'membership.badge', patternId: 'upsell.store-membership', pages: ['search', 'product', 'cart', 'home'], selectors: [badge], text: /^save with$|walmart\s?\+/i, complete: true },
      { id: 'membership.cart-badge', patternId: 'upsell.store-membership', pages: ['cart', 'search', 'product'], selectors: ['[data-testid="save-with-walmart-plus-badge"]'], complete: true },
      { id: 'membership.checkout-banner', patternId: 'upsell.store-membership', pages: ['checkout'], selectors: ['[data-testid="wplus-opt-out-banner"]'], complete: true },
      { id: 'financial.more-ways-to-pay', patternId: 'upsell.financial-product', pages: ['checkout'], selectors: ['[data-testid="more-ways-to-pay-component-wrapper"]'], complete: true },
      { id: 'membership.cart-banner', patternId: 'upsell.store-membership', pages: ['cart'], selectors: ['[data-testid="wplus-banner-title-cart"]'], unit: node => { const unit = node.closest('section'); return unit && !hasPurchaseControl(unit) ? unit : null; }, complete: true },
      { id: 'plan.protection', patternId: 'upsell.protection-plan', pages: ['product', 'cart'], selectors: ['[data-testid="item-addon-services-new"]'], complete: true },
      { id: 'financial.card', patternId: 'upsell.financial-product', pages: ['product', 'cart', 'checkout', 'home'], selectors: ['[data-testid="oneDebitCardBannerLink"]'], complete: true },
      { id: 'sponsored.placement', patternId: 'sponsorship.placement', pages: ['search', 'product', 'home'], selectors: ['[data-testid="skyline-ad"]', '[data-testid="brand-box-ad"]', '[data-testid="sp"]', '[data-testid="sb-container"]', '[data-ad-component-type]'], complete: true },
      { id: 'reference-price', patternId: 'pricing.reference-price', pages: ['search', 'product'], selectors: ['[data-testid="ugpp-was-price"]'] }
    ]
  });
  EXP.Retailers.register(EXP.WalmartAdapter);
})();

// eBay's markup uses readable class names (s-card, su-styled-text, x-ebay-signal),
// but its pressure cues are plain text spans inside shared containers, so most
// detectors here match a container and then test the wording.
(() => {
  const cardBadge = '.s-card__attribute-row .su-styled-text';
  const itemSignal = '.x-ebay-signal .ux-textspans, #qtyAvailability .ux-textspans';
  const recommendationModule = '.srp-river-answer--ITEMS_CAROUSEL_WITH_COLOR';
  // On the cart, "These are for you" is a headed section wrapping a carousel of other
  // listings; it never contains the cart's own bucket.
  const cartRecommendationModule = 'section:has(h2):has(.carousel):not(:has([data-test-id="cart-bucket"]))';
  const moduleSelector = `${recommendationModule}, ${cartRecommendationModule}`;
  const financing = '[data-testid="PAYMENTS_PROMOTIONS"]';
  // A sponsored store banner above the results: an ad placement box whose link eBay tracks as advertising.
  // Its class names are scrambled; the placement id and the ADV event family are what stay put.
  const adPlacement = `div[id^="placement_"]:has([data-click*='"eventFamily":"ADV"'])`;
  // eBay draws its "Sponsored" tag as a background image on a heading that points
  // at a hidden label (aria-labelledby), so the word itself is never inside the card.
  // A card counts only when one of those labels reads exactly "Sponsored".
  function readsSponsored(id) { return /^sponsored$/i.test((document.getElementById(id)?.textContent || '').trim()); }
  function carriesSponsoredLabel(card) {
    return [...card.querySelectorAll('[aria-labelledby]')].some((label) => label.getAttribute('aria-labelledby').split(/\s+/).some(readsSponsored)) ||
      [...card.querySelectorAll('span, div')].some((label) => !label.childElementCount && /^sponsored$/i.test((label.textContent || '').trim()));
  }
  EXP.EbayAdapter = EXP.createRetailerModule({
    key: 'ebay', label: 'eBay', hosts: ['www.ebay.com', 'ebay.com', 'cart.ebay.com', 'pay.ebay.com'], confidence: 'confirmed',
    essential: ['[data-testid="TOTAL"]', '[data-testid="SUB_TOTAL"]', '[data-testid="PAYMENT_METHODS"]', '[data-testid="KLARNA_BUTTON"]', '[data-testid="CTA_MESSAGE_WRAPPER"]', '#binBtn_btn', '#isCartBtn_btn', '#atcBtn_btn', '.x-bin-action', '.x-atc-action', '.x-msku', '.x-quantity__input', '#qtyTextBox', '[data-testid*="checkout" i]', 'form[action*="checkout" i]', 'button[type="submit"]'].join(','),
    protectedRoots: '#mainContent, #CenterPanel, #RightSummaryPanel, .srp-main, .srp-river, ul.srp-results, main, [role~="main"]',
    purchaseWording: /buy it now|place bid|add to cart|check ?out|make offer|confirm and pay|pay now|continue/i,
    // Recommendation modules carry their own per-listing links; only the page's real controls count.
    modules: moduleSelector,
    // Text spans and complete result modules are self-contained; nothing else is known to be.
    safeUnits: [[`${cardBadge}, ${itemSignal}`, 'known-text-signal'], [moduleSelector, 'complete-module'], [financing, 'known-static'], ['li.s-card', 'complete-sponsored-placement'], [adPlacement, 'complete-sponsored-placement']],
    classify(pathname = location.pathname) {
      if (location.hostname === 'pay.ebay.com') return 'checkout';
      if (/^\/itm\//.test(pathname)) return 'product';
      if (/^\/(?:sch|b)\//.test(pathname)) return 'search';
      if (location.hostname === 'cart.ebay.com' || /^\/(?:cart|sc)(?:\/|$)/.test(pathname)) return 'cart';
      if (/^\/(?:checkout|pay)(?:\/|$)/.test(pathname)) return 'checkout';
      if (/^\/mye\//.test(pathname)) return 'orders';
      if (pathname === '/' || pathname === '') return 'home';
      return 'other';
    },
    detectors: [
      { id: 'social-proof.card', patternId: 'pressure.social-proof', pages: ['search'], selectors: [cardBadge], text: /^[\d,.]+k?\+? (?:sold|watchers?|watching)$/i, complete: true },
      { id: 'social-proof.item', patternId: 'pressure.social-proof', pages: ['product'], selectors: [itemSignal], text: /^(?:in [\d,.]+k?\+? carts?|[\d,.]+k?\+? (?:sold|watchers?|watching)|[\d,.]+k?\+? (?:people|viewers?) .*)$/i, complete: true },
      { id: 'scarcity.card', patternId: 'pressure.scarcity', pages: ['search'], selectors: [cardBadge], text: /^(?:last one|only [\d,]+ left|[\d,]+ left)$/i, complete: true },
      { id: 'scarcity.item', patternId: 'pressure.scarcity', pages: ['product'], selectors: [itemSignal], text: /^(?:last one|only [\d,]+ (?:left|available)|limited quantity)$/i, complete: true },
      { id: 'financial.checkout', patternId: 'upsell.financial-product', pages: ['checkout'], selectors: [financing], complete: true },
      { id: 'recommendation.cart', patternId: 'cross-sell.recommendation', pages: ['cart'], selectors: [cartRecommendationModule], complete: true },
      { id: 'recommendation.module', patternId: 'cross-sell.recommendation', pages: ['search'], selectors: [recommendationModule], complete: true },
      { id: 'sponsored.card', patternId: 'sponsorship.placement', pages: ['search'], selectors: ['li.s-card'], match: carriesSponsoredLabel, complete: true },
      { id: 'sponsored.banner', patternId: 'sponsorship.placement', pages: ['search'], selectors: [adPlacement], complete: true }
    ]
  });
  EXP.Retailers.register(EXP.EbayAdapter);
})();

// Etsy tags many page sections with data-appears-component-name, which is the most
// stable hook it offers. Search cards are v2-listing-card units; an ad is a card
// whose caption reads "Ad by Etsy seller" or "Ad・By <shop>".
(() => {
  const component = (name) => `[data-appears-component-name="${name}"]`;
  const urgencySignal = component('Etsy-Modules-ListingPage-UrgencySignal-RecsRankingApiSpec');
  const financing = component('klarna_osm_messaging');
  const listingCard = '.v2-listing-card';
  const gridCell = 'li.wt-block-grid__item, li.wt-list-unstyled';
  const strikethrough = '.wt-text-strikethrough';
  // Whole recommendation modules carry their own per-item Add to cart links; those
  // are not the shopper's purchase controls, so only the page's real ones count.
  const recommendationModules = [component('Cart_Recommendations_ApiSpec_List'), component('promoted_picks_for_you')].join(', ');
  const adCaption = /^ad(?: by etsy seller|\s?・\s?by\b.*|\s?from shop\b.*)$/i;
  function carriesAdCaption(card) {
    return [...card.querySelectorAll('span, p')].some((label) => !label.childElementCount && adCaption.test((label.textContent || '').trim()));
  }
  // Hide the whole grid cell so no empty gap is left, but only when it holds just this card.
  function adCell(card) { const cell = card.closest(gridCell); return cell && cell.querySelectorAll(listingCard).length === 1 ? cell : null; }
  EXP.EtsyAdapter = EXP.createRetailerModule({
    // Etsy's buttons draw inside their own shadow root from page-wide colour variables; the outlined
    // (secondary) button's dark text and border would vanish on a dark page, so in Dark they take the palette's text.
    theme: Object.freeze({ darkTextVars: ['text', 'border', 'hovered-text', 'hovered-border', 'pressed-text', 'pressed-border'].map((part) => `--clg-color-app-button-secondary-${part}`), darkVarRoots: ':root,[data-clg-mode],[data-clg-theme]' }),
    key: 'etsy', label: 'Etsy', hosts: ['www.etsy.com', 'etsy.com'], confidence: 'confirmed',
    essential: [component('add_to_cart_form'), component('express_checkout_button'), component('variations'), component('price'), 'form[action*="cart" i]', '[data-add-to-cart-button]', '[data-buy-box-region]', 'button[type="submit"]'].join(','),
    protectedRoots: 'main, [role~="main"], #content, #gnav-header-inner, ul.wt-grid, ol.wt-grid',
    purchaseWording: /add to cart|buy it now|check ?out|proceed to|place order|continue/i,
    modules: recommendationModules,
    safeUnits: [[`${urgencySignal}, ${financing}`, 'known-static'], [recommendationModules, 'complete-module'], [`${gridCell}, ${listingCard}`, 'complete-sponsored-placement'], [strikethrough, 'price-text']],
    classify(pathname = location.pathname) {
      if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?listing\//.test(pathname)) return 'product';
      if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:search|c|market|featured)(?:\/|$)/.test(pathname)) return 'search';
      if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?cart(?:\/|$)/.test(pathname)) return 'cart';
      if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:checkout|cart\/checkout)(?:\/|$)/.test(pathname)) return 'checkout';
      if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?your\/(?:purchases|orders)/.test(pathname)) return 'orders';
      if (pathname === '/' || pathname === '') return 'home';
      return 'other';
    },
    detectors: [
      { id: 'sponsored.listing', patternId: 'sponsorship.placement', pages: ['search'], selectors: [listingCard], match: carriesAdCaption, unit: adCell, complete: true },
      { id: 'reference-price.card', patternId: 'pricing.reference-price', pages: ['search'], selectors: [`${listingCard} ${strikethrough}`], complete: true },
      { id: 'reference-price.item', patternId: 'pricing.reference-price', pages: ['product'], selectors: [`${component('price')} ${strikethrough}`], complete: true },
      { id: 'social-proof.item', patternId: 'pressure.social-proof', pages: ['product'], selectors: [urgencySignal], text: /\bcarts?\b|\bpeople\b|\bviewing\b|\bbought\b|\bpopular now\b|\bbestseller\b/i, complete: true },
      { id: 'scarcity.item', patternId: 'pressure.scarcity', pages: ['product'], selectors: [urgencySignal], text: /\bonly \d+ left\b|\blow in stock\b|\balmost gone\b|\bselling fast\b/i, complete: true },
      { id: 'recommendation.module', patternId: 'cross-sell.recommendation', pages: ['cart'], selectors: [recommendationModules], complete: true },
      { id: 'financial.klarna', patternId: 'upsell.financial-product', pages: ['product', 'cart'], selectors: [financing], complete: true }
    ]
  });
  EXP.Retailers.register(EXP.EtsyAdapter);
})();

// Target names its parts with data-test and data-module-type. A sponsored result looks like every other one and says so only
// in its last line of text; ads and sponsored carousels sit among the results in a cell of their own.
(() => {
  const grid = '[data-test="ListingPageProductGrid"]', result = '[data-test="ListingPageProductListing"]';
  const ad = '[data-module-type="ListingPageDisplayAd"]', carousel = '[data-test="recommended-products-carousel"][data-focusid*="sponsored"]';
  const readsSponsored = card => [...card.querySelectorAll('[data-test="text-quill"]')].some(line => /^sponsored$/i.test(line.textContent.trim()));
  EXP.TargetAdapter = EXP.createRetailerModule({
    key:'target', label:'Target', hosts:['www.target.com','target.com'],
    // The cart icon is drawn from an external sprite whose dark grey no stylesheet can reach; in Dark it is inverted.
    theme:Object.freeze({ darkInvert:['svg:has(> use[href*="/cart.svg#"])'] }),
    essential:'form[action*="cart" i],[data-test="shippingButton"],[data-test="orderPickupButton"],[data-test="scheduledDeliveryButton"],[data-test*="checkout" i],[data-test*="placeOrder" i]',
    purchaseWording:/add to cart|buy now|check ?out|place order|pick it up|ship it|deliver it|pre-?order|continue/i,
    protectedRoots:`main,[role~="main"],header,nav,footer,#pageBodyContainer,${grid}`,
    // A sponsored item's own buttons are not the shopper's purchase controls.
    modules:`${result},${grid} > div,${ad}`,
    routes:[[/^\/checkout(?:\/|$)/,'checkout'],[/^\/(?:cart|co-cart)(?:\/|$)/,'cart'],[/^\/p\//,'product'],[/^\/(?:s|c)(?:\/|$)/,'search']],
    detectors:[
      { id:'sponsored.result', patternId:'sponsorship.placement', pages:['search'], selectors:[result], match:readsSponsored, complete:true, confidence:'confirmed' },
      { id:'sponsored.cell', patternId:'sponsorship.placement', pages:['search'], selectors:[`${grid} > div`], match:cell => !cell.matches(result) && !cell.querySelector(result) && Boolean(cell.querySelector(`${ad},${carousel}`)), complete:true, confidence:'confirmed' },
      { id:'sponsored.ad', patternId:'sponsorship.placement', pages:['search'], selectors:[ad], match:node => !node.closest(grid), complete:true, confidence:'confirmed' },
      { id:'sponsored', patternId:'sponsorship.placement', pages:['home','search','product'], selectors:['[data-test="sponsoredLabel"]','[data-test="sponsored-label"]'], text:/^sponsored$/i },
      { id:'scarcity', patternId:'pressure.scarcity', pages:['product','search','cart'], selectors:['[data-test="low-stock-message"]','[data-test="availabilityMessage"]'], text:/only \d+ left|low stock|almost gone/i },
      { id:'scarcity.result', patternId:'pressure.scarcity', pages:['search'], selectors:[`${result} [data-test="text-quill"]`], text:/^only \d+ left\b/i },
      { id:'urgency', patternId:'pressure.urgency', pages:['product','search'], selectors:['[data-test="promotion-message"]','[data-test="deal-end-message"]'], text:/limited time|ends? (?:today|soon|in)/i },
      { id:'membership', patternId:'upsell.store-membership', pages:['home','product','cart'], selectors:['[data-test="circle360-promotion"]','[data-test="circle-card-promotion"]'], text:/target circle|circle 360/i, complete:true },
      { id:'financing', patternId:'upsell.financial-product', pages:['product','cart'], selectors:['[data-test="affirm-message"]','[data-test="afterpay-message"]'], text:/affirm|afterpay|pay in/i },
      { id:'recommendations', patternId:'cross-sell.recommendation', pages:['product','cart'], selectors:['[data-test="recommendation-module"]'], complete:true }
    ]
  });
  EXP.Retailers.register(EXP.TargetAdapter);
})();

// Best Buy names its parts with data-testid. Everything sponsored has a name that starts with "sponsored-"; ads sit in a
// placement of their own, which takes a whole row among the results.
(() => {
  const listing = '[data-testid="sponsored-listing"]', carousels = '[data-testid="sponsored-sbb"],[data-testid="sponsored-bottom-carousel"]';
  const placement = '[data-component-name="DisplayAdUniversalPlacement"]', row = '.product-list-item.full-width', performance = '[data-testid="upa-performance-root"]';
  const holdsAd = node => Boolean(node.querySelector('[data-testid^="sponsored-"]'));
  EXP.BestBuyAdapter = EXP.createRetailerModule({
    key:'bestbuy', label:'Best Buy', hosts:['www.bestbuy.com','bestbuy.com'],
    essential:'form[action*="cart" i],.fulfillment-add-to-cart-button,[data-testid^="pdp-add-to-cart"],[data-testid*="checkout" i]',
    purchaseWording:/add to cart|buy now|check ?out|place order|pick ?up|pre-?order|continue/i,
    protectedRoots:'main,[role~="main"],header,nav,footer,ul.product-grid-view-container',
    // A sponsored item's own buttons are not the shopper's purchase controls.
    modules:[listing,carousels,placement,row,performance].join(','),
    routes:[[/^\/checkout(?:\/|$)/,'checkout'],[/^\/cart(?:\/|$)/,'cart'],[/^\/site\/(?:[^/]+\/)*\d+\.p$/,'product'],[/^\/product\/[^/]+\/[^/]+/,'product'],[/^\/site\/searchpage\.jsp$/,'search']],
    detectors:[
      { id:'sponsored.result', patternId:'sponsorship.placement', pages:['search'], selectors:[listing], complete:true, confidence:'confirmed' },
      { id:'sponsored.carousel', patternId:'sponsorship.placement', pages:['search'], selectors:[carousels], complete:true, confidence:'confirmed' },
      { id:'sponsored.row', patternId:'sponsorship.placement', pages:['search'], selectors:[row], match:node => Boolean(node.querySelector(placement)) && holdsAd(node), complete:true, confidence:'confirmed' },
      { id:'sponsored.ad', patternId:'sponsorship.placement', pages:['search'], selectors:[placement], match:node => !node.closest(row) && holdsAd(node), complete:true, confidence:'confirmed' },
      { id:'sponsored.links', patternId:'sponsorship.placement', pages:['search'], selectors:[performance], match:node => Boolean(node.querySelector('[data-testid^="taboola-"]')), complete:true, confidence:'confirmed' },
      { id:'sponsored', patternId:'sponsorship.placement', pages:['home','search','product'], selectors:['.sponsored-label','[data-testid="sponsored-label"]'], text:/^sponsored$/i },
      { id:'scarcity', patternId:'pressure.scarcity', pages:['product','search'], selectors:['.availability-message','[data-testid="low-stock-message"]'], text:/only \d+ left|low stock|almost gone/i },
      { id:'urgency', patternId:'pressure.urgency', pages:['product','search'], selectors:['.offer-end-date','.deal-ending','[data-testid="price-block-deal-expiration-timer-message"]'], text:/limited time|ends? (?:today|tomorrow|soon|in)/i },
      { id:'membership', patternId:'upsell.store-membership', pages:['home','product','cart'], selectors:['.my-best-buy-membership-promotion','[data-testid="membership-promotion"]'], text:/my best buy|membership|total|plus/i, complete:true },
      { id:'financing', patternId:'upsell.financial-product', pages:['product','cart'], selectors:['.financing-offer','.credit-card-offer'], text:/financing|credit card|monthly|payments/i },
      { id:'protection', patternId:'upsell.protection-plan', pages:['product','cart'], selectors:['.gsp-offer','[data-testid="protection-plan-promotion"]'], text:/protection|geek squad/i },
      { id:'recommendations', patternId:'cross-sell.recommendation', pages:['product','cart'], selectors:['.recommendation-carousel','.shop-related-items'], complete:true },
      { id:'reference-price', patternId:'pricing.reference-price', pages:['product','search'], selectors:['.pricing-price__regular-price','[data-testid="price-block-regular-price"]'] }
    ]
  });
  EXP.Retailers.register(EXP.BestBuyAdapter);
})();

// Shopify storefronts share no domain and no class names, so this adapter recognises the platform from the markers
// Shopify writes into every storefront, and finds placements by theme section ids, structure and wording.
EXP.ShopifyAdapter = (() => {
  const STOREFRONT = '#shopify-features,meta[name="shopify-digital-wallet"],meta[name="shopify-checkout-api-token"]';
  const CHECKOUT = /\/checkouts?(?:\/|$)/;
  const ALL_PAGES = ['home', 'search', 'product', 'cart', 'other'];
  // Text detectors only accept short nodes, so a wrapper that happens to hold the words is never dimmed whole.
  const short = (words) => new RegExp(`^(?=[\\s\\S]{1,160}$)[\\s\\S]*?(?:${words})`, 'i');
  const PROMOTION = /sign ?up|subscribe|newsletter|join|\d+ ?% off|discount|unlock|exclusive|be the first|first order|vip|rewards/i;
  const NOT_PROMOTION = /back in stock|notify me|restock|wait ?list|sign ?in|log ?in|password|track (?:your )?order|shipping address|payment/i;
  const PURCHASE = /add to cart|buy now|checkout|place order/i;
  let storefront = null;
  function isStorefront() {
    if (storefront !== null) return storefront;
    const found = Boolean(document.querySelector(STOREFRONT));
    if (document.readyState !== 'loading') storefront = found;
    return found;
  }
  const base = EXP.createRetailerModule({
    key:'shopify', label:'Shopify Store', hosts:[],
    eligible: () => !CHECKOUT.test(location.pathname) && isStorefront(),
    routes:[[CHECKOUT,'checkout'],[/^\/cart(?:\/|$)/,'cart'],[/\/products\//,'product'],[/^\/(?:collections|search)(?:\/|$)/,'search']],
    detectors:[
      { id:'urgency', patternId:'pressure.urgency', pages:ALL_PAGES, selectors:['countdown-timer','[class*="countdown" i]','[class*="timer" i]'], text:short('ends? (?:today|soon|in)|limited time|hurry|offer ends|sale ends') },
      { id:'scarcity', patternId:'pressure.scarcity', pages:['product','search','cart'], selectors:['[class*="inventory" i]','[class*="stock" i]'], text:short('only \\d+ left|low stock|almost gone|selling fast') },
      { id:'social-proof', patternId:'pressure.social-proof', pages:ALL_PAGES, selectors:['[class*="sales-pop" i]','[class*="social-proof" i]','[class*="recent-sale" i]','[class*="viewers" i]'], text:short('\\d+ (?:people|others|customers|shoppers)|bought|viewing|in (?:their )?carts?') },
      { id:'recommendations', patternId:'cross-sell.recommendation', pages:['product','cart'], selectors:['product-recommendations','.product-recommendations','complementary-products','.frequently-bought-section','[class*="frequently-bought" i]'], complete:true }
    ]
  });
  const verified = new WeakSet();
  let epoch = 0;
  function query(root, selector) { try { return [...(root.matches?.(selector) ? [root] : []), ...(root.querySelectorAll?.(selector) || [])]; } catch { return []; } }
  const purchaseControls = (node) => Boolean(node.querySelector('form[action*="/cart"],form[action*="/checkout"],form[action*="/account"]') || [...node.querySelectorAll('a,button,input[type="submit"]')].some((control) => PURCHASE.test(control.textContent || control.value || control.getAttribute('aria-label') || '')));
  function evidence(node, id, patternId) {
    verified.add(node);
    const detectorId = `shopify.${id}`;
    EXP.Audit?.detected?.(node, { detectorId, patternId, confidence:'confirmed', structuralSafe:true, structuralReason:'verified-placement' });
    return Object.freeze({ detectorId, evidenceId:detectorId, patternId, pageType:base.classify(), node, signals:['shopify-structure'], exclusions:[], essentialOverlap:false, structuralSafe:true, structuralReason:'verified-placement', confidence:'confirmed', epoch });
  }
  // A theme's announcement section, or its announcement-bar element when the section id says nothing.
  // Some themes name it a banner (allbirds: "…__global-banner"); only header-group sections count, so a hero image-banner in the page body never does.
  const ANNOUNCEMENT_SECTION = '[id^="shopify-section-"][id*="announcement"],.shopify-section-group-header-group[id^="shopify-section-"][id*="banner"]';
  function announcementBars(roots) {
    const found = new Set();
    for (const root of roots) {
      for (const node of query(root, ANNOUNCEMENT_SECTION)) found.add(node);
      for (const node of query(root, 'announcement-bar,.announcement-bar')) if (!node.closest(ANNOUNCEMENT_SECTION) && !node.parentElement?.closest('announcement-bar,.announcement-bar')) found.add(node);
      for (const node of [root.closest?.(ANNOUNCEMENT_SECTION)]) if (node) found.add(node);
    }
    return [...found].filter((node) => node.isConnected && !node.querySelector('input,select,textarea') && !purchaseControls(node));
  }
  // The outermost fixed layer around an email or phone field, so the backdrop goes with the form.
  function fixedLayer(field) {
    let layer = null;
    for (let node = field.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) if (getComputedStyle(node).position === 'fixed') layer = node;
    return layer;
  }
  // A pop-up hidden while the page is scroll-locked would leave the page stuck, unless the lock is a known provider's.
  const scrollLocked = () => [document.body, document.documentElement].some((node) => node && /hidden|clip/.test(getComputedStyle(node).overflowY));
  // Only a layer the visitor can see now: a template the theme opens later, or a drawer parked off screen, stays the theme's.
  function onScreen(layer) {
    const style = getComputedStyle(layer);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return false;
    const box = layer.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && box.right > 0 && box.bottom > 0 && box.left < innerWidth && box.top < innerHeight;
  }
  // Pop-ups often enter transparent and fade in, which changes no element WARD watches. A transparent layer that is
  // already in place is looked at again a few times; one that never becomes visible is left alone.
  const FADE_RECHECKS = [400, 1200, 3000];
  const fadeChecks = new WeakMap();
  function recheckFade(layer) {
    const style = getComputedStyle(layer);
    if (style.display === 'none' || !(Number(style.opacity) === 0 || style.visibility === 'hidden')) return;
    const attempt = fadeChecks.get(layer) || 0;
    if (attempt >= FADE_RECHECKS.length) return;
    fadeChecks.set(layer, attempt + 1);
    const at = epoch;
    setTimeout(() => { if (at === epoch && layer.isConnected) EXP.Engine.processBatch([layer]); }, FADE_RECHECKS[attempt]);
  }
  // A menu drawer can carry a newsletter block; site navigation is never a sign-up pop-up.
  const navigation = (layer) => Boolean(layer.querySelector('nav,[role="navigation"],[role="menu"]')) || layer.querySelectorAll('a[href]').length > 3;
  // Sign-up providers that lock scrolling themselves when they open, and exactly what each writes (both captured live,
  // October 2026). While WARD hides one of their pop-ups it takes back only that lock, and puts it back when the pop-up
  // is shown again. Any other lock still hands the pop-up back.
  const PROVIDERS = [
    // Attentive draws its unit in a full-window iframe WARD cannot read, and writes the lock inline on <html> and <body>.
    { id:'attentive', marker:'iframe#attentive_creative,iframe[src*=".attn.tv/"]', frame:true, styles:true },
    // Klaviyo marks its modal pop-ups and locks with a body class; its first step often has no email field yet.
    { id:'klaviyo', marker:'[data-kl-scroll-locking-modal="true"]', lockClass:'klaviyo-prevent-body-scrolling' }
  ];
  const providerOf = (layer) => PROVIDERS.find((provider) => layer.matches(provider.marker) || layer.querySelector(provider.marker));
  // null means temporarily invisible: retain the saved lock without releasing or restoring it.
  function providerActive(layer, provider) {
    let transparent = false;
    const active = layer.isConnected && query(layer, provider.marker).some((marker) => {
      let fading = false;
      for (let node = marker; node; node = node.parentElement) {
        const style = getComputedStyle(node), wardHidden = node === layer && node.dataset.wardAction === 'hide';
        if (!wardHidden && (node.hidden || node.getAttribute('aria-hidden') === 'true' || style.display === 'none')) return false;
        if (wardHidden && node.style.display === 'none' && node.style.getPropertyPriority('display') !== 'important') return false;
        if (style.visibility === 'hidden' || Number(style.opacity) === 0) fading = true;
        if (node === layer) break;
      }
      if (fading) { transparent = true; return false; }
      return true;
    });
    return active ? true : transparent ? null : false;
  }
  const outermostFixed = (node) => fixedLayer(node) || (getComputedStyle(node).position === 'fixed' ? node : null);
  // Many stores lock scrolling after the pop-up appears. Once that happens, the hidden pop-up is handed back for good.
  const hiddenLayers = new Set();
  const hiddenByWard = (layer) => hiddenLayers.has(layer) && layer.dataset.wardAction === 'hide';
  const returned = new WeakSet();
  const released = new Map();
  const MAX_RELEASES = 5;
  let lockWatch = null;
  const pageNodes = () => [document.documentElement, document.body].filter(Boolean);
  const providerLocked = (provider) => provider.lockClass ? document.body.classList.contains(provider.lockClass) : pageNodes().some((node) => /hidden|clip/.test(`${node.style.overflow} ${node.style.overflowY}`));
  function release(layer, provider) {
    const record = released.get(layer) || { provider, count:0, saved:new Map(), removedClass:false };
    released.set(layer, record);
    if (!providerLocked(provider)) return true;
    if (provider.styles && !(document.documentElement.style.overflow === 'hidden' && document.body.style.overflow === 'hidden' && document.body.style.position === 'absolute' && document.body.style.inset === '0px')) return false;
    if (++record.count > MAX_RELEASES) return false;
    if (provider.lockClass) { document.body.classList.remove(provider.lockClass); record.removedClass = true; }
    if (provider.styles) for (const node of pageNodes()) {
      const saved = record.saved.get(node) || new Map();
      record.saved.set(node, saved);
      for (const name of node === document.body ? ['overflow', 'position', 'inset'] : ['overflow']) {
        const value = node.style.getPropertyValue(name);
        if (!value) continue;
        if (!saved.has(name)) saved.set(name, [value, node.style.getPropertyPriority(name)]);
        node.style.removeProperty(name);
      }
    }
    return true;
  }
  function relock(layer, stopping = false) {
    const record = released.get(layer);
    const active = record && providerActive(layer, record.provider);
    if (active === null && !stopping) return;
    released.delete(layer);
    if (!record || active === false) return;
    if (record.removedClass) document.body.classList.add(record.provider.lockClass);
    for (const [node, saved] of record.saved) for (const [name, [value, priority]] of saved) {
      if (node.style.getPropertyValue(name) || (name === 'inset' && ['top', 'right', 'bottom', 'left'].some((side) => node.style.getPropertyValue(side))) || (name === 'overflow' && (node.style.overflowX || node.style.overflowY))) continue;
      node.style.setProperty(name, value, priority);
    }
  }
  function giveBackAll() {
    for (const layer of hiddenLayers) { returned.add(layer); EXP.Actions.restoreNode(layer); }
    stopLockWatch();
  }
  // Runs on every class or style change of <html>, <body> and the hidden pop-ups.
  function reconcile() {
    for (const layer of hiddenLayers) {
      const provider = providerOf(layer);
      const active = provider ? providerActive(layer, provider) : false;
      if (active === false) { released.delete(layer); continue; }
      if (active === null) continue;
      if (layer.dataset.wardAction !== 'hide') { relock(layer); continue; }
      if (layer.dataset.wardAction === 'hide' && !release(layer, provider)) return giveBackAll();
    }
    if (scrollLocked() && [...hiddenLayers].some((layer) => layer.dataset.wardAction === 'hide')) giveBackAll();
  }
  function watchLock(layer) {
    hiddenLayers.add(layer);
    if (!lockWatch) {
      lockWatch = new MutationObserver(reconcile);
      for (const node of pageNodes()) lockWatch.observe(node, { attributes:true, attributeFilter:['style', 'class'] });
    }
    if (providerOf(layer)) lockWatch.observe(layer, { childList:true, subtree:true, attributes:true, attributeFilter:['data-ward-action', 'data-kl-scroll-locking-modal', 'style', 'class', 'hidden', 'aria-hidden', 'id', 'src'] });
  }
  function stopLockWatch() {
    lockWatch?.disconnect(); lockWatch = null;
    for (const layer of [...released.keys()]) relock(layer, true);
    hiddenLayers.clear();
  }
  function signupPopups(roots) {
    const found = new Set(), locked = scrollLocked();
    const eligible = (layer) => layer && !found.has(layer) && !returned.has(layer) && !layer.closest('[data-exp-owned="1"]') && !navigation(layer) && !layer.querySelector('input[type="password"]') && !purchaseControls(layer);
    const promotional = (layer) => { const text = (layer.textContent || '').replace(/\s+/g, ' '); return PROMOTION.test(text) && !NOT_PROMOTION.test(text); };
    for (const root of roots) {
      for (const field of query(root, 'input[type="email"],input[type="tel"],input[name*="email" i]')) {
        const layer = fixedLayer(field);
        if (!eligible(layer) || (locked && !providerOf(layer))) continue;
        // Hidden by WARD, a pop-up has no size. It stays found, or the next change on the page would bring it back.
        if (!onScreen(layer) && !(hiddenByWard(layer) && !providerOf(layer))) { recheckFade(layer); continue; }
        if (promotional(layer)) found.add(layer);
      }
      for (const provider of PROVIDERS) for (const marker of query(root, provider.marker)) {
        const layer = outermostFixed(marker), shown = provider.frame ? marker : layer;
        // An iframe's words cannot be read; Attentive's frame is itself the evidence, and it must be on screen.
        if (!eligible(layer)) continue;
        // Our hidden ancestor gives the iframe an empty rectangle. Keep its detection until
        // the provider actually closes; otherwise the next scan restores it and its scroll lock.
        const managedHidden = hiddenByWard(layer) && providerActive(layer, provider) !== false;
        if (!onScreen(shown) && !managedHidden) { recheckFade(shown); continue; }
        if (provider.frame || promotional(layer)) found.add(layer);
      }
    }
    return [...found];
  }
  function detect(roots = [document]) {
    const found = base.detect(roots);
    if (!base.eligible() || base.classify() === 'checkout') return found;
    const seen = new Set(found.map((item) => item.node));
    for (const node of announcementBars(roots)) if (!seen.has(node)) { seen.add(node); found.push(evidence(node, 'announcement-bar', 'promotion.announcement-bar')); }
    for (const node of signupPopups(roots)) if (!seen.has(node)) { seen.add(node); watchLock(node); found.push(evidence(node, 'signup-popup', 'pressure.signup-popup')); }
    return found;
  }
  return Object.freeze({ ...base,
    patternIds:Object.freeze([...base.patternIds, 'pressure.signup-popup', 'promotion.announcement-bar']),
    detect,
    structuralSafety:(node) => verified.has(node) && node.isConnected ? { safe:true, reason:'verified-placement' } : base.structuralSafety(node),
    nextEpoch() { epoch++; return base.nextEpoch(); },
    cleanup() { epoch++; storefront = null; stopLockWatch(); base.cleanup(); }
  });
})();
EXP.Retailers.register(EXP.ShopifyAdapter);

EXP.Activity = (() => {
  const active = new Map();
  const totals = { interventions: 0, couponsConfirmed: 0, couponsSkipped: 0, couponsFailed: 0, structuralCollapseSkipped: 0 };
  const reveals = [];
  const structuralSkipReasons = {};
  let structuralSkippedNodes = new WeakSet();
  function apply(id, data) { const existing = active.get(id); active.set(id, { patternId: data.patternId, category: data.category, action: data.action, confidence: data.confidence, revealed: false }); if (!existing) totals.interventions += 1; }
  function remove(id) { active.delete(id); }
  function reveal(id) { const item = active.get(id); if (!item || item.revealed) return; item.revealed = true; reveals.push({ patternId: item.patternId, action: item.action, at: Date.now() }); if (reveals.length > 20) reveals.shift(); }
  function conceal(id) { const item = active.get(id); if (item) item.revealed = false; }
  function coupon(result) { if (result === 'confirmed') totals.couponsConfirmed += 1; else if (result === 'skipped') totals.couponsSkipped += 1; else totals.couponsFailed += 1; }
  function structuralSkip(node, reason = 'unsafe-structural-target') { if (node && structuralSkippedNodes.has(node)) return; if (node) structuralSkippedNodes.add(node); totals.structuralCollapseSkipped += 1; structuralSkipReasons[reason] = (structuralSkipReasons[reason] || 0) + 1; }
  function snapshot() { const breakdown = {}; for (const item of active.values()) { const key = `${item.category}:${item.action}`; breakdown[key] = (breakdown[key] || 0) + 1; } return { active: active.size, breakdown, totals: { ...totals }, structuralSkipsByReason: { ...structuralSkipReasons }, reveals: reveals.map((item) => ({ ...item })) }; }
  function resetRoute() { active.clear(); structuralSkippedNodes = new WeakSet(); }
  return Object.freeze({ apply, remove, reveal, conceal, coupon, structuralSkip, snapshot, resetRoute });
})();

// Shared color math retained from the suite's existing theme engine.
EXP.SiteColor = (() => {
  const cache=new Map();
  let context;
  function parse(value) {
    const raw = String(value || '').trim();
    if (!raw || /^(transparent|none|inherit|initial|unset|currentcolor)$/i.test(raw)) return null;
    const key = raw.toLowerCase();
    if (cache.has(key)) return cache.get(key);
    try {
      context ||= (() => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        return canvas.getContext('2d', { willReadFrequently: true });
      })();
      if (!context) return null;
      context.fillStyle = '#000';
      context.fillStyle = raw;
      const normalized = String(context.fillStyle);
      let result = null;
      if (/^#[0-9a-f]{6}$/i.test(normalized)) {
        result = {
          r: parseInt(normalized.slice(1, 3), 16),
          g: parseInt(normalized.slice(3, 5), 16),
          b: parseInt(normalized.slice(5, 7), 16),
          a: 1,
        };
      } else {
        const match = normalized.match(/^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/i);
        if (match) result = { r: +match[1], g: +match[2], b: +match[3], a: match[4] === undefined ? 1 : +match[4] };
        // The canvas keeps oklch()/oklab()/lab()/color() as written, so paint a pixel and read its sRGB value.
        else if (/^(?:oklch|oklab|lch|lab|hwb|color)\(/i.test(normalized)) {
          context.clearRect(0, 0, 1, 1);
          context.fillRect(0, 0, 1, 1);
          const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
          result = { r, g, b, a: Math.round(alpha / 255 * 1000) / 1000 };
        }
      }
      cache.set(key, result);
      if (cache.size > 512) cache.delete(cache.keys().next().value);
      return result;
    } catch {
      return null;
    }
  }

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const linear = (channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (color) => color ? 0.2126 * linear(color.r) + 0.7152 * linear(color.g) + 0.0722 * linear(color.b) : 0;
  const saturation = (color) => color ? (Math.max(color.r, color.g, color.b) - Math.min(color.r, color.g, color.b)) / 255 : 0;
  const contrastRatio = (left, right) => {
    const a = luminance(typeof left === 'string' ? parse(left) : left);
    const b = luminance(typeof right === 'string' ? parse(right) : right);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  };
  const rgba = (color) => color.a < 0.999 ? `rgba(${color.r}, ${color.g}, ${color.b}, ${Math.round(color.a * 1000) / 1000})` : `rgb(${color.r}, ${color.g}, ${color.b})`;

  function mix(left, right, amount) {
    const a = parse(left);
    const b = parse(right);
    if (!a || !b) return right || left;
    const t = clamp(amount);
    return rgba({
      r: Math.round(a.r + (b.r - a.r) * t),
      g: Math.round(a.g + (b.g - a.g) * t),
      b: Math.round(a.b + (b.b - a.b) * t),
      a: a.a + (b.a - a.a) * t,
    });
  }

  function composite(foregroundColor, backgroundColor) {
    const fg = typeof foregroundColor === 'string' ? parse(foregroundColor) : foregroundColor;
    const bg = typeof backgroundColor === 'string' ? parse(backgroundColor) : backgroundColor;
    if (!fg) return bg;
    if (!bg || fg.a >= 0.999) return { ...fg, a: 1 };
    const fa = clamp(fg.a), ba = clamp(bg.a);
    const a = fa + ba * (1 - fa);
    if (a <= 0.001) return { r: 0, g: 0, b: 0, a: 0 };
    return {
      r: Math.round((fg.r * fa + bg.r * ba * (1 - fa)) / a),
      g: Math.round((fg.g * fa + bg.g * ba * (1 - fa)) / a),
      b: Math.round((fg.b * fa + bg.b * ba * (1 - fa)) / a),
      a,
    };
  }

  function background(value, theme, parentBackground = theme.page) {
    let source = parse(value);
    if (!source || source.a < 0.08) return value;
    // A translucent layer (an overlay scrim, a hover tint) is matched as it looks over its parent but keeps
    // its own transparency, so the page under it stays visible.
    const alpha = source.a;
    if (alpha < 0.999) source = composite(source, parse(parentBackground) || parse(theme.page));
    const keepAlpha = (color) => { if (alpha >= 0.999) return color; const parsed = parse(color); return parsed ? rgba({ ...parsed, a: alpha }) : color; };
    const l = luminance(source);
    const sat = saturation(source);
    const low = parse(theme.page);
    const high = parse(theme.overlay || theme.raised || theme.surface);
    if (!low || !high) return keepAlpha(theme.surface);
    const sourceDepth = clamp((l - 0.08) / 0.92);
    // Keep structural depth visible even in very dark/high-contrast palettes.
    const depth = 0.28 + sourceDepth * 0.66;
    const neutralTarget = mix(theme.page, theme.overlay || theme.raised || theme.surface, depth);
    // Structural backgrounds belong to the selected palette. Source saturation is
    // useful for recognizing hierarchy, but must not tint whole interfaces toward the site's
    // brand color. Semantic color is preserved by foreground/status/artwork paths instead.
    if (sat < 0.12) return keepAlpha(neutralTarget);
    const chromaLift = clamp(sat * 0.12, 0.02, 0.08);
    return keepAlpha(mix(neutralTarget, theme.raised || theme.surface, chromaLift));
  }

  function ensureContrast(candidate, backgroundValue, theme, minimum = 4.5) {
    const bg = parse(backgroundValue);
    const fg = parse(candidate);
    if (!bg || !fg) return candidate;
    const effective = fg.a < 0.999 ? composite(fg, bg) : fg;
    if (contrastRatio(effective, bg) >= minimum) return candidate;
    const start = rgba({ ...effective, a: 1 });
    const light = parse(theme.text || '#ffffff');
    const dark = parse(theme.page || '#000000');
    const lightRatio = light ? contrastRatio(light, bg) : 0;
    const darkRatio = dark ? contrastRatio(dark, bg) : 0;
    let target = lightRatio >= darkRatio ? theme.text : theme.page;
    if (!parse(target)) return candidate;
    // A colored fill the site keeps (a blue banner) can sit where neither palette end reaches the minimum;
    // plain white or black is the furthest any text can go.
    if (Math.max(lightRatio, darkRatio) < minimum) target = contrastRatio(parse('#ffffff'), bg) >= contrastRatio(parse('#000000'), bg) ? '#ffffff' : '#000000';
    let best = target;
    for (let step = 1; step <= 20; step += 1) {
      const mixed = mix(start, target, step / 20);
      best = mixed;
      if (contrastRatio(mixed, bg) >= minimum) break;
    }
    return best;
  }

  function foreground(value, theme, backgroundValue = theme.page, minimum = 4.5) {
    const source = parse(value);
    if (!source || source.a < 0.08) return value;
    const l = luminance(source);
    const sat = saturation(source);
    const candidate = sat > 0.2 && l > 0.08
      ? mix(theme.muted, rgba({ ...source, a: 1 }), Math.min(0.38, sat * 0.42))
      : (l < 0.5 ? theme.text : mix(theme.text, theme.muted, 0.22));
    return ensureContrast(candidate, backgroundValue, theme, minimum);
  }


  return Object.freeze({parse,rgba,luminance,saturation,contrastRatio,mix,composite,background,foreground,ensureContrast});
})();

// WARD's colour engine: recolours a store by rewriting its stylesheet rules instead of reading each element.
// For every rule that sets a colour it emits a rule with the same selector and the palette's colour, in one
// stylesheet placed after the store's own. The browser then applies hover states, lazy content and
// pseudo-elements itself, so nothing is recomputed when the page scrolls or changes.
EXP.SiteRules = (() => {
  const C = EXP.SiteColor;
  const INLINE = 'data-exp-ward-inline', PREFIX = '--exp-ward-';
  const BG = 'bg', FG = 'fg', LINE = 'ln';
  // Longhands the engine re-emits, with the role their colours play.
  const ROLE = new Map([
    ['background-color', BG], ['background-image', BG],
    ['color', FG], ['-webkit-text-fill-color', FG], ['caret-color', FG], ['text-decoration-color', FG], ['fill', FG], ['stroke', FG],
    ['border-top-color', LINE], ['border-right-color', LINE], ['border-bottom-color', LINE], ['border-left-color', LINE],
    ['border-block-start-color', LINE], ['border-block-end-color', LINE], ['border-inline-start-color', LINE], ['border-inline-end-color', LINE],
    ['outline-color', LINE], ['column-rule-color', LINE],
    ['box-shadow', 'shadow'], ['mix-blend-mode', 'blend'],
  ]);
  // A shorthand holding var() leaves its longhands empty, so it is re-emitted whole.
  const SHORTHANDS = new Map([['background', BG], ['border', LINE], ['border-color', LINE], ['border-top', LINE], ['border-right', LINE], ['border-bottom', LINE], ['border-left', LINE], ['outline', LINE]]);
  const KEYWORD = /^(inherit|initial|unset|revert|revert-layer|transparent|currentcolor|none|auto)$/i;
  const COLOR_TOKEN = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color)a?\([^()]*\)/gi;
  const CHANNELS = /^(\d{1,3})(\s*,\s*|\s+)(\d{1,3})\2(\d{1,3})$/;
  const LINK = /(^|[\s>+~,(])a(?=[.:#\[\s,>+~)]|$)/i;
  // Rules aimed at pictures keep the store's colours: a product photo needs its own white plate.
  const MEDIA = /(^|[\s>+~,(])(img|picture|video|canvas)(?=[.:#\[\s,>+~)]|$)/i;
  const CONTROL = /(^|[\s>+~,(])(button|select)(?=[.:#\[\s,>+~)]|$)|\[role=["']?button/i, FIELD = /(^|[\s>+~,(])(input|textarea)(?=[.:#\[\s,>+~)]|$)/i;

  const BUTTON = /(^|[\s>+~,(])(button)(?=[.:#\[\s,>+~)]|$)|\[role=["']?button|[.#][\w-]*(?:button|btn)/i;
  const BADGE = /[.#][\w-]*(?:badge|pill|chip|tag)\b/i;
  const SWATCH = /swatch/i;
  const KINDS = [LINK, MEDIA, CONTROL, FIELD, BUTTON, BADGE];
  // Splits a selector list at its top-level commas.
  function splitList(text) {
    const parts = []; let depth = 0, quote = '', start = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quote) { if (ch === '\\') i++; else if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth--;
      else if (ch === ',' && !depth) { parts.push(text.slice(start, i).trim()); start = i + 1; }
    }
    parts.push(text.slice(start).trim());
    return parts.filter(Boolean);
  }

  let palette = null, theme = null, style = null, running = false, timer = 0, poll = 0, observer = null, signature = '', stopSystem = null;
  const sheetText = new WeakMap(), copies = new Map();
  // Remembers which inline colours were already converted; emptied by stop() because stop() undoes them.
  let inlineSeen = new WeakMap();
  const stats = { engine: 'rules', builds: 0, sheets: 0, rules: 0, blocked: 0, fetched: 0, inline: 0, lastMs: 0, maxMs: 0 };

  // The shared parser reads an invalid value as black, so raw stylesheet text is checked first.
  const isColor = text => !!text && !text.includes('var(') && !KEYWORD.test(text) && CSS.supports('color', text);
  const color = text => isColor(text) ? C.parse(text) : null;
  const names = new Map();
  const named = word => { const key = word.toLowerCase(); if (!names.has(key)) names.set(key, isColor(key)); return names.get(key); };
  const neutral = color => color && C.saturation(color) < .15;
  const clear = color => !color || color.a < .001;
  const withAlpha = (value, alpha) => { const c = C.parse(value); return c && alpha < .999 ? C.rgba({ ...c, a: alpha }) : value; };
  // A saturated fill (a purchase button, a deal badge) is the store's meaning, not its chrome: it stays.
  // Washed-out pastel tints (lightness > .65, saturation < .32) are treated as structural surfaces so dark mode
  // never leaves bright pastel cards under light text.
  const kept = color => !clear(color) && !neutral(color) && C.luminance(color) < .8 && !(C.luminance(color) > .65 && C.saturation(color) < .32);

  // Neutral control hover and worst-case text/border contrast baselines for the active palette.
  const hoverSurface = () => palette.mode === 'dark' ? C.mix(palette.raised, palette.text, .07) : C.mix(palette.raised, palette.panel, .45);
  const textSurface = () => palette.mode === 'dark' ? hoverSurface() : palette.raised;
  // What a translucent fill (a 10% red badge tint) really looks like: text is judged on this, not on the pure hue.
  const seen = c => c.a < .999 ? { ...C.composite(c, C.parse(textSurface())), a: 1 } : c;
  // Text for a fill the store keeps. A translucent one can sit on the page or on a raised card, so the colour that reads on both wins.
  const textOn = (value, c) => {
    if (c.a >= .999) return C.ensureContrast(value, C.rgba(c), theme, 4.5);
    const fills = [palette.bg, textSurface()].map(surface => C.rgba(C.composite(c, C.parse(surface))));
    const worst = text => Math.min(...fills.map(fill => C.contrastRatio(text, fill)));
    return [...fills.map(fill => C.ensureContrast(value, fill, theme, 4.5)), '#000000', '#ffffff'].reduce((best, text) => worst(best) < 4.5 && worst(text) > worst(best) ? text : best);
  };
  // Dark lifts every icon colour that would be lost; Light only adjusts neutral ones, so gold stars stay gold.
  const iconPaint = (c, value) => palette.mode === 'dark' ? C.ensureContrast(neutral(c) ? palette.text : value, textSurface(), theme, 4.5) : neutral(c) ? C.ensureContrast(palette.text, palette.raised, theme, 3) : value;
  // A fill tells what it holds how to look on it: LABEL is the text colour a protected button passes down, reset by any
  // fill nested inside it; ASIS (set but empty) lets text and icons on a fill the store keeps stay as the store drew them.
  // Both read FILL on the element that has the fill: a rule that later takes the fill away (a hover, an outline variant) only
  // empties FILL, which undoes both there and means nothing on a transparent part inside the button.
  const LABEL = PREFIX + 'label', ASIS = PREFIX + 'asis', FILL = PREFIX + 'fill', BARE = PREFIX + 'bare';
  const paintOn = (property, own, lifted, important = '') => `${PREFIX}own-${property}:var(${ASIS}) ${own}${important};${property}:var(${PREFIX}own-${property}, ${lifted})${important}`;
  const controlBorder = () => C.ensureContrast(palette.line, palette.raised, theme, 3);

  // A kept fill whose text is set by some other rule (a coloured header with links inside) cannot keep the
  // store's exact shade: that text is recoloured for the palette, so the fill is moved, hue intact, until
  // primary text (>= 7:1), muted text (>= 4.5:1), accent links (>= 4.5:1), and any foreground mapped against
  // textSurface() all read cleanly on it.
  function fit(c) {
    const dark = palette.mode === 'dark', toward = dark ? palette.bg : palette.panel;
    const limit = C.luminance(C.parse(textSurface()));
    const ok = val => C.contrastRatio(palette.text, val) >= 7
      && C.contrastRatio(palette.muted, val) >= 4.5
      && C.contrastRatio(palette.accent, val) >= 4.5
      && (dark ? C.luminance(C.parse(val)) <= limit : C.luminance(C.parse(val)) >= limit);
    const solid = C.rgba({ ...c, a: 1 });
    if (ok(solid)) return withAlpha(solid, c.a);
    let value = toward;
    for (let step = 1; step <= 20; step++) {
      value = C.mix(solid, toward, step / 20);
      if (ok(value)) break;
    }
    return withAlpha(value, c.a);
  }
  // `flag`: for text, the rule targets a link; for a fill, the same rule also sets its own text colour.
  function mapColor(token, role, flag) {
    const accent = flag, c = C.parse(token);
    if (clear(c)) {
      // A fully transparent stop still sets the hue a fade travels through (white to clear over review text).
      if (role !== BG || !c || /^transparent$/i.test(token) || kept({ ...c, a: 1 })) return token;
      const mapped = C.parse(C.background(C.rgba({ ...c, a: 1 }), theme, palette.bg));
      return mapped ? `rgba(${Math.round(mapped.r)}, ${Math.round(mapped.g)}, ${Math.round(mapped.b)}, 0)` : token;
    }
    if (role === BG) return kept(c) ? (flag ? token : fit(c)) : withAlpha(C.background(C.rgba({ ...c, a: 1 }), theme, palette.bg), c.a);
    if (role === FG) return accent && !kept(c) ? palette.accent : C.foreground(token, theme, textSurface());
    if (role === LINE) return neutral(c) ? withAlpha(controlBorder(), c.a) : withAlpha(C.ensureContrast(C.rgba({ ...c, a: 1 }), palette.raised, theme, 3), c.a);
    // Shadows: retailers use huge light shadows as backdrops; ordinary dark depth shadows stay.
    return neutral(c) && C.luminance(c) > .6 ? withAlpha(C.background(C.rgba({ ...c, a: 1 }), theme, palette.bg), c.a) : token;
  }
  const typed = (name, role) => PREFIX + role + '-' + name.slice(2);

  // Rewrites one declared value: colour literals are mapped, and each var(--x) first tries the variable's
  // mapped twin for this role, falling back to the store's own variable.
  function mapValue(value, role, base, accent) {
    if (isColor(value)) return mapColor(value, role, accent);
    let out = '', plain = '';
    const flush = () => {
      if (!plain) return;
      out += plain.replace(/url\(\s*(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^)]*)\s*\)|#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color)a?\([^()]*\)|(?<![-\w#.])[a-z]{3,22}(?![-\w(])/gi, token => {
        // A colour name (white, in a gradient) counts; any other word (solid, inset, to, right) does not.
        if (/^[a-z]+$/i.test(token)) return named(token) ? mapColor(token, role, accent) : token;
        if (!/^url\(/i.test(token)) return mapColor(token, role, accent);
        // The rule moves to another stylesheet, so a relative address must name the original's folder.
        const address = token.slice(4, -1).trim().replace(/^["']|["']$/g, '');
        if (!address || /^(data:|blob:|https?:|\/\/|#)/i.test(address)) return token;
        try { return 'url("' + new URL(address, base).href + '")'; } catch { return token; }
      });
      plain = '';
    };
    for (let i = 0; i < value.length;) {
      if (value.startsWith('var(', i)) {
        let depth = 1, end = i + 4;
        while (end < value.length && depth) { const ch = value[end++]; if (ch === '(') depth++; else if (ch === ')') depth--; }
        const inner = value.slice(i + 4, end - 1), comma = inner.indexOf(','), name = (comma < 0 ? inner : inner.slice(0, comma)).trim();
        const fallback = comma < 0 ? '' : ', ' + mapValue(inner.slice(comma + 1).trim(), role, base, accent);
        flush();
        out += name.startsWith('--') && !name.startsWith(PREFIX) ? `var(${typed(name, role)}, var(${name}${fallback}))` : value.slice(i, end);
        i = end;
      } else plain += value[i++];
    }
    flush();
    return out;
  }

  // A colour held in a custom property has no role until it is used, so it gets one mapped twin per role.
  function mapVariable(name, value, base) {
    const text = value.trim(), triple = text.match(CHANNELS);
    if (triple) {
      // Bare channels, used as rgb(var(--x) / .5).
      return [BG, FG, LINE].map(role => {
        const c = C.parse(mapColor(`rgb(${triple[1]}, ${triple[3]}, ${triple[4]})`, role));
        return c ? `${typed(name, role)}:${[c.r, c.g, c.b].map(Math.round).join(triple[2])}` : '';
      }).filter(Boolean);
    }
    if (!isColor(text) && !text.includes('var(') && text.search(COLOR_TOKEN) < 0) return [];
    return [BG, FG, LINE].map(role => `${typed(name, role)}:${mapValue(text, role, base)}`);
  }

  // The colour a var(--name, fallback) has on the page root, or null when it is not a plain colour.
  let rootStyle = null;
  const rootValue = name => (rootStyle ||= getComputedStyle(document.documentElement)).getPropertyValue(name).trim();
  function rootColor(value) {
    const match = /^var\(\s*(--[\w-]+)\s*(?:,\s*([^()]+|[a-z]+\([^()]*\)))?\)$/i.exec(value.trim());
    if (!match) return null;
    return color(rootValue(match[1])) || color((match[2] || '').trim());
  }
  // An icon colour named by a page variable stays as written when that colour needs no change (gold stars).
  function iconVariable(value, base) {
    const c = rootColor(value), plain = c && C.rgba(c);
    return c && !neutral(c) && iconPaint(c, plain) === plain ? value : mapValue(value, FG, base);
  }
  // The store's own colour facts (EXP.Retailer.theme): chrome that keeps its colours in Light, drawings to invert in Dark.
  const storeTheme = () => EXP.Retailer.theme?.() || null;
  function invertRules(mode) {
    const t = storeTheme();
    if (mode !== 'dark' || !t) return '';
    // Icons are plain shapes; pictures keep their hues when inverted for a dark background.
    return (t.darkInvert?.length ? `:is(${t.darkInvert.join(',')}){filter:invert(1)!important}` : '')
      + (t.darkInvertPicture?.length ? `:is(${t.darkInvertPicture.join(',')}){filter:invert(1) hue-rotate(180deg)!important}` : '')
      // Components that draw inside their own shadow root read the store's colour variables; dark text ones take the palette's text,
      // set on every element where the store declares them (`darkVarRoots`).
      + (t.darkTextVars?.length ? `${t.darkVarRoots || ':root'}{${t.darkTextVars.map(name => `${name}:${palette.text}!important`).join(';')}}` : '');
  }
  function declarations(rule, base, selector = rule.selectorText || '') {
    const css = rule.style, out = [];
    // In Light, the store's own chrome rules are re-emitted exactly as written (cascade order intact).
    const keep = palette.mode === 'light' && !!storeTheme()?.keepInLight?.test(selector);
    let pending = false;
    const fillValue = css.getPropertyValue('background-color') || css.getPropertyValue('background'), textValue = css.getPropertyValue('color');
    // Stores often name their button colours as page-wide variables; those are read from the page.
    const own = color(fillValue) || rootColor(fillValue), paired = isColor(textValue) || !!rootColor(textValue);
    const accent = LINK.test(selector), media = MEDIA.test(selector);
    // Text on a picture belongs to the picture: a rule that draws an image (light caption text, or a full
    // cover photo in Dark mode), or light text laid over the page with no fill of its own, keeps its text colour.
    const text = color(textValue) || rootColor(textValue);
    const bgImg = css.getPropertyValue('background-image');
    const isBgPhoto = /url\(/i.test(bgImg) && (palette.mode !== 'dark' || !text || C.luminance(text) > .45 || /cover|100%/i.test(css.getPropertyValue('background-size')));
    const artwork = isBgPhoto || (/^(absolute|fixed)$/.test(css.getPropertyValue('position')) && clear(own) && text && C.luminance(text) > .8);
    // A coloured button or badge keeps its fill with a readable label, and shields inner spans/links from
    // separate dark-mode text rules that would otherwise paint light text onto a bright button.
    const onFill = own && C.luminance(seen(own)) > .4 ? '#0f1111' : '#ffffff';
    const labelled = BUTTON.test(selector) || BADGE.test(selector);
    const button = !keep && kept(own) && !paired && BUTTON.test(selector) ? onFill : '';
    // Kept exactly as the store wrote it; a page-variable fill elsewhere may hold text WARD recolours, so it is fitted instead.
    const exact = !keep && kept(own) && !!(button || (paired && (isColor(fillValue) || labelled)));
    const pairedFg = exact && paired && text ? textOn(C.rgba({ ...text, a: 1 }), own) : '';
    const protectChildren = exact && labelled ? button || pairedFg : '';
    const namedFill = /^var\(\s*(--[\w-]+)\s*\)$/.exec(fillValue), plainFill = namedFill ? rootValue(namedFill[1]) || fillValue : fillValue;
    const bare = (own && clear(own)) || /^(transparent|none|initial|unset|rgba\([^)]*, 0\))/i.test(plainFill);
    const filled = !bare && (own ? true : /var\(|gradient\(/i.test(fillValue + bgImg));
    // A plain (neutral) control is lifted off its surface, and a text field is set into it.
    const controlFill = CONTROL.test(selector) ? (/:hover/.test(selector) ? hoverSurface() : palette.raised) : FIELD.test(selector) ? palette.inset : '';
    for (let i = 0; i < css.length; i++) {
      const property = css[i];
      if (property.startsWith('--')) { if (!keep && !property.startsWith(PREFIX)) out.push(...mapVariable(property, css.getPropertyValue(property), base)); continue; }
      const role = ROLE.get(property);
      if (!role) continue;
      const value = css.getPropertyValue(property);
      if (!value) { pending = true; continue; }
      const important = css.getPropertyPriority(property) ? '!important' : '';
      if (keep) { out.push(property + ':' + value + important); continue; }
      // Every colour declaration is re-emitted, changed or not, so the store's own cascade order between
      // rules is carried into this stylesheet intact.
      let next = value;
      if (role === 'blend') {
        next = 'normal';
        // A photo multiplied into a light tile gets that light plate itself, so it is not darkened by a dark one.
        if (media && value !== 'normal') out.push('background-color:rgb(255, 255, 255)');
      }
      else if (KEYWORD.test(value) || media) next = value;
      else if (property === 'background-color' && controlFill && neutral(own) && !clear(own)) next = withAlpha(controlFill, own.a);
      // Its own label follows the same switch, so it is recoloured if a later rule (a hover, a disabled state) takes the fill away.
      else if (property === 'color' && pairedFg && own.a >= .9) { out.push(paintOn(property, pairedFg, mapValue(value, FG, base, accent), important)); continue; }
      // Text set beside a kept fill belongs to that fill (white on a red button), upgraded if below 4.5:1.
      else if (role === FG && property !== 'fill' && property !== 'stroke' && (exact || artwork)) next = pairedFg || value;
      else if (property === 'background-color' && exact) next = value;
      else if (role === FG && (property === 'fill' || property === 'stroke')) { const c = color(value); next = c ? iconPaint(c, value) : value.includes('var(') ? iconVariable(value, base) : value; if (next !== value) { out.push(paintOn(property, c && neutral(c) ? `var(${LABEL})` : value, next, important)); continue; } }
      else next = mapValue(value, role, base, role === BG ? paired : role === FG && property === 'color' && accent);
      if (property === 'color' && next !== value && !filled && !exact && !artwork) { out.push(paintOn(property, value, next, important)); continue; }
      out.push(property + ':' + next + important);
    }
    if (button) out.push(own.a >= .9 ? paintOn('color', button, palette.text) : 'color:' + button);
    if (protectChildren) out.after = `:is(${selector}) *{color:var(${LABEL}, ${protectChildren})!important}`;
    if (!keep && !media && (filled || bare)) {
      const important = css.getPropertyPriority('background-color') || css.getPropertyPriority('background') ? '!important' : '';
      const lifted = paired ? mapValue(textValue, FG, base, accent) : palette.text;
      if (bare) out.push(`${FILL}:initial${important}`, ...(paired ? [`${BARE}:${lifted}${important}`] : []));
      else if (exact && own.a >= .9) out.push(`${FILL}: ${important}`, `${PREFIX}on:var(${FILL}) ${protectChildren || pairedFg}${important}`, `${LABEL}:var(${PREFIX}on, var(${BARE}, ${lifted}))${important}`, `${ASIS}:var(${FILL})${important}`);
      else out.push(`${LABEL}:${protectChildren || pairedFg || lifted}${important}`, `${ASIS}:initial${important}`);
    }
    if (pending && !keep) for (const [shorthand, role] of SHORTHANDS) {
      const value = css.getPropertyValue(shorthand);
      if (!value || !value.includes('var(')) continue;
      const mapped = shorthand === 'background' && exact ? value : mapValue(value, role, base);
      out.push(shorthand + ':' + mapped + (css.getPropertyPriority(shorthand) ? '!important' : ''));
    }
    return out;
  }

  function rulesText(rules, base) {
    let text = '';
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        // A list such as "button, input" is split where its parts are treated differently.
        const groups = new Map();
        for (const part of rule.selectorText.includes(',') && KINDS.some(kind => kind.test(rule.selectorText)) ? splitList(rule.selectorText) : [rule.selectorText]) {
          const kind = KINDS.map(test => test.test(part) ? 1 : 0).join('');
          groups.set(kind, groups.has(kind) ? groups.get(kind) + ',' + part : part);
        }
        const nested = rule.cssRules?.length ? rulesText(rule.cssRules, base) : '';
        let first = true;
        for (const selector of groups.values()) {
          const list = declarations(rule, base, selector), own = list.join(';'), inner = first ? nested : '';
          first = false;
          if (own || inner) { text += `${selector}{${own}${own && inner ? ';' : ''}${inner}}${list.after || ''}`; stats.rules++; }
        }
      } else if (rule instanceof CSSImportRule) {
        let inner = '';
        try { inner = rule.styleSheet ? rulesText(rule.styleSheet.cssRules, rule.styleSheet.href || base) : ''; } catch {}
        if (!inner) continue;
        if (rule.layerName) inner = `@layer ${rule.layerName}{${inner}}`;
        text += rule.media?.mediaText ? `@media ${rule.media.mediaText}{${inner}}` : inner;
      } else if (rule.cssRules && !(rule instanceof CSSKeyframesRule)) {
        // @media, @supports, @container, @layer and @scope blocks keep their own condition.
        const inner = rulesText(rule.cssRules, base), open = rule.cssText.indexOf('{');
        if (inner && open > 0) text += rule.cssText.slice(0, open) + '{' + inner + '}';
      }
    }
    return text;
  }

  const readable = sheet => { try { return sheet.cssRules; } catch { return null; } };
  const sheetSignature = sheet => { const rules = readable(sheet); return (rules ? rules.length : 'x') + ':' + (sheet.ownerNode?.textContent?.length || 0) + ':' + (sheet.href || '') + ':' + (sheet.disabled ? 0 : 1) + ':' + (sheet.media?.mediaText || ''); };
  // Core marks every sheet it injects, including one a userscript manager adds on its behalf.
  const siteSheets = () => [...document.styleSheets].filter(sheet => !sheet.ownerNode?.closest?.('[id^="exp-"],[data-exp-owned]'));

  // A stylesheet from another host cannot be read in place; its text is fetched once and parsed privately.
  function borrow(sheet) {
    const href = sheet.href;
    if (!href) return null;
    if (copies.has(href)) return copies.get(href);
    copies.set(href, null);
    fetch(href, { credentials: 'omit' }).then(response => response.ok ? response.text() : Promise.reject(new Error(String(response.status)))).then(text => {
      const copy = new CSSStyleSheet();
      copy.replaceSync(text);
      copies.set(href, copy); stats.fetched++;
      if (running) schedule();
    }).catch(() => {});
    return null;
  }

  function build() {
    const start = performance.now(), parts = [];
    rootStyle = null;
    pruneForced();
    stats.sheets = stats.blocked = 0;
    let rules = 0;
    for (const sheet of siteSheets()) {
      if (sheet.disabled) continue;
      stats.sheets++;
      let source = readable(sheet);
      if (!source) { stats.blocked++; source = borrow(sheet)?.cssRules || null; if (!source) continue; }
      const key = theme.id + '|' + sheetSignature(sheet) + '|' + source.length;
      let entry = sheetText.get(sheet);
      if (!entry || entry.key !== key) {
        stats.rules = 0;
        let text = rulesText(source, sheet.href || location.href);
        if (text && sheet.media?.mediaText && sheet.media.mediaText !== 'all') text = `@media ${sheet.media.mediaText}{${text}}`;
        entry = { key, text, rules: stats.rules };
        sheetText.set(sheet, entry);
      }
      rules += entry.rules;
      parts.push(entry.text);
    }
    stats.rules = rules;
    const p = palette;
    // Icons the store theme inverts must stay default black, or the inversion would undo the new colour.
    const defaultSvgFill = p.mode === 'dark' ? `:where(svg:not([fill]):not(:has([fill]))${(storeTheme()?.darkInvert || []).map(icon => `:not(${icon})`).join('')}){fill:currentColor}` : '';
    const base = `${MARK}{}html{color-scheme:${p.mode};background-color:${p.bg}!important;color:${p.text}!important}body{background-color:${p.bg}!important;color:${p.text}!important}::selection{background:${p.line};color:${p.text}}:where(a[href]){${paintOn('color', `var(${LABEL})`, p.accent)}}:where(a[href]) :where(p,h1,h2,h3,h4,h5,h6,li,dt,dd,figcaption){${paintOn('color', `var(${LABEL})`, p.text)}}:where(input,textarea)::placeholder{color:${p.muted};opacity:1}${defaultSvgFill}main{background-color:${p.bg}!important}${invertRules(p.mode)}`
      + `[${INLINE}~="bg"]{background-color:var(${PREFIX}inline-bg)!important}[${INLINE}~="bgi"]{background-image:var(${PREFIX}inline-bgi)!important}[${INLINE}~="fg"]{${paintOn('color', `var(${PREFIX}inline-own-fg)`, `var(${PREFIX}inline-fg)`, '!important')}}[${INLINE}~="ln"]{border-color:var(${PREFIX}inline-ln)!important}[${INLINE}~="bg"],[${INLINE}~="bgi"]{${LABEL}:var(${PREFIX}inline-fg, ${p.text})!important;${ASIS}:initial!important}[${INLINE}~="bare"]{${FILL}:initial!important}[${INLINE}~="held"]{${LABEL}:var(${PREFIX}inline-fg, var(${PREFIX}inline-held, ${p.text}))!important;${ASIS}:initial!important}[${INLINE}~="exact"]{${LABEL}:var(${PREFIX}inline-exact)!important;${ASIS}: !important}${['fill', 'stroke'].map(name => `[${INLINE}~="${name}"]{${paintOn(name, `var(${PREFIX}inline-own-${name})`, `var(${PREFIX}inline-${name})`, '!important')}}`).join('')}[${INLINE}~="blend"]{mix-blend-mode:normal!important}[${NATIVE}]{color:var(${PREFIX}native-fg)!important}`;
    const text = base + parts.join('');
    const html = document.documentElement;
    // Core's injection is used so the rules still apply where a page's policy blocks added <style> elements:
    // it adopts a constructed sheet, which also sits after every store stylesheet, and falls back to the manager.
    if (!style?.active()) { style?.remove(); style = ExpStyle.add(text); }
    if (style.text !== text) style.text = text;
    // An adopted sheet always follows the page's own. When Core had to fall back to an element, that element
    // is kept after the last store stylesheet, so a rule here follows the store rule it replaces.
    const live = ownSheet()?.ownerNode, last = live ? siteSheets().map(sheet => sheet.ownerNode).filter(Boolean).pop() : null;
    if (last && live.compareDocumentPosition(last) & Node.DOCUMENT_POSITION_FOLLOWING) html.append(live);
    if (html.getAttribute('data-exp-site-colors') !== 'ward') html.setAttribute('data-exp-site-colors', 'ward');
    html.dataset.expSitePalette = 'charcoal-' + p.mode;
    signature = siteSheets().map(sheetSignature).join('|');
    nativeText();
    stats.builds++; stats.lastMs = Math.round(performance.now() - start); stats.maxMs = Math.max(stats.maxMs, stats.lastMs);
  }

  // Empty colour swatches (product colour tiles/dots) carry semantic colour like a product photo and stay intact.
  const isSwatch = node => !node.textContent?.trim() && !node.querySelector('img,svg,input,button')
    && (SWATCH.test(String(node.className || '')) || SWATCH.test(String(node.parentElement?.className || '')) || SWATCH.test(node.getAttribute('data-test') || '') || SWATCH.test(node.getAttribute('aria-label') || ''));

  // Colours written on an element itself beat any stylesheet, so those few elements are handled one by one.
  function inlineColors(node) {
    const css = node.style;
    // The page root and body always take the palette's page colours, set in the base rules.
    if (!css || node === document.documentElement || node === document.body || node.closest('[id^="exp-"],[data-exp-owned]')) return;
    // Chrome the store keeps in Light keeps its inline colours too.
    const keepRoot = palette.mode === 'light' && storeTheme()?.keepInLightRoot;
    if (keepRoot && node.closest(keepRoot)) { if (node.hasAttribute(INLINE)) node.removeAttribute(INLINE); return; }
    // A small icon's shapes often carry their colour as a fill or stroke attribute.
    const shape = node instanceof SVGElement && isIcon(node.ownerSVGElement || node);
    const paints = shape ? [node.getAttribute('fill') || '', node.getAttribute('stroke') || ''] : ['', ''];
    const customVars = [];
    for (let i = 0; i < css.length; i++) {
      const prop = css[i];
      if (prop.startsWith('--') && !prop.startsWith(PREFIX)) customVars.push([prop, css.getPropertyValue(prop)]);
    }
    const source = [css.backgroundColor, css.backgroundImage, css.color, css.borderColor || css.borderTopColor, css.mixBlendMode, ...paints, ...customVars.map(([k, v]) => `${k}=${v}`)].join('|');
    if (inlineSeen.get(node) === source + theme.id) return;
    inlineSeen.set(node, source + theme.id);
    const roles = [];
    // Text multiplied into a light card would vanish into a dark one.
    if (css.mixBlendMode && css.mixBlendMode !== 'normal' && !node.matches('img,picture,video,canvas')) roles.push('blend');
    // An inline "!important" colour cannot be outranked by any stylesheet, so the value itself is replaced
    // and the store's value kept for when the theme is switched off.
    const held = forced.get(node) || new Map();
    for (const [role, property] of [[BG, 'background-color'], [FG, 'color']]) {
      const current = css.getPropertyValue(property), saved = held.get(property);
      if (css.getPropertyPriority(property) !== 'important') { if (saved) held.delete(property); continue; }
      const original = saved && saved.mapped === current ? saved.value : current;
      const kind = role === BG ? color(original) : color(held.get('background-color')?.value || css.getPropertyValue('background-color'));
      const mapped = original && !KEYWORD.test(original)
        ? (role === FG && kept(kind) ? textOn(original, kind) : mapValue(original, role, location.href, role === BG && !!css.color))
        : '';
      if (!mapped || mapped === original) { if (saved) { css.setProperty(property, saved.value, 'important'); held.delete(property); } continue; }
      if (current !== mapped) css.setProperty(property, mapped, 'important');
      held.set(property, { value: original, mapped: css.getPropertyValue(property) });
    }
    trackForced(node, held);
    for (const [role, value] of [['fill', paints[0]], ['stroke', paints[1]]]) {
      const name = PREFIX + 'inline-' + role, c = color(value);
      const next = c ? iconPaint(c, value) : '';
      const ownName = PREFIX + 'inline-own-' + role, asDrawn = next && next !== value ? (neutral(c) ? `var(${LABEL})` : value) : '';
      if (next && next !== value) { roles.push(role); if (css.getPropertyValue(name) !== next) css.setProperty(name, next); }
      else if (css.getPropertyValue(name)) css.removeProperty(name);
      if (css.getPropertyValue(ownName) !== asDrawn) asDrawn ? css.setProperty(ownName, asDrawn) : css.removeProperty(ownName);
    }
    const swatch = isSwatch(node);
    const inlineBgColor = color(css.backgroundColor);
    for (const [role, value] of [[BG, swatch ? '' : css.backgroundColor], [FG, css.color], [LINE, css.borderColor || css.borderTopColor]]) {
      const name = PREFIX + 'inline-' + role;
      if (held.has(role === BG ? 'background-color' : role === FG ? 'color' : '')) { if (css.getPropertyValue(name)) css.removeProperty(name); continue; }
      const next = value && !KEYWORD.test(value)
        ? (role === FG && kept(inlineBgColor) ? textOn(value, inlineBgColor) : mapValue(value, role, location.href, role === BG && !!css.color))
        : '';
      if (next && next !== value) { roles.push(role); if (css.getPropertyValue(name) !== next) css.setProperty(name, next); }
      else if (css.getPropertyValue(name)) css.removeProperty(name);
    }
    const ownText = roles.includes(FG) && !inlineBgColor ? css.color : '', ownTextName = PREFIX + 'inline-own-fg';
    if (css.getPropertyValue(ownTextName) !== ownText) ownText ? css.setProperty(ownTextName, ownText) : css.removeProperty(ownTextName);
    // A coloured fill written on the element with its own text colour is kept, so it guides what it holds like a stylesheet fill.
    const exactName = PREFIX + 'inline-exact', heldFill = color(held.get('background-color')?.value || css.backgroundColor), heldText = held.get('color')?.value || css.color;
    const exactText = !swatch && kept(heldFill) && heldFill.a >= .9 && isColor(heldText) ? textOn(heldText, heldFill) : '';
    if (exactText) roles.push('exact');
    if (/^(transparent|rgba\([^)]*, 0\))$/i.test(css.backgroundColor)) roles.push('bare');
    // An inline "!important" fill WARD replaced in place also resets the text colour passed down to it.
    const heldName = PREFIX + 'inline-held', heldLabel = !exactText && held.has('background-color') ? held.get('color')?.mapped || '' : '';
    if (!exactText && held.has('background-color')) roles.push('held');
    if (css.getPropertyValue(heldName) !== heldLabel) heldLabel ? css.setProperty(heldName, heldLabel) : css.removeProperty(heldName);
    if (css.getPropertyValue(exactName) !== exactText) exactText ? css.setProperty(exactName, exactText) : css.removeProperty(exactName);
    // Inline gradients (without a separate background-color) must also follow the palette so light text never sits on a white gradient.
    const bgiName = PREFIX + 'inline-bgi', bgiVal = css.backgroundImage;
    if (bgiVal && /gradient\(/i.test(bgiVal)) {
      const mappedBgi = mapValue(bgiVal, BG, location.href, !!css.color);
      if (mappedBgi && mappedBgi !== bgiVal) { roles.push('bgi'); if (css.getPropertyValue(bgiName) !== mappedBgi) css.setProperty(bgiName, mappedBgi); }
      else if (css.getPropertyValue(bgiName)) css.removeProperty(bgiName);
    } else if (css.getPropertyValue(bgiName)) css.removeProperty(bgiName);
    // Inline custom properties (e.g. style="--nds-marker-background-color:#f0f0f0;--nds-marker-color:#000")
    // need mapped --exp-ward-* twins so rewritten stylesheet rules resolve them instead of falling back to light-mode values.
    let mappedVars = false;
    const skipFgVars = roles.includes(BG), activeVarProps = new Set();
    for (const [varName, varVal] of customVars) {
      for (const decl of mapVariable(varName, varVal, location.href)) {
        const sep = decl.indexOf(':');
        if (sep < 0) continue;
        const prop = decl.slice(0, sep), val = decl.slice(sep + 1);
        if (skipFgVars && prop.startsWith(PREFIX + FG + '-')) continue;
        activeVarProps.add(prop);
        if (css.getPropertyValue(prop) !== val) css.setProperty(prop, val);
        mappedVars = true;
      }
    }
    for (const prop of [...css]) {
      if (prop.startsWith(PREFIX) && !prop.startsWith(PREFIX + 'inline-') && !prop.startsWith(PREFIX + 'native-') && !activeVarProps.has(prop)) {
        css.removeProperty(prop);
      }
    }
    if (mappedVars) roles.push('vars');
    inlineSeen.set(node, [css.backgroundColor, css.backgroundImage, css.color, css.borderColor || css.borderTopColor, css.mixBlendMode, ...paints, ...customVars.map(([k, v]) => `${k}=${v}`)].join('|') + theme.id);
    // A background WARD moved can leave the store's text colour unreadable on it (Target's markers set their text
    // through a custom property), so that text is brought to contrast with the new background.
    if (roles.includes(BG) && !roles.includes(FG) && !held.has('color')) {
      const tokens = (node.getAttribute(INLINE) || '').split(/\s+/).filter(Boolean);
      if (tokens.includes(FG)) {
        const without = tokens.filter(token => token !== FG);
        if (without.length) node.setAttribute(INLINE, without.join(' '));
        else node.removeAttribute(INLINE);
      }
      const text = getComputedStyle(node).color, next = C.ensureContrast(text, css.getPropertyValue(PREFIX + 'inline-' + BG), theme);
      if (next && next !== text) { roles.push(FG); css.setProperty(PREFIX + 'inline-' + FG, next); }
      else if (css.getPropertyValue(PREFIX + 'inline-' + FG)) css.removeProperty(PREFIX + 'inline-' + FG);
    }
    if (roles.length) { if (node.getAttribute(INLINE) !== roles.join(' ')) node.setAttribute(INLINE, roles.join(' ')); }
    else if (node.hasAttribute(INLINE)) node.removeAttribute(INLINE);
  }
  const forced = new WeakMap(), forcedRefs = new Set();
  function trackForced(node, held) {
    if (held.size) {
      if (!forced.has(node)) forcedRefs.add(typeof WeakRef === 'function' ? new WeakRef(node) : { deref: () => node });
      forced.set(node, held);
    } else forced.delete(node);
  }
  function pruneForced() {
    for (const ref of forcedRefs) {
      const node = ref.deref();
      if (!node || !forced.has(node)) forcedRefs.delete(ref);
    }
  }
  function restoreForced() {
    for (const ref of forcedRefs) {
      const node = ref.deref(), held = node ? forced.get(node) : null;
      if (!held) continue;
      for (const [property, saved] of held) if (node.style.getPropertyValue(property) === saved.mapped) node.style.setProperty(property, saved.value, 'important');
      forced.delete(node);
    }
    forcedRefs.clear();
  }
  // Amazon's video cards choose black or white text to suit each video's artwork. That choice is read with
  // this stylesheet switched off for a moment and then pinned, since no rule can know the artwork.
  const NATIVE_TEXT = '[class*="single-video-card_style_themingTextColor"],[class*="live-events-streaming-widget_style_themingTextColor"]', NATIVE = 'data-exp-ward-native';
  // Core injects the rules in whichever way the page allows, so the live sheet is found by its first rule.
  const MARK = '.exp-ward-rules-mark';
  function ownSheet() {
    for (const sheet of [...document.adoptedStyleSheets, ...document.styleSheets]) {
      try { for (let i = 0; i < Math.min(4, sheet.cssRules.length); i++) if (sheet.cssRules[i].selectorText === MARK) return sheet; } catch {}
    }
    return null;
  }
  function nativeText() {
    const hosts = document.querySelectorAll(NATIVE_TEXT), sheet = hosts.length ? ownSheet() : null;
    if (!hosts.length || !sheet) return;
    const nodes = [];
    for (const host of hosts) { nodes.push(host); for (const node of host.querySelectorAll('*')) if (nodes.length < 400) nodes.push(node); }
    for (const node of nodes) node.removeAttribute(NATIVE);
    sheet.disabled = true;
    let colors;
    try { colors = nodes.map(node => getComputedStyle(node).color); } finally { sheet.disabled = false; }
    nodes.forEach((node, index) => { if (node.style.getPropertyValue(PREFIX + 'native-fg') !== colors[index]) node.style.setProperty(PREFIX + 'native-fg', colors[index]); node.setAttribute(NATIVE, ''); });
  }
  // An icon is a small drawing; an illustration with many shapes keeps its own colours.
  const icons = new WeakMap();
  const isIcon = svg => { if (!icons.has(svg)) icons.set(svg, svg.querySelectorAll('*').length <= 12); return icons.get(svg); };
  const INLINE_SOURCES = '[style],[fill],[stroke]';
  const inlineIn = root => { if (root.nodeType !== 1) return; if (root.matches(INLINE_SOURCES)) inlineColors(root); for (const node of root.querySelectorAll(INLINE_SOURCES)) inlineColors(node); };

  function schedule() {
    if (timer || !running) return;
    timer = setTimeout(() => { timer = 0; if (running) build(); }, 120);
  }
  function watch() {
    observer = new MutationObserver(records => {
      let sheets = false;
      for (const record of records) {
        if (record.type === 'attributes') { inlineColors(record.target); continue; }
        const target = record.target.nodeType === 3 ? record.target.parentNode : record.target;
        if (target?.nodeName === 'STYLE') { if (!target.dataset.expOwned) sheets = true; continue; }
        for (const node of [...record.addedNodes, ...record.removedNodes]) {
          if (node.nodeType !== 1 || node.dataset?.expOwned === '1') continue;
          if (node.matches('style,link') || node.querySelector('style,link[rel~="stylesheet"]')) sheets = true;
          if (node.isConnected) { inlineIn(node); if (node.matches(NATIVE_TEXT) || node.querySelector(NATIVE_TEXT)) sheets = true; }
        }
      }
      if (sheets) schedule();
      // Rules added by script (CSS-in-JS) raise no event of their own, but arrive with page changes: after any
      // change the rule counts are compared, at most once a second. Nothing runs while the page is still.
      else if (!poll) poll = setTimeout(() => { poll = 0; if (running && siteSheets().map(sheetSignature).join('|') !== signature) schedule(); }, 1000);
    });
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'fill', 'stroke'] });
    document.addEventListener('load', onLoad, true);
  }
  function onLoad(event) { if (event.target?.matches?.('link[rel~="stylesheet"]')) schedule(); }

  function stop() {
    running = false; clearTimeout(timer); timer = 0; clearTimeout(poll); poll = 0;
    observer?.disconnect(); observer = null; document.removeEventListener('load', onLoad, true);
    stopSystem?.(); stopSystem = null;
    style?.remove(); style = null; signature = '';
    restoreForced(); inlineSeen = new WeakMap();
    for (const node of document.querySelectorAll(`[${NATIVE}]`)) { node.removeAttribute(NATIVE); node.style.removeProperty(PREFIX + 'native-fg'); }
    for (const node of document.querySelectorAll(`[${INLINE}]`)) {
      node.removeAttribute(INLINE);
      for (const prop of [...node.style]) if (prop.startsWith(PREFIX)) node.style.removeProperty(prop);
    }
    const html = document.documentElement;
    if (html?.getAttribute('data-exp-site-colors') === 'ward') { html.removeAttribute('data-exp-site-colors'); delete html.dataset.expSitePalette; }
  }
  function start(mode) {
    const next = ExpSiteColors.sitePalette(mode, 'ward');
    if (running && palette && palette.id === next.id && palette.mode === next.mode) return;
    if (running) { restoreForced(); inlineSeen = new WeakMap(); }
    palette = next;
    theme = { ...next, id: next.id + '-' + next.mode, page: next.bg, surface: next.panel, overlay: next.panel, input: next.inset };
    if (!running) {
      running = true; watch();
      const query = matchMedia('(prefers-color-scheme: dark)'), change = () => { if (running && palette.id === 'system') { const id = palette.id; palette = null; start(id); } };
      query.addEventListener('change', change); stopSystem = () => query.removeEventListener('change', change);
    }
    build();
    inlineIn(document.documentElement);
    stats.inline = document.querySelectorAll(`[${INLINE}]`).length;
  }

  return Object.freeze({ apply: mode => start(mode), clear: stop, health: () => ({ ...stats, inline: document.querySelectorAll(`[${INLINE}]`).length }) });
})();

// What main.js calls: paint while WARD is on for this store and the page is not paused, otherwise clear.
EXP.SiteTheme = Object.freeze({
  apply(settings = EXP.Settings.snapshot()) {
    if (settings.enabled && !settings.safeMode && EXP.Retailer.enabled(settings)) EXP.SiteRules.apply(settings.siteColors);
    else EXP.SiteRules.clear();
  },
  clear: () => EXP.SiteRules.clear(),
  health: () => EXP.SiteRules.health()
});

EXP.Actions = (() => {
  const records = new Map();
  const byNode = new WeakMap();
  let sequence = 0;
  let style;

  function isProtectedRoot(node) {
    return !(node instanceof Element) ||
      node === document.documentElement ||
      node === document.head ||
      node === document.body ||
      node === document.scrollingElement;
  }

  function ensureStyles() {
    if (style?.active()) return;
    style = ExpStyle.add(`
      .exp-ward-dimmed{
        opacity:.58!important;
        filter:saturate(.72)!important;
        transition:opacity .12s ease,filter .12s ease!important
      }
      .exp-ward-collapse,.exp-ward-reprotect{
        display:flex!important;
        align-items:center!important;
        justify-content:space-between!important;
        gap:10px!important;
        width:100%!important;
        min-height:28px!important;
        margin:4px 0!important;
        padding:5px 8px!important;
        border:1px solid rgba(138,75,0,.55)!important;
        border-radius:6px!important;
        background:#fff4c7!important;
        color:#3d2a10!important;
        box-shadow:none!important;
        font:600 11px/1.25 system-ui,sans-serif!important;
        cursor:pointer!important;
        text-align:left!important
      }
      @media (pointer:coarse){
        .exp-ward-collapse,.exp-ward-reprotect{min-height:44px!important;font-size:13px!important}
      }
      .exp-ward-collapse:hover,.exp-ward-reprotect:hover{
        background:#ffec9e!important;
        border-color:rgba(138,75,0,.78)!important
      }
      .exp-ward-collapse:focus-visible,.exp-ward-reprotect:focus-visible{
        outline:2px solid #1b70c9!important;
        outline-offset:2px!important
      }
      .exp-ward-collapse-label{
        overflow:hidden!important;
        text-overflow:ellipsis!important;
        white-space:nowrap!important
      }
      .exp-ward-collapse-action{
        flex:0 0 auto!important;
        font-weight:800!important
      }
      .exp-ward-annotation{
        display:inline-block!important;
        margin:2px 4px!important;
        padding:2px 5px!important;
        border:1px solid rgba(138,75,0,.55)!important;
        border-radius:5px!important;
        background:#fff4c7!important;
        color:#3d2a10!important;
        font:700 12px/1.3 system-ui,sans-serif!important;white-space:normal!important;overflow-wrap:anywhere!important;max-width:100%!important;box-sizing:border-box!important
      }
      .exp-ward-reprotect{
        width:auto!important;
        margin:4px 0 4px auto!important;
        color:#3d2a10!important
      }
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-collapse,
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-reprotect,
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-annotation{
        background:#2a2315!important;
        color:#f7e8c6!important;
        border-color:#b88b32!important
      }
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-collapse:hover,
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-reprotect:hover{
        background:#382f1d!important;
        border-color:#d4a546!important
      }
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-collapse:focus-visible,
      html[data-exp-site-palette="charcoal-dark"] .exp-ward-reprotect:focus-visible{
        outline-color:#63b3ff!important
      }
    `);
  }

  function idFor(node) {
    const existing = byNode.get(node);
    if (existing && records.get(existing.id) === existing) return existing.id;
    if (existing) byNode.delete(node);
    const id = `ward-${++sequence}`;
    const record = {
      id,
      node,
      action: 'allow',
      patternId: '',
      category: '',
      confidence: '',
      structuralSafe: null,
      original: null,
      companion: null,
      revealed: false
    };
    records.set(id, record);
    byNode.set(node, record);
    node.dataset.wardInstance = id;
    return id;
  }

  function capture(record) {
    if (record.original) return;
    const node = record.node;
    record.original = {
      hidden: node.hidden,
      ariaHidden: node.getAttribute('aria-hidden'),
      inert: node.hasAttribute('inert'),
      display: node.style.getPropertyValue('display'),
      displayPriority: node.style.getPropertyPriority('display'),
      opacity: node.style.getPropertyValue('opacity'),
      opacityPriority: node.style.getPropertyPriority('opacity'),
      filter: node.style.getPropertyValue('filter'),
      filterPriority: node.style.getPropertyPriority('filter'),
      position: node.style.position
    };
  }

  function clearPresentation(record) {
    const { node, original } = record;
    record.companion?.remove();
    record.companion = null;
    node.classList.remove('exp-ward-dimmed');

    if (original) {
      node.hidden = original.hidden;
      original.ariaHidden === null
        ? node.removeAttribute('aria-hidden')
        : node.setAttribute('aria-hidden', original.ariaHidden);
      original.inert ? node.setAttribute('inert', '') : node.removeAttribute('inert');
      if (original.display) node.style.setProperty('display', original.display, original.displayPriority);
      else node.style.removeProperty('display');
      if (original.opacity) node.style.setProperty('opacity', original.opacity, original.opacityPriority);
      else node.style.removeProperty('opacity');
      if (original.filter) node.style.setProperty('filter', original.filter, original.filterPriority);
      else node.style.removeProperty('filter');
      node.style.position = original.position;
    }

    node.removeAttribute('data-ward-action');
  }

  function presentationIntact(record, action) {
    const node = record.node;
    if (record.revealed) return node.dataset.wardRevealed === '1' && record.companion?.isConnected && record.companion.classList.contains('exp-ward-reprotect');
    if (action === 'allow') return !node.hasAttribute('data-ward-action') && !record.companion && !node.classList.contains('exp-ward-dimmed');
    if (action === 'dim') return node.dataset.wardAction === 'dim' && node.classList.contains('exp-ward-dimmed') && node.style.getPropertyValue('opacity') === '0.58' && node.style.getPropertyPriority('opacity') === 'important' && !record.companion;
    if (action === 'annotate') return node.dataset.wardAction === 'annotate' && record.companion?.isConnected && record.companion.classList.contains('exp-ward-annotation');
    if (action === 'collapse') return node.dataset.wardAction === 'collapse' && node.hidden && node.hasAttribute('inert') && node.style.getPropertyValue('display') === 'none' && node.style.getPropertyPriority('display') === 'important' && record.companion?.isConnected && record.companion.classList.contains('exp-ward-collapse');
    if (action === 'hide') return node.dataset.wardAction === 'hide' && node.hidden && node.hasAttribute('inert') && node.style.getPropertyValue('display') === 'none' && node.style.getPropertyPriority('display') === 'important';
    return false;
  }

  function makeCompanion(record, kind, text) {
    const element = document.createElement(kind === 'collapse' || kind === 'reprotect' ? 'button' : 'span');
    element.dataset.expOwned = '1';
    element.className = `exp-ward-${kind}`;

    if (kind === 'collapse') {
      element.type = 'button';
      element.setAttribute('aria-expanded', 'false');
      element.setAttribute('aria-label', `WARD: ${text}. Show`);

      const label = document.createElement('span');
      label.className = 'exp-ward-collapse-label';
      label.textContent = `WARD: ${text}`;

      const show = document.createElement('span');
      show.className = 'exp-ward-collapse-action';
      show.textContent = 'Show';

      element.append(label, show);
      element.addEventListener('click', (event) => { if (event.isTrusted) { reveal(record.id); EXP.UI?.refresh(); } });
    } else if (kind === 'reprotect') {
      element.type = 'button';
      element.textContent = 'Protect Again';
      element.setAttribute('aria-label', `Protect ${text} again`);
      element.addEventListener('click', (event) => { if (event.isTrusted) { endReveal(record.id); EXP.UI?.refresh(); } });
    } else {
      element.textContent = text;
    }

    // A label beside a list item would become an item of its own (a full-height "card" in a results grid,
    // or an orphan when a content blocker has hidden the item), so it goes inside the item instead.
    // A label inside a one-line row (Etsy's price line) cannot wrap and runs into the next card, so it goes after the row.
    let anchor = record.node;
    if (kind === 'annotation') {
      for (let up = anchor.parentElement; up && up !== document.body && up.localName !== 'li'; up = up.parentElement) {
        const style = getComputedStyle(up);
        if (style.whiteSpace !== 'nowrap' && style.textWrapMode !== 'nowrap') break;
        anchor = up;
      }
    }
    if (kind !== 'collapse' && record.node.localName === 'li') record.node.prepend(element);
    else anchor.insertAdjacentElement('afterend', element);
    record.companion = element;
    // The store may take it out again, and what it stands for would be gone without a word.
    if (element.parentNode) record.guard?.observe(element.parentNode, { childList:true });
  }

  function apply(node, proposal) {
    if (isProtectedRoot(node)) {
      ExpReport.failed(
        Object.assign(
          new Error('WARD refused an intervention against a protected document root'),
          { code: 'ACTION_ROOT_GUARD' }
        ),
        'ward.actions'
      );
      return null;
    }

    ensureStyles();

    const id = idFor(node);
    const record = records.get(id);
    if (record.kept) return null;
    // Half done is worse than not done.
    try { return change(record, proposal); } catch (error) { try { restore(id); } catch { /* the first error counts */ } throw error; }
  }

  // Does the page take an action back every time, it keeps its content: two observers that answer each other would never let
  // the page go on.
  const AGAIN = 10, WITHIN_MS = 1000;
  function again(record) {
    if (!records.has(record.id) || record.revealed || !record.node.isConnected) return;
    if (presentationIntact(record, record.action) && !(folds(record.action) && chosen(record.node, record.category))) return;
    const now = performance.now(); if (!(now - record.since < WITHIN_MS)) { record.since = now; record.times = 0; }
    if (++record.times > AGAIN) { record.kept = true; record.guard.disconnect(); clearPresentation(record); record.original = null; record.action = 'allow'; EXP.Activity.remove(record.id); return; }
    try {
      apply(record.node, {
        action: record.action,
        pattern: { id:record.patternId, category:record.category, label:EXP.Patterns.get(record.patternId)?.label || 'protected content' },
        confidence: record.confidence,
        structuralSafe: record.structuralSafe,
        reason: record.reason
      });
    } catch (error) { ExpReport.failed(error, 'ward.actions'); }
  }

  // What is offered on top of the purchase, such as a plan or a subscription, may be folded away while nobody has chosen it. Amazon draws
  // its own round buttons.
  const EXTRAS = new Set(['upsell', 'subscription']), CHOSEN = 'input:checked,[role="radio"][aria-checked="true"],[role="checkbox"][aria-checked="true"],.a-icon-radio-active', BOXES = 'input[type="radio"],input[type="checkbox"],[role="radio"],[role="checkbox"],.a-icon-radio-inactive';
  const folds = (action) => action === 'hide' || action === 'collapse';
  // Words that take nothing, and nothing but such words: "No protection plan" does, "No service fee Plan" is an offer, whose price may stand
  // beside it. In doubt it is one, and stays open.
  const REFUSES = /^(?:[\s–—-]*$|none\b|not\b|no(?:$|\s*[,:;]|\s*\.(?!\s*\d)|\s+[–—-]|\s+thank))/i, ONCE = /^one[- ]time(?:$|\s+(?:purchase|buy|order|delivery|only)\b)/i, PRICE = /[$€£¥]\s*[\d.,]*[1-9]|[1-9][\d.,]*\s*(?:€|£|(?:USD|EUR|GBP|CAD|AUD)\b)/;
  const LEAVES = /^(?:no|without)(?:\s+(?:an?|any|additional|extra|added|extended|further|optional|other|product|device|accident))*(?:\s+(?:plans?|protection|cover(?:age)?|warrant(?:y|ies)|insurance|subscriptions?|service|support|add-?ons?|extras|deliver(?:y|ies)|installation|assembly|accessor(?:y|ies)))+(?:\s+(?:needed|required|wanted|selected|please|thanks))?\s*(?:$|[(.,:;–—]|(?<=\s)-)/i;
  // Only a list says what to do before anything is chosen in it. "Select Care" is the name of a plan.
  const ASKS = /^(?:please\s+)?(?:select|choose|pick)(?:\s+(?:an?|one|your|the|any|from|of|how|often|below|here|options?|plans?|protection|cover(?:age)?|warranty|insurance|subscription|service|frequency|interval|delivery|schedule|quantity|length|term|duration))*[\s.:…–—-]*$/i;
  const nothing = (text) => REFUSES.test(text) || LEAVES.test(text) && !PRICE.test(text);
  const REPEATS = /\b(?:subscri\w*|deliver\w*|auto-?ship)\b/i, INTERVAL = /^(?=.*(?:day|week|month))(?:(?:every|each|once|an?|other|\d+|one|two|three|four|six|deliver(?:y|ed)?|ships?|days?|weeks?|months?|daily|weekly|monthly|bi-?weekly|bi-?monthly|most|common|popular|recommended|save|off)\b[\s().,:%–—-]*)+$/i;
  const words = (box) => `${(box.labels?.[0] || box.closest('label') || box).textContent} ${box.getAttribute('aria-label') || ''}`.trim();
  // A list counts with the entry it shows, also the first, unless that takes nothing or says only how many. Or how often, while the
  // subscription before it is not chosen: its box is empty, or only drawn. Whatever else a list shows may have been chosen by itself.
  function listed(list, boxes) {
    const entry = list.selectedOptions[0], text = entry?.text.trim();
    if (!entry || entry.value === '' || nothing(text) || ASKS.test(text) || ONCE.test(text) || list.selectedIndex === 0 && /^\d+$/.test(text)) return false;
    return !INTERVAL.test(text) || !boxes.some((box) => box.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING && (!words(box) || REPEATS.test(words(box))));
  }
  function chosen(node, category) {
    if (!EXTRAS.has(category)) return false;
    if ([...node.querySelectorAll(CHOSEN)].some((box) => !words(box) || !nothing(words(box)))) return true;
    const boxes = [...node.querySelectorAll(BOXES)]; return [...node.querySelectorAll('select')].some((list) => listed(list, boxes));
  }

  function change(record, proposal) {
    const { id, node } = record;
    capture(record);
    if (!record.guard) { record.guard = new MutationObserver(() => again(record)); node.addEventListener('change', () => again(record)); }
    // A store marks an offer as chosen by a class or an attribute somewhere in it.
    record.guard.observe(node, { attributes:true, subtree:EXTRAS.has(proposal.pattern.category), attributeFilter:['style','hidden','inert','class','data-ward-action','aria-checked'] });

    const structuralAction = folds(proposal.action);
    // The decision may be from before it was chosen.
    const taken = structuralAction && chosen(node, proposal.pattern.category), nextAction = taken ? 'annotate' : structuralAction && proposal.structuralSafe === false ? 'dim' : proposal.action;
    const sameDecision =
      record.action === nextAction &&
      record.patternId === proposal.pattern.id &&
      record.category === proposal.pattern.category &&
      record.confidence === proposal.confidence;

    record.action = nextAction;
    record.patternId = proposal.pattern.id;
    record.category = proposal.pattern.category;
    record.confidence = proposal.confidence;
    record.reason = taken ? 'essential-overlap' : proposal.reason || 'protection-policy';
    record.structuralSafe = proposal.structuralSafe ?? record.structuralSafe;

    if (record.revealed) {
      node.dataset.wardRevealed = '1';
      if (!presentationIntact(record, nextAction)) makeCompanion(record, 'reprotect', proposal.pattern.label);
      return id;
    }

    if (sameDecision && presentationIntact(record, nextAction)) return id;

    clearPresentation(record);
    node.removeAttribute('data-ward-revealed');
    node.dataset.wardAction = record.action;

    if (record.action === 'hide') {
      if (node.contains(document.activeElement)) document.activeElement.blur();
      node.hidden = true;
      node.style.setProperty('display', 'none', 'important');
      node.setAttribute('inert', '');
    } else if (record.action === 'dim') {
      node.classList.add('exp-ward-dimmed');
      node.style.setProperty('opacity', '0.58', 'important');
      node.style.setProperty('filter', 'saturate(0.72)', 'important');
    } else if (record.action === 'collapse') {
      const transferFocus = node.contains(document.activeElement);
      node.hidden = true;
      node.style.setProperty('display', 'none', 'important');
      node.setAttribute('inert', '');
      makeCompanion(record, 'collapse', proposal.pattern.label);
      if (transferFocus) record.companion.focus();
    } else if (record.action === 'annotate') {
      makeCompanion(record, 'annotation', `WARD: ${proposal.pattern.label}`);
    } else {
      record.action = 'allow';
      node.removeAttribute('data-ward-action');
    }

    if (record.action === 'allow') EXP.Activity.remove(id);
    else EXP.Activity.apply(id, record);

    return id;
  }

  function reveal(id) {
    const record = records.get(id);
    if (!record || record.action === 'allow') return false;
    clearPresentation(record);
    record.revealed = true;
    record.node.dataset.wardRevealed = '1';
    makeCompanion(record, 'reprotect', EXP.Patterns.get(record.patternId)?.label || 'protected content');
    EXP.Activity.reveal(id);
    EXP.Audit?.revealed?.(record.node);
    return true;
  }

  function endReveal(id) {
    const record = records.get(id);
    if (!record?.revealed) return false;
    record.node.removeAttribute('data-ward-revealed');
    record.revealed = false;
    EXP.Activity.conceal(id);
    EXP.Audit?.concealed?.(record.node);
    apply(record.node, {
      action: record.action,
      pattern: {
        id: record.patternId,
        category: record.category,
        label: EXP.Patterns.get(record.patternId)?.label || 'protected content'
      },
      confidence: record.confidence,
      structuralSafe: record.structuralSafe,
      reason: record.reason
    });
    return true;
  }

  function restore(id, forget = true) {
    const record = records.get(id);
    if (!record) return false;
    record.guard?.disconnect();
    try {
      clearPresentation(record);
      record.node.removeAttribute('data-ward-revealed');
      record.node.removeAttribute('data-ward-instance');
    } finally {
      EXP.Activity.remove(id);
      if (forget) {
        records.delete(id);
        byNode.delete(record.node);
      }
    }
    return true;
  }

  function restoreNode(node) {
    const record = byNode.get(node);
    return record ? restore(record.id) : false;
  }

  function restoreAll() {
    for (const id of [...records.keys()]) try { restore(id); } catch (error) { ExpReport.failed(error, 'ward.actions'); }
  }

  function reconcile(roots, detected) {
    for (const [id, record] of records) {
      if (!detected.has(record.node) && roots.some(root => root === record.node || root.contains?.(record.node))) restore(id);
    }
  }

  function cleanup() {
    restoreAll();
    style?.remove();
    style = null;
  }

  function snapshot() {
    return [...records.values()].map(
      ({ id, action, patternId, category, confidence, reason, revealed, node }) => ({
        id,
        action,
        patternId,
        category,
        confidence,
        reason,
        revealed,
        connected: node.isConnected
      })
    );
  }

  // A label for a message the page has since emptied (an Amazon deal-progress box) no longer describes anything.
  const MESSAGE_PATTERNS = new Set(['pressure.urgency', 'pressure.scarcity']);
  const emptied = (node) => ![...node.childNodes].filter((child) => !child.classList?.contains('exp-ward-annotation')).some((child) => child.textContent.trim()) && !node.getAttribute('aria-label')?.trim() && !node.querySelector('img,svg,[aria-label]');
  function prune() {
    for (const [id, record] of records) {
      if (record.node.isConnected && record.action === 'annotate' && MESSAGE_PATTERNS.has(record.patternId) && emptied(record.node)) { restore(id); continue; }
      if (record.node.isConnected) continue;
      record.guard?.disconnect();
      record.companion?.remove();
      records.delete(id);
      byNode.delete(record.node);
      EXP.Activity.remove(id);
    }
  }

  return Object.freeze({ apply, chosen, reveal, endReveal, restore, restoreNode, restoreAll, reconcile, cleanup, snapshot, prune });
})();

// Seller Clarity reads brand, seller, fulfillment and rating facts that the store
// already shows and adds a short note when they deserve a second look. Everything is
// read from the current page, nothing is sent anywhere, and diagnostics keep only
// signal IDs and counts. Store adapters supply the facts; this module stays
// store-neutral and never clicks, hides or changes store content.
EXP.SellerClarity = (() => {
  const OWNER = 'seller-clarity';
  // Short all-caps names that are established brands rather than generated ones.
  const ESTABLISHED = new Set(['SCHWINN', 'STRYKER', 'KRYPTONITE', 'BRITA', 'NZXT', 'SKLZ', 'TRXTRAINING', 'DEWALT', 'RYOBI', 'ZAGG', 'OTTERBOX', 'NETGEAR', 'SKULLCANDY', 'CRKT', 'KRK', 'SHURE', 'BLACKWING', 'VTECH']);
  const SIGNALS = Object.freeze({
    'seller.not-brand': { kind: 'hint', text: 'Sold by a third-party seller that is not the brand or the store.' },
    'brand.generated-name': { kind: 'hint', text: 'The brand has an unusual all-caps name pattern. This alone says nothing about product quality or authenticity.' },
    'ratings.polarized': { kind: 'hint', text: 'Ratings are split between many 5-star and many 1-star reviews.' },
    'ratings.thin-high': { kind: 'hint', text: 'A very high score from only a few ratings.' }
  });
  let style;
  let notes = new Set();
  let counts = Object.create(null);

  function normalize(value) { return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }

  function generatedBrandName(raw) {
    const name = String(raw || '').trim();
    if (!/^[A-Z]{5,10}$/.test(name) || ESTABLISHED.has(name)) return false;
    const runs = name.split(/[AEIOUY]/).map((part) => part.length);
    if (!/[AEIOUY]/.test(name)) return true;
    return Math.max(...runs) >= 4;
  }

  function sellerIsBrand(seller, brand) {
    const a = normalize(seller), b = normalize(brand);
    if (!a || !b) return false;
    return a.includes(b) || b.includes(a);
  }

  function trusted(brand, settings) {
    const key = normalize(brand);
    return Boolean(key) && (settings.trustedBrands || []).includes(key);
  }

  // facts: { brand, seller, firstParty, shipsFrom, rating, ratingCount, distribution:{1..5 percent} }
  function signalsFor(facts, settings) {
    const found = [];
    if (!facts) return found;
    const brandTrusted = trusted(facts.brand, settings);
    if (facts.seller && !facts.firstParty && facts.brand && !sellerIsBrand(facts.seller, facts.brand) && !brandTrusted) found.push('seller.not-brand');
    if (facts.brand && !brandTrusted && generatedBrandName(facts.brand)) found.push('brand.generated-name');
    const share = facts.distribution || {};
    if (Number(share[5]) >= 55 && Number(share[1]) >= 15) found.push('ratings.polarized');
    if (Number(facts.ratingCount) > 0 && Number(facts.ratingCount) < 25 && Number(facts.rating) >= 4.7) found.push('ratings.thin-high');
    return found;
  }

  function ensureStyles() {
    if (style?.active()) return;
    style = ExpStyle.add(`
      .exp-ward-clarity{
        display:block!important;
        box-sizing:border-box!important;
        max-width:560px!important;
        margin:8px 0!important;
        padding:8px 10px!important;
        border:1px solid #ffb000!important;
        border-radius:6px!important;
        background:#19191e!important;
        color:#fffaf3!important;
        font:500 14px/1.5 system-ui,sans-serif!important;
        overflow-wrap:anywhere!important;
        text-align:left!important
      }
      .exp-ward-clarity-title{display:block!important;margin:0 0 4px!important;font-weight:800!important;color:#ffb000!important}
      .exp-ward-clarity-facts{display:block!important;margin:0 0 4px!important;color:#fffaf3!important}
      .exp-ward-clarity-list li{color:#fffaf3!important}
      .exp-ward-clarity-list{margin:0 0 6px!important;padding:0 0 0 16px!important;list-style:disc!important}
      .exp-ward-clarity-list li{margin:2px 0!important}
      .exp-ward-clarity-trust{
        display:inline-block!important;
        padding:3px 8px!important;
        border:1px solid #ffb000!important;
        border-radius:5px!important;
        background:#101014!important;
        color:#fffaf3!important;
        font:700 14px/1.5 system-ui,sans-serif!important;
        cursor:pointer!important
      }
      .exp-ward-clarity-trust:focus-visible{outline:2px solid #ffb000!important;outline-offset:2px!important}
      .exp-ward-clarity-chip{
        display:inline-block!important;
        margin:2px 4px!important;
        padding:2px 5px!important;
        border:1px solid #ffb000!important;
        border-radius:5px!important;
        background:#19191e!important;
        color:#fffaf3!important;
        font:700 12px/1.4 system-ui,sans-serif!important
      }
    `);
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function own(node) {
    node.dataset.expOwned = '1';
    node.dataset.wardOwner = OWNER;
    notes.add(node);
    return node;
  }

  function count(id) { counts[id] = (counts[id] || 0) + 1; }

  function trustBrand(brand) {
    const key = normalize(brand);
    if (!key) return;
    EXP.Settings.update((now) => ({ trustedBrands: [...now.trustedBrands.filter((item) => item !== key), key] }), 'trusted-brand');
  }

  function renderProduct(facts, signals, settings) {
    const showAll = settings.sellerClarityAlways === true;
    const anchor = facts.anchor;
    if (!anchor?.isConnected) return;
    const digest = JSON.stringify([signals, facts.brand, facts.seller, facts.shipsFrom]);
    const existing = anchor.nextElementSibling;
    // One product note per page: drop any left beside an anchor the page has since replaced or moved.
    for (const old of document.querySelectorAll(`.exp-ward-clarity[data-ward-owner="${OWNER}"]`)) {
      if (old !== existing) { notes.delete(old); old.remove(); }
    }
    if (!signals.length && !showAll) {
      if (existing?.dataset?.wardOwner === OWNER) { notes.delete(existing); existing.remove(); }
      return;
    }
    if (existing?.dataset?.wardOwner === OWNER && existing.dataset.wardDigest === digest) return;
    if (existing?.dataset?.wardOwner === OWNER) { notes.delete(existing); existing.remove(); }
    ensureStyles();
    const note = own(element('div', 'exp-ward-clarity'));
    note.dataset.wardDigest = digest;
    note.setAttribute('role', 'note');
    note.setAttribute('aria-label', 'WARD Seller Clarity');
    note.append(element('strong', 'exp-ward-clarity-title', signals.length ? 'Seller clarity: worth a second look' : 'Seller Clarity'));
    const summary = [
      facts.brand ? `Brand: ${facts.brand}` : '',
      facts.seller ? `Sold by: ${facts.seller}` : '',
      facts.shipsFrom ? `Ships from: ${facts.shipsFrom}` : ''
    ].filter(Boolean);
    if (summary.length) note.append(element('span', 'exp-ward-clarity-facts', summary.join(' · ')));
    if (signals.length) {
      const list = element('ul', 'exp-ward-clarity-list');
      for (const id of signals) { const item = element('li', '', SIGNALS[id].text); item.dataset.wardSignal = id; list.append(item); }
      note.append(list);
    }
    if (/^[a-z0-9]{1,60}$/.test(normalize(facts.brand)) && signals.some((id) => id === 'seller.not-brand' || id === 'brand.generated-name')) {
      const button = element('button', 'exp-ward-clarity-trust', `Trust ${facts.brand}`);
      button.type = 'button';
      button.addEventListener('click', (event) => { if (event.isTrusted) trustBrand(facts.brand); });
      note.append(button);
    }
    anchor.after(note);
    for (const id of signals) count(id);
  }

  function renderListing(listing, settings) {
    if (!listing?.brandNode?.isConnected) return;
    const next = listing.brandNode.nextElementSibling;
    if (trusted(listing.brand, settings) || !generatedBrandName(listing.brand)) {
      if (next?.dataset?.wardOwner === OWNER) { notes.delete(next); next.remove(); }
      return;
    }
    if (next?.dataset?.wardOwner === OWNER) return;
    ensureStyles();
    const chip = own(element('span', 'exp-ward-clarity-chip', 'Generated-Style Brand'));
    chip.title = SIGNALS['brand.generated-name'].text;
    chip.dataset.wardSignal = 'brand.generated-name';
    listing.brandNode.after(chip);
    count('brand.generated-name');
  }

  function active(settings) {
    return EXP.Retailer.enabled(settings) && !settings.safeMode && settings.sellerClarity !== false && EXP.Retailer.supportsSellerClarity();
  }

  function process(roots, settings, pageType) {
    if (!active(settings)) { clear(); return; }
    if (pageType === 'product') {
      const facts = EXP.Retailer.sellerFacts(document);
      if (facts) renderProduct(facts, signalsFor(facts, settings), settings);
      else clear();
    } else if (pageType === 'search' && settings.sellerClaritySearch !== false) {
      for (const listing of EXP.Retailer.listingBrands(roots)) renderListing(listing, settings);
    } else clear();
    for (const node of [...notes]) if (!node.isConnected) notes.delete(node);
  }

  function clear() {
    for (const node of notes) node.remove();
    for (const node of document.querySelectorAll(`[data-ward-owner="${OWNER}"]`)) node.remove();
    notes = new Set();
    counts = Object.create(null);
  }

  function cleanup() { clear(); style?.remove(); style = null; }

  function snapshot() { return { notes: notes.size, signals: { ...counts } }; }

  return Object.freeze({ SIGNALS, generatedBrandName, sellerIsBrand, signalsFor, process, clear, cleanup, snapshot, normalize });
})();

EXP.Layout = (() => {
  let style;
  function apply(settings, pageType) {
    const enabled = EXP.Retailer.enabled(settings) && EXP.Retailer.features().compactSearch && !settings.safeMode && settings.compactSearch && pageType === 'search';
    if (!enabled) { style?.remove(); style = null; return; }
    if (style?.active()) return;
    style = ExpStyle.add(`
      [data-component-type="s-search-result"]{margin-block:4px!important;padding-block:6px!important}
      [data-component-type="s-search-result"] .a-section{margin-bottom:4px!important}
    `);
  }
  function cleanup() { style?.remove(); style = null; }
  return Object.freeze({ apply, cleanup, active: () => Boolean(style?.active()) });
})();

EXP.Engine = (() => {
  let active = false;
  let routeEpoch = 0;
  // Three failures within two minutes stop the work on this address, until Try Again in the menu or another address.
  const FAILURES = 3, WITHIN_MS = 120000;
  let failures = [], stopped = false, address = location.href;
  function worked() { failures = []; stopped = false; }
  function failed(error) {
    const now = Date.now(); failures = [...failures.filter((at) => now - at <= WITHIN_MS), now].slice(-FAILURES);
    if (failures.length >= FAILURES) { stopped = true; EXP.Actions.restoreAll(); EXP.SellerClarity?.clear(); EXP.Layout.cleanup(); }
    syncActivityUi(); ExpReport.failed(error, 'ward.protection');
  }
  function retry() { if (!active) return; try { scan([document]); worked(); syncActivityUi(); } catch (error) { failed(error); } }
  // One change of the address may bring more: those within this time after coupons were stopped don't start them again.
  let couponQuarantined = false, couponStoppedAt = -Infinity;
  const FOLLOWS_MS = 3000;
  let couponStatus = { state:'ready', reason:'not-run', lastResult:null };
  let lastActivityDigest = '';
  // Pressed and not confirmed yet, each with the address it was pressed on.
  const couponPending = new Map();

  function activityDigest() {
    const data = EXP.Activity.snapshot();
    const adapter = EXP.Retailer.diagnose();
    return JSON.stringify({ active: data.active, totals: data.totals, breakdown: data.breakdown, adapter:adapter.health, coupon:couponStatus, quarantined:couponQuarantined, stopped });
  }

  function syncActivityUi() {
    const digest = activityDigest();
    if (digest === lastActivityDigest) return;
    lastActivityDigest = digest;
    EXP.UI?.refresh();
  }

  function structuralDowngrade(action, evidence, pattern) {
    if ((action !== 'hide' && action !== 'collapse') || evidence.structuralSafe !== false) return action;
    EXP.Activity.structuralSkip(evidence.node, evidence.structuralReason || 'unsafe-structural-target');
    if (pattern.allowedActions.includes('dim')) return 'dim';
    if (pattern.allowedActions.includes('annotate')) return 'annotate';
    return 'allow';
  }

  function requestedDecision(evidence, pattern, settings) {
    if (!EXP.Retailer.enabled(settings) || settings.safeMode) return { action: 'allow', reason: 'protection-disabled' };
    if(settings.pageExceptions?.some(v=>v.path===location.hostname+location.pathname&&v.patternId===pattern.id))return {action:'allow',reason:'remembered-page-exception'};
    const patternMode = settings.patterns[pattern.id] || 'inherit';
    const categoryMode = settings.categories[pattern.category] || 'inherit';
    if (patternMode === 'off') return { action: 'allow', reason: 'pattern-disabled' };
    if (patternMode === 'inherit' && categoryMode === 'off') return { action: 'allow', reason: 'category-disabled' };
    if (evidence.confidence === 'blocked') return { action: 'allow', reason: 'blocked-confidence' };
    if (evidence.essentialOverlap || EXP.Actions.chosen(evidence.node, pattern.category)) return { action: pattern.allowedActions.includes('annotate') ? 'annotate' : 'allow', reason: 'essential-overlap' };
    if (evidence.confidence === 'ambiguous') return { action: pattern.allowedActions.includes('annotate') ? 'annotate' : 'allow', reason: 'ambiguous-confidence' };
    if (evidence.confidence === 'supported' && settings.confidencePolicy === 'confirmed') return { action: 'allow', reason: 'confidence-policy' };

    if (settings.contentAction === 'automatic' && settings.protectionLevel !== 'custom' && pattern.id === 'cross-sell.recommendation' && settings.recommendationCleanup && evidence.structuralSafe === true) {
      return { action: 'collapse', reason: 'recommendation-cleanup' };
    }

    let action;
    let reason;
    if (settings.contentAction === 'hide' || settings.contentAction === 'dim') {
      action = [settings.contentAction, 'dim', 'annotate'].find(option => pattern.allowedActions.includes(option)) || 'allow';
      reason = 'content-action';
    } else if (settings.protectionLevel === 'essential') {
      if (pattern.essentialPolicy === 'complete-placement-only' && evidence.structuralSafe === true) {
        action = pattern.defaultAction;
        reason = 'essential-complete-placement';
      } else if (pattern.defaultAction === 'annotate' && pattern.allowedActions.includes('annotate')) {
        action = 'annotate';
        reason = 'essential-annotate';
      } else if (pattern.allowedActions.includes('dim')) {
        action = 'dim';
        reason = 'essential-dim';
      } else if (pattern.allowedActions.includes('annotate')) {
        action = 'annotate';
        reason = 'essential-annotate';
      } else {
        action = 'allow';
        reason = 'essential-allow';
      }
    } else if (settings.protectionLevel === 'custom') {
      action = pattern.allowedActions.includes(settings.defaultAction) ? settings.defaultAction : pattern.defaultAction;
      reason = 'custom-policy';
    } else {
      action = pattern.defaultAction;
      reason = 'balanced-pattern-policy';
    }

    if (evidence.confidence === 'supported' && action === 'hide') {
      action = pattern.allowedActions.includes('collapse') ? 'collapse' : 'annotate';
      reason = 'supported-safe-action';
    }
    return { action, reason };
  }

  function processEvidence(evidence, settings) {
    const pattern = EXP.Patterns.get(evidence.patternId);
    if (!pattern) return;
    const requested = requestedDecision(evidence, pattern, settings);
    const appliedAction = structuralDowngrade(requested.action, evidence, pattern);
    const reason = requested.action !== appliedAction
      ? (evidence.structuralReason || 'unsafe-structural-target')
      : requested.reason;
    EXP.Audit?.decision?.(evidence.node, {
      detectorId: evidence.detectorId,
      patternId: evidence.patternId,
      confidence: evidence.confidence,
      requestedAction: requested.action,
      appliedAction,
      structuralSafe: evidence.structuralSafe,
      reason
    });
    EXP.Actions.apply(evidence.node, { action: appliedAction, pattern, confidence: evidence.confidence, structuralSafe: evidence.structuralSafe, reason });
  }

  function stopCoupons(reason) { couponQuarantined = true; couponStoppedAt = performance.now(); couponStatus = { state:'quarantined', reason, lastResult:'failed' }; EXP.Activity.coupon('failed'); }
  function verifyCoupon(control, component, epoch, href, kind = 'checkbox', attempt = 0, tile = null) {
    setTimeout(() => {
      couponPending.delete(control);
      if (epoch !== routeEpoch || !active) return;
      if (location.href !== href) { stopCoupons('unexpected-navigation'); control.dataset.wardCouponFailure = 'unexpected-navigation'; syncActivityUi(); return; }
      const claimed = kind === 'redeem'
        ? component.isConnected && /\b(redeemed|promotion applied|promo code applied)\b/i.test(EXP.Retailer.shownText(component))
        : component.isConnected && (control.isConnected && control.checked || tile?.isConnected && component.contains(tile) && tile.matches('.claimed, [data-claimed="true"]'));
      if (!claimed && component.isConnected && attempt < 9) { couponPending.set(control, href); verifyCoupon(control, component, epoch, href, kind, attempt + 1, tile); return; }
      if (claimed) { EXP.Activity.coupon('confirmed'); couponStatus = { state:'confirmed', reason:'coupon-confirmed', lastResult:'confirmed' }; }
      else { const reason = component.isConnected ? 'no-confirmation' : 'detached'; EXP.Activity.coupon('failed'); control.dataset.wardCouponFailure = reason; couponStatus = { state:'attention', reason, lastResult:'failed' }; }
      syncActivityUi();
    }, 300);
  }

  function processCoupons(roots, settings) {
    if (!EXP.Retailer.enabled(settings) || settings.safeMode || !settings.autoClipCoupons || !EXP.Retailer.features().coupons) { couponStatus = { state:'disabled', reason:'coupon-setting', lastResult:couponStatus.lastResult }; return; }
    if (couponQuarantined) { couponStatus = { state:'quarantined', reason:couponStatus.reason || 'coupon-quarantine', lastResult:couponStatus.lastResult }; return; }
    const candidates = EXP.Retailer.couponCandidates(roots);
    if (!candidates.length && couponStatus.state === 'ready') couponStatus = { state:'idle', reason:'no-eligible-coupon', lastResult:null };
    for (const control of candidates) {
      // An address that changes while one waits to be confirmed was changed by it: no other is pressed until somebody says so.
      if (!couponQuarantined && [...couponPending.values()].some((href) => href !== location.href)) stopCoupons('unexpected-navigation');
      if (couponQuarantined) return;
      if (control.dataset.wardCouponAttempted === '1') continue;
      const check = EXP.Retailer.verifyCouponTarget(control);
      // The store has changed it since, by the press on another one for example: it is left to the shopper, like all of its kind.
      if (!check) continue;
      if (!check.eligible) { if (!control.dataset.wardCouponSkipped) { control.dataset.wardCouponSkipped = check.reason; EXP.Activity.coupon('skipped'); couponStatus = { state:'attention', reason:check.reason, lastResult:'skipped' }; } continue; }
      if (couponPending.has(control)) continue;
      couponStatus = { state:'checking', reason:'awaiting-confirmation', lastResult:couponStatus.lastResult };
      const href = location.href; control.dataset.wardCouponAttempted = '1'; couponPending.set(control, href);
      try { control.click(); verifyCoupon(control, check.component, routeEpoch, href, check.kind, 0, check.tile); }
      catch (error) { couponPending.delete(control); stopCoupons('activation-error'); ExpReport.failed(Object.assign(error, { code: 'COUPON_ACTIVATION' }), 'ward.amazon.coupon'); }
    }
  }

  function resumeCoupons() {
    couponQuarantined = false; couponStoppedAt = -Infinity;
    couponPending.clear();
    couponStatus = { state:'ready', reason:'manual-resume', lastResult:couponStatus.lastResult };
    for (const control of document.querySelectorAll('[data-ward-coupon-attempted],[data-ward-coupon-failure],[data-ward-coupon-skipped]')) {
      delete control.dataset.wardCouponAttempted;
      delete control.dataset.wardCouponFailure;
      delete control.dataset.wardCouponSkipped;
    }
    if (active) processBatch([document]);
    syncActivityUi();
    return true;
  }

  function processBatch(roots = [document]) {
    if (location.href !== address) { address = location.href; worked(); }
    if (!active || stopped) return false;
    try { scan(roots); worked(); return true; } catch (error) { failed(error); return false; }
  }
  function scan(roots) {
    roots = [...new Set(roots.map(root => root.closest?.('[data-ward-instance]') || root))];
    const settings = EXP.Settings.snapshot();
    if (!EXP.Retailer.enabled(settings) || settings.safeMode) { EXP.Actions.restoreAll(); EXP.SellerClarity?.clear(); syncActivityUi(); return; }
    const pageType = EXP.Retailer.classify();
    EXP.Layout.apply(settings, pageType);
    const evidenceList = EXP.Retailer.detect(roots);
    const seenNodes = new Set();
    // One place that fails keeps nobody from treating the others; it is reported when all is done.
    let problem = null; const treat = (evidence) => { try { processEvidence(evidence, settings); } catch (error) { problem ??= error; } };
    for (const evidence of evidenceList) {
      seenNodes.add(evidence.node);
      treat(evidence);
    }
    if (settings.recommendationCleanup && EXP.Retailer.features().recommendationCleanup) {
      for (const node of EXP.Retailer.cosmeticRecommendationCandidates(roots)) {
        if (seenNodes.has(node)) continue;
        const structural = EXP.Retailer.structuralSafety(node);
        const evidence = {
          detectorId: `${EXP.Retailer.key()}.cross-sell.recommendation`,
          patternId: 'cross-sell.recommendation',
          pageType,
          node,
          signals: ['recommendation-cleanup'],
          exclusions: [],
          essentialOverlap: false,
          structuralSafe: structural.safe,
          structuralReason: structural.reason,
          confidence: 'confirmed'
        };
        EXP.Audit?.detected?.(node, {
          detectorId: evidence.detectorId,
          patternId: evidence.patternId,
          confidence: evidence.confidence,
          structuralSafe: evidence.structuralSafe,
          structuralReason: evidence.structuralReason
        });
        treat(evidence);
        seenNodes.add(node);
      }
    }
    EXP.Actions.reconcile(roots, seenNodes);
    try { EXP.SellerClarity?.process(roots, settings, pageType); } catch (error) { ExpReport.failed(Object.assign(error, { code: 'SELLER_CLARITY' }), 'ward.seller-clarity'); }
    processCoupons(roots, settings);
    EXP.Actions.prune();
    EXP.Audit?.prune?.();
    syncActivityUi();
    if (problem) throw problem;
  }

  function rebuild() { EXP.Actions.restoreAll(); EXP.SellerClarity?.clear(); EXP.Layout.cleanup(); EXP.Audit?.resetRoute?.(); if (active) processBatch([document]); }
  function navigation() {
    routeEpoch += 1;
    if (couponPending.size) stopCoupons('unexpected-navigation');
    else if (performance.now() - couponStoppedAt >= FOLLOWS_MS) { couponQuarantined = false; couponStatus = { state:'ready', reason:'navigation', lastResult:null }; }
    couponPending.clear(); EXP.Retailer.nextEpoch(); EXP.Actions.restoreAll(); EXP.SellerClarity?.clear(); EXP.Layout.cleanup(); EXP.Activity.resetRoute(); EXP.Audit?.resetRoute?.(); if (active) processBatch([document]);
  }
  function start() { if (active) return; active = true; routeEpoch += 1; couponQuarantined = false; couponStatus = { state:'ready', reason:'start', lastResult:null }; EXP.Retailer.nextEpoch(); EXP.Audit?.resetRoute?.(); processBatch([document]); }
  function stop() { active = false; couponPending.clear(); couponStatus = { state:'disabled', reason:'engine-stopped', lastResult:couponStatus.lastResult }; EXP.Actions.restoreAll(); EXP.Retailer.cleanup(); EXP.SellerClarity?.clear(); EXP.Layout.cleanup(); }
  function cleanup() { stop(); EXP.Actions.cleanup(); EXP.SellerClarity?.cleanup(); EXP.Activity.resetRoute(); EXP.Audit?.resetRoute?.(); }
  // What the menu says about the work: cheap, it is asked with every change.
  function condition() { return { stopped, health: EXP.Retailer.diagnose().health, coupon: couponStatus.state, couponsStopped: couponQuarantined }; }
  function diagnostics() { return { active, stopped, failures: failures.length, adapter: EXP.Retailer.diagnose(), coupon: { ...couponStatus, quarantined:couponQuarantined, pending:couponPending.size }, activity: EXP.Activity.snapshot(), sellerClarity: EXP.SellerClarity?.snapshot() || null, audit: EXP.Audit?.snapshot?.() || null, interventions: EXP.Actions.snapshot() }; }
  return Object.freeze({ retry, condition, start, stop, cleanup, navigation, rebuild, processBatch, resumeCoupons, diagnostics, get active() { return active; }, get couponQuarantined() { return couponQuarantined; } });
})();

// What WARD keeps the same on all devices: every setting but Safe Mode. Single settings go under their own names, so that one
// added later is included; what is in a list goes one by one.
EXP.Sync = (() => {
  const Settings = EXP.Settings, OTHERS = new Set(['schema', 'safeMode', 'retailers', 'categories', 'patterns', 'pageExceptions', 'trustedBrands']);
  const SINGLE = Object.keys(Settings.defaults).filter((name) => !OTHERS.has(name));
  const records = (settings) => ({
    setting: Object.fromEntries(SINGLE.map((name) => [name, settings[name]])), store: settings.retailers, category: settings.categories, pattern: settings.patterns,
    page: Object.fromEntries(settings.pageExceptions.map((item) => [`${item.patternId} ${item.path}`, item])), brand: Object.fromEntries(settings.trustedBrands.map((brand) => [`brand ${brand}`, brand]))
  });
  const untouched = records(Settings.validate(Settings.defaults)), fixed = (kind) => ({ fixed: Object.keys(untouched[kind]), blank: (value, id) => JSON.stringify(value) === JSON.stringify(untouched[kind][id]) });
  return ExpSync.create({
    id: 'ward', route: '/ward', keep: Settings.keep, account: () => 'ward', kinds: { setting: fixed('setting'), store: fixed('store'), category: {}, pattern: {}, page: {}, brand: {} },
    // What is saved counts, not the copy of a tab that was left open.
    read() { if (Settings.keep.read(Settings.KEY, null) === null) return {}; Settings.follow(); return Settings.fault ? null : records(Settings.snapshot()); },
    write(account, { setting, store, category, pattern, page, brand }) {
      Settings.replace({ ...Settings.snapshot(), ...setting, retailers: store, categories: category, patterns: pattern, pageExceptions: Object.values(page).slice(-200), trustedBrands: Object.values(brand) }, 'sync');
      return !Settings.fault;
    }
  });
})();

// WARD's menu. It says what is in it; Core draws it and brings Look, System, messages and updates.
EXP.UI = (() => {
  const LEVELS = [['essential', 'Essential'], ['balanced', 'Balanced'], ['custom', 'Custom']], MODES = [['inherit', 'Inherit'], ['on', 'On'], ['off', 'Off']];
  const CONTENT = [['automatic', 'Automatic'], ['hide', 'Hide'], ['dim', 'Dim']], ACTIONS = [['hide', 'Hide'], ['dim', 'Dim'], ['collapse', 'Collapse'], ['annotate', 'Annotate'], ['allow', 'Allow']];
  const CATEGORIES = [['signup-popup', 'Email Sign-Up Pop-Ups'], ['announcement', 'Announcement Bars'], ['upsell', 'Upsells'], ['urgency', 'Urgency'], ['scarcity', 'Scarcity'], ['subscription', 'Subscriptions'], ['sponsored', 'Sponsored Placements'], ['cross-sell', 'Cross-Sell Recommendations'], ['shopping-assistant', 'Shopping Assistants'], ['social-proof', 'Popularity Claims'], ['pricing', 'Reference Prices']];
  const CALM = { protectionLevel: 'balanced', contentAction: 'automatic', recommendationCleanup: true, confidencePolicy: 'confirmed-supported' };
  const DONE = { hide: 'Hidden', collapse: 'Hidden', dim: 'Dimmed', annotate: 'Labeled' }, IDLE_MS = 15000, PLACES = 8;
  // Said only where something was treated differently from what the settings ask for, or is not certain.
  const REASONS = { 'recommendation-cleanup': 'Recommendation Cleanup', 'dynamic-widget': 'Changing Content', 'unverified-container': 'Not a Whole Unit', 'essential-overlap': 'Touches Purchase Controls', 'ambiguous-confidence': 'Uncertain' };
  const set = (patch) => EXP.Settings.update(patch), label = (id) => EXP.Patterns.get(id)?.label || 'Protected Content', here = () => location.hostname + location.pathname;
  let product = null;

  const toggle = (now, name, text) => ({ kind: 'switch', id: name, label: text, on: now[name], set: (value) => set({ [name]: value }) });
  const pick = (now, name, text, options) => ({ kind: 'pick', id: name, label: text, options, value: now[name], set: (value) => set({ [name]: value }) });
  // One entry of a list of modes in the settings, such as patterns or categories.
  const mode = (now, field, id, text) => ({ kind: 'pick', id: `${field}-${id}`, label: text, options: MODES, value: now[field][id] || 'inherit', set: (value) => set((newest) => ({ [field]: { ...newest[field], [id]: value } })) });
  const store = (now, key, text) => ({ kind: 'switch', id: `store-${key}`, label: text, on: now.retailers[key] !== false, set: (value) => set((newest) => ({ retailers: { ...newest.retailers, [key]: value } })) });

  function status(now) {
    const attention = (reason, text, press) => ({ value: 'Needs Attention', tone: 'bad', reason, buttons: text ? [{ id: 'status-action', label: text, press }] : [] });
    if (EXP.Settings.fault === 'unread') return attention('Saved settings could not be read.', 'Reload', () => location.reload());
    if (EXP.Settings.fault === 'unsaved') return attention('Settings are not saved. The script manager refused them.', 'Try Again', EXP.Settings.retry);
    if (now.safeMode) return { value: 'Paused', reason: EXP.Settings.damaged ? 'Safe Mode is on. Damaged settings were put aside.' : 'Safe Mode is on.' };
    if (!now.enabled) return { value: 'Off' };
    if (!EXP.Retailer.eligible()) return { value: 'Waiting', reason: 'This page belongs to no supported store.' };
    if (!EXP.Retailer.enabled(now)) return { value: 'Off', reason: 'Switched off for this store.' };
    const { stopped, health, coupon, couponsStopped } = EXP.Engine.condition();
    if (stopped) return attention('Protection stopped after three failures.', 'Try Again', EXP.Engine.retry);
    if (couponsStopped) return attention('Coupon clipping stopped after a failed attempt.', 'Resume', EXP.Engine.resumeCoupons);
    if (coupon === 'attention') return attention('A coupon could not be confirmed. Look at it before you use it.');
    if (health === 'degraded') return attention('Part of this store could not be read. Everything you need stays visible.');
    return { value: 'Working', tone: 'good' };
  }

  const found = () => EXP.Actions.snapshot().filter((item) => item.connected && item.action !== 'allow');
  // "7 Hidden · 2 Dimmed"
  const state = (item) => item.revealed ? 'Revealed' : DONE[item.action], why = (item) => REASONS[item.reason] || (item.confidence === 'supported' ? 'Supported' : ''), words = (...parts) => parts.filter(Boolean).join(' · ');
  const counted = (items) => { const totals = {}; for (const item of items) totals[state(item)] = (totals[state(item)] || 0) + 1; return Object.entries(totals).map(([name, number]) => `${number} ${name}`).join(' · '); };
  const each = (items, run, revealed) => () => { for (const item of items) if (item.revealed === revealed) run(item.id); };
  // One row for each kind of content on the page. Where there are more of a kind, it unfolds to the first of them one by one: some have
  // no Show button of their own.
  const places = (id, group) => group.slice(0, PLACES).map((item, at) => ({ kind: 'line', id: `place-${item.id}`, label: `${label(id)} ${at + 1}`, sub: words(state(item), why(item)),
    buttons: [{ id: `show-${item.id}`, label: item.revealed ? 'Protect Again' : 'Show', name: `${item.revealed ? 'Protect' : 'Show'} ${label(id)} ${at + 1}`, press: () => (item.revealed ? EXP.Actions.endReveal : EXP.Actions.reveal)(item.id) }] }));
  function kinds(items) {
    const groups = new Map(); for (const item of items) groups.set(item.patternId, [...(groups.get(item.patternId) || []), item]);
    return [...groups].map(([id, group]) => {
      const name = EXP.Patterns.get(id).plural, shown = group.every((item) => item.revealed), reasons = [...new Set(group.map(why))];
      return { kind: group.length > 1 ? 'more' : 'line', id: `kind-${id}`, label: name, sub: words(counted(group), reasons.length === 1 && reasons[0]), rows: () => places(id, group),
        buttons: [{ id: `show-${id}`, label: shown ? 'Protect Again' : 'Show', name: `${shown ? 'Protect' : 'Show'} ${name}`, press: shown ? each(group, EXP.Actions.endReveal, true) : each(group, EXP.Actions.reveal, false) },
          { id: `allow-${id}`, label: 'Allow', name: `Allow ${name} on This Page`, press: () => set((newest) => ({ pageExceptions: [...newest.pageExceptions.filter((one) => one.path !== here() || one.patternId !== id), { path: here(), patternId: id }] })) }] };
    });
  }
  function protect(now, items) {
    const calm = Object.entries(CALM).every(([name, value]) => now[name] === value);
    return [
      toggle(now, 'enabled', 'Enable WARD'), pick(now, 'protectionLevel', 'Protection Level', LEVELS), pick(now, 'contentAction', 'Content Action', CONTENT),
      { kind: 'line', id: 'calm', label: 'Calm Shopping', buttons: [{ id: 'calm-apply', label: calm ? 'Applied' : 'Apply', name: 'Apply Calm Shopping', disabled: calm, press: () => set(CALM) }] },
      now.protectionLevel === 'custom' && { kind: 'more', id: 'custom-policy', label: 'Custom Policy', rows: () => [pick(now, 'defaultAction', 'Default Action', ACTIONS), pick(now, 'confidencePolicy', 'Confidence', [['confirmed', 'Confirmed Only'], ['confirmed-supported', 'Confirmed and Supported']]), { kind: 'gap' }, ...CATEGORIES.map(([id, text]) => mode(now, 'categories', id, text))] },
      { kind: 'gap' },
      items.length ? { kind: 'more', id: 'on-page', label: 'On This Page', value: items.length, sub: counted(items), rows: () => kinds(items) }
        : { kind: 'line', id: 'on-page-none', label: 'On This Page', value: 'Nothing Found' },
      { kind: 'line', id: 'this-page', label: 'This Page', buttons: [{ id: 'reveal-page', label: 'Reveal', name: 'Reveal This Page', disabled: !items.some((item) => !item.revealed), press: each(items, EXP.Actions.reveal, false) }, { id: 'reapply-page', label: 'Reapply', name: 'Reapply on This Page', disabled: !items.some((item) => item.revealed), press: each(items, EXP.Actions.endReveal, true) }] },
      now.pageExceptions.length > 0 && { kind: 'more', id: 'exceptions', label: 'Allowed Pages', value: now.pageExceptions.length, rows: () => now.pageExceptions.map(({ path, patternId }) => ({
        kind: 'line', id: `allowed-${patternId}-${path}`, label: path, sub: label(patternId), buttons: [{ label: 'Remove', name: `Remove ${label(patternId)} on ${path}`, press: () => set((newest) => ({ pageExceptions: newest.pageExceptions.filter((one) => one.path !== path || one.patternId !== patternId) })) }] })) }
    ];
  }

  // The brand on this page is shown as the store writes it; they are kept without capitals and spaces.
  function brands(now) {
    const written = EXP.Retailer.sellerFacts(document)?.brand || '';
    return [...[...now.trustedBrands].reverse().map((brand) => { const name = EXP.SellerClarity.normalize(written) === brand ? written : brand[0].toUpperCase() + brand.slice(1); return { kind: 'line', id: `brand-${brand}`, label: name, buttons: [{ label: 'Remove', name: `Remove ${name}`, press: () => set((newest) => ({ trustedBrands: newest.trustedBrands.filter((item) => item !== brand) })) }] }; }),
      { kind: 'wide', buttons: [{ id: 'brands-clear', label: 'Remove All', press: () => set({ trustedBrands: [] }) }] }];
  }
  function shop(now) {
    const key = EXP.Retailer.key(), name = EXP.Retailer.label(), features = EXP.Retailer.features(), known = EXP.Retailer.patternIds(), address = EXP.Retailer.address(), others = EXP.Retailers.all().filter((adapter) => adapter.key !== key);
    const { coupon } = EXP.Engine.condition(), patterns = EXP.Patterns.all().filter((pattern) => known.has(pattern.id)), own = patterns.filter((pattern) => ['on', 'off'].includes(now.patterns[pattern.id])).length;
    return [
      key !== 'none' && store(now, key, `Protect ${name}`),
      key === 'shopify' && now.retailers.shopify !== false && { kind: 'switch', id: 'store-address', label: `Protect ${address}`, on: !now.disabledHosts.includes(address), set: (value) => set((newest) => ({ disabledHosts: [...newest.disabledHosts.filter((host) => host !== address), ...(value ? [] : [address])] })) },
      features.coupons && toggle(now, 'autoClipCoupons', 'Auto-Clip Coupons'),
      features.coupons && now.autoClipCoupons && { checking: { kind: 'line', id: 'coupon', label: 'Coupon', value: 'Checking' }, confirmed: { kind: 'line', id: 'coupon', label: 'Coupon', value: 'Clipped', tone: 'good' } }[coupon],
      features.compactSearch && toggle(now, 'compactSearch', 'Compact Search'), features.recommendationCleanup && toggle(now, 'recommendationCleanup', 'Recommendation Cleanup'),
      ...(EXP.Retailer.supportsSellerClarity() ? [{ kind: 'gap' }, toggle(now, 'sellerClarity', 'Seller Notes'), EXP.Retailer.supportsBrandLabels() && toggle(now, 'sellerClaritySearch', 'Search Brand Labels'), toggle(now, 'sellerClarityAlways', 'Always Show Seller Summary'),
        now.trustedBrands.length > 0 && { kind: 'more', id: 'trusted-brands', label: 'Trusted Brands', value: now.trustedBrands.length, rows: () => brands(now) }] : []),
      { kind: 'gap' },
      patterns.length > 0 && { kind: 'more', id: 'patterns', label: 'Patterns', value: own ? `${own} Changed` : '', rows: () => patterns.map((pattern) => mode(now, 'patterns', pattern.id, pattern.plural)) },
      { kind: 'more', id: 'other-stores', label: 'Other Stores', value: `${others.filter((adapter) => now.retailers[adapter.key] !== false).length} On`, rows: () => others.map((adapter) => store(now, adapter.key, adapter.label)) }
    ];
  }

  function describe() {
    const now = EXP.Settings.snapshot(), items = found(), hidden = items.filter((item) => !item.revealed && DONE[item.action] === 'Hidden').length;
    return { get status() { return status(now); }, drawers: [
      { id: 'protect', name: 'Protect', icon: 'shield', live: !EXP.Retailer.enabled(now) ? 'Off' : now.safeMode ? 'Paused' : hidden ? `${hidden} Hidden` : items.length ? `${items.length} Marked` : '', rows: () => protect(now, items) },
      { id: 'store', name: EXP.Retailer.label(), icon: 'bag', rows: () => shop(now) }],
      look: () => [toggle(now, 'nonColorIndicators', 'Non-Color Indicators'), toggle(now, 'menuAutoClose', 'Auto-Close Menu')], system: () => [toggle(now, 'safeMode', 'Safe Mode')] };
  }

  function mount() {
    if (window.top !== window.self || product) return;
    product = ExpProduct.mount({ id: 'ward', name: 'WARD', version: EXP.VERSION, mark: EXP.ICON, repository: 'ExtraPotions/WARD', support: 'https://ko-fi.com/expdare', notes: EXP.NOTES, loud: EXP.LOUD, shortcut: 'w', keep: EXP.Settings.keep, scan: true,
      settings() { const now = EXP.Settings.snapshot(); return { ...now, reduceMotion: now.reducedMotion === 'reduce', marks: now.nonColorIndicators }; },
      change: ({ reduceMotion, ...patch }) => set(reduceMotion === undefined ? patch : { ...patch, reducedMotion: reduceMotion ? 'reduce' : 'system' }),
      describe, sync: EXP.Sync, idle: () => EXP.Settings.snapshot().menuAutoClose ? IDLE_MS : 0,
      report: () => ({ settings: EXP.Settings.diagnosticSnapshot(), ...EXP.Engine.diagnostics() }), changed: EXP.Settings.changed,
      transfer: { name: 'ward-settings.json', write: EXP.Settings.exportData, read: (file) => { EXP.Settings.replace(EXP.Settings.prepareImport(file), 'import'); if (EXP.Settings.fault) throw Error('The script manager refused to save it.'); } } });
  }
  function remove() { product?.destroy(); product = null; }
  return Object.freeze({ mount, remove, refresh: () => product?.update(), get product() { return product; } });
})();

// Starts WARD on a store page and keeps it in step with the settings and the page.
EXP.App = (() => {
  const undo = []; let watching = false;
  const body = () => new Promise((resolve) => {
    const look = () => { if (!document.body) return; observer.disconnect(); resolve(); }, observer = new MutationObserver(look);
    observer.observe(document, { childList: true, subtree: true }); look();
  });
  function work() {
    const settings = EXP.Settings.snapshot(); EXP.SiteTheme.apply(settings);
    if (EXP.Engine.active) EXP.Engine.rebuild(); else if (EXP.Retailer.enabled(settings)) EXP.Engine.start();
    if (EXP.Engine.active && !watching) { watching = true; undo.push(ExpPage.onChange((roots) => EXP.Engine.processBatch(roots))); }
    EXP.UI.refresh();
  }
  async function start() {
    // The colours come first, so that a store does not flash before it has a body.
    EXP.Settings.load(); if (document.documentElement) EXP.SiteTheme.apply();
    await body();
    EXP.UI.mount(); work();
    undo.push(EXP.Settings.subscribe(work), ExpPage.onAddress(() => { EXP.SiteTheme.apply(); EXP.Engine.navigation(); }));
    // Settings changed in another tab count here as soon as this one is looked at again.
    const seen = () => { if (!document.hidden) EXP.Settings.follow(); };
    document.addEventListener('visibilitychange', seen); undo.push(() => document.removeEventListener('visibilitychange', seen));
  }
  function stop() { for (const step of undo.splice(0)) step(); watching = false; EXP.SiteTheme.clear(); EXP.Engine.cleanup(); EXP.UI.remove(); }
  return Object.freeze({ start, stop });
})();
EXP.App.start().catch((error) => ExpReport.failed(error, 'ward'));
});
})();
