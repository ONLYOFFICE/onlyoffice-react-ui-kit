# Changelog

## 1.46.0

- header → Menu → Products: 'Connectors' and 'See more' link to /all-connectors with the language after the path (/all-connectors/fr; zh-hans → /zh, pt-br → /pt; vi, el, hi, hy → no language)

## 1.45.1

- header, footer: links render when the bundler serves next/link as an ES module (Storybook on Vite); no visible change on a Next.js site

## 1.45.0

- advent-announce, header → Menu → Resources → Blog: '35 fixed vulnerabilities' => '40+ fixed vulnerabilities' in all languages; text translated into cs, el, hi, hy, nl (was in English)
- footer (zh, zh-hans): WeChat and WeChat Channels icons and QR codes in WebP, 1480 KB → 32 KB together (the WeChat Channels icon 1389 KB → 4 KB: 1024 px → 96 px, drawn at 24 px); no visible change
- footer (zh, zh-hans) → WeChat QR code: the caption fits in two lines and no longer covers the code
- header → Menu: lighter pictures, no visible change: Partners → Events 2131 KB → 10 KB (events.webp), Resources → Blog 303 KB → 21 KB (menu-blog-1.webp), icon sprite 546 KB → 284 KB (222 KB → 69 KB gzipped)

## 1.44.0

- advent-announce: close button in the line's chevron colour (#7a7d94, #bcbeca in dark theme), transparent with a light background on hover (was a dark circle); icon 10×10 to match the chevron
- footer: fix French typo in 'Get free apps' (applications)

## 1.43.0

- header → Menu → Developers
  - Add 'For AI-native developers' column: Developer skills (/agent-skills), MCP server (/mcp-server)
  - API Docs, Launch demo, Get it now moved to the bottom row
- footer → Solutions
  - Add Finance (/for-finance), Hosting providers (/hosting-providers), Legal (/for-legal), Semiconductors (/for-semiconductors)
  - Sort links alphabetically
- header, footer: dark theme colors aligned with design
  - header: menu items, Log in, search, phone and language icons #bcbeca, white on hover; menu item hover underline white (was blue)
  - footer: links #bcbeca, headings #e7e8ee, copyright #a6a8b8; app, call and social buttons rgba(58, 60, 73, 0.5), 0.8 on hover

## 1.42.0

- advent-announce
  - Back to 'Meet ONLYOFFICE Docs 10.0' after 'Black Friday'
  - optional close button (`closable`, `onClose`); a closed announcement stays hidden until the next campaign
- `dist` is built on install from git (`prepare`) and no longer committed; Storybook moved to `.storybook/`, so installs fetch only the build tools

## 1.41.0

- advent-announce: Black Friday

## 1.40.0

- footer
  - Add 'Solutions' column
  - Comparison: shorten link names to 'vs <product>'
  - Get help: add 'Compare editions'
  - 'Support contact form' moved from Get help to Contact us and renamed to 'Support requests'
  - Get help → Order demo: link with from=footer, with cta_click analytics

## 1.39.0

- header → Menu → Resources, footer: add Office Online Server comparison
- footer
  - Comparison: add OpenOffice
  - Contact us: Sales Questions, Partner Inquiries → contact forms (was mailto), with cta_click analytics

## 1.38.1

- header: update translations

## 1.38.0

- header
  - Enterprise: dropdown (Why Docs Enterprise, Get it now, Book a demo)
  - Developers: add Get it now
  - Download: new items with descriptions (Docs Enterprise, Docs Developer, Desktop apps, Mobile apps)

## 1.37.1

- header → Menu → Resources, footer: Help Center link → https://helpcenter.onlyoffice.com (drop /index.aspx)

## 1.37.0

- header, footer, advent-announce: add vi locale
- header
  - Menu: dark theme, mobile: keep gray text for open/active items (was white)
  - Language selector: update list styles (rounded hover highlight, colors)
- footer
  - Add Bluesky link (all locales except zh)
  - Language selector: update styles to match the new design

## 1.36.3

- header → Menu → Pricing: fix mobile arrow image path

## 1.36.2

- footer
  - Get help: add Legal notice link (/legalterms)
  - ru: fix Academy link label (ONLYOFFICE => Академия)
- advent-announce
  - ar: right-to-left text order, mirrored arrow
  - Desktop: per-locale text width so lines break before numbers (de, es, fr, it, pt, ru, sr)
  - es: increase line height so the second line doesn't touch the badge
  - Align with design: dark theme badge, 24px arrow with theme colors, mobile badge size
  - Remove unused decor images and styles

## 1.36.1

- footer
  - Remove Security column (with HIPAA / GDPR icons)
  - ONLYOFFICE Academy => Academy (all locales)
  - Default gray buttons (Free Apps, Request call, social links): #f9f9f9 => #f3f4f7

## 1.36.0

- advent-announce: Meet ONLYOFFICE Docs 10.0
- header → Menu
  - Update menu styles and icons
  - Products
    - New submenu structure (DocSpace / Docs tabs, rooms, connectors, security link)
    - ONLYOFFICE Docs: Unify editor links across all locales (previously only /en had new paths)
      - /document-editor => /word-processor
      - /spreadsheet-editor => /sheets
      - /presentation-editor => /slides
  - Remove the old Enterprise section
  - Rework Developers and Resources sections
  - Resources → Blog: ONLYOFFICE Docs 9.4 released => Meet ONLYOFFICE Docs 10.0
- header: Login/SignUp button: /docspace-registration => /signup
- header → Search
  - New input style: search icon instead of label
  - Keep the navigation visible while search is open (≥ 1440px)
- footer
  - Redesign social links block and language selector, update footer item styles and icons
  - New column layout: Features, Templates / Collaborate / Convert, Comparison, Get help / Security, Get news / Contact us
  - Add Features section (word processor, sheets, slides, forms, PDF, eBook, diagrams, collaboration, signature, security)
  - Comparison: add Foxit PDF Editor, Zoho Office, Quip; Hancom => Hancom Office
  - Remove For education, For non-profits, template subitems, For translators / For influencers, Legal notice
  - Converters => Convert, Community => Forum, ONLYOFFICE Academy => Training courses, Convert text files => Convert text documents (all locales)
- Header, Footer, AdventAnnounce: font-family uses the site variable `--new-design-font-family` (fallback "Sora"; "Inter" for the ru announce)
- Search block fixes

## 1.35.1

- header -> Menu -> Products: fix Accessibility/Sustainability links locale duplication (404 for all languages except EN)

## 1.35.0

- header -> Menu -> Resources -> Blog: ONLYOFFICE DocSpace 3.6 released => ONLYOFFICE DocSpace 3.7 released
- Add missing arabic translation

## 1.34.0

- advent-announce: Back to school with ONLYOFFICE!

## 1.33.2

- footer
  - Fix "Blog" link locale duplication (404 for all languages except EN)
  - Remove `target="_blank"` from "Follow us on:" → Blog icon (internal link, opens in same tab)

## 1.33.1

- Fix font import

## 1.33.0

- advent-announce: ONLYOFFICE turns 16!
- header: Update link https://www.onlyoffice.com/app-directory to https://www.onlyoffice.com/marketplace

## 1.32.1

- advent-announce: Update links for Arabic and Portuguese

## 1.32.0

- advent-announce: ONLYOFFICE DocSpace 3.7 released

## 1.31.0

- advent-announce: ONLYOFFICE Docs 9.4 released
- header → Menu:
  - Products: Update "Accessibility" link
  - Resources → Blog: ONLYOFFICE Docs 9.4 released

## 1.30.2

- Update forum link
- Rename "Forum" to "Community" in header and footer

## 1.30.1

- header
  - Fix phone display for RTL
  - Fix styles

## 1.30.0

- header -> Phone: display US phone number if IP is from USA

## 1.29.0

- advent-announce
  - ONLYOFFICE Docs 9.3 released
- header
  - Menu -> Resources -> Blog: Update to Docs 9.3

## 1.28.0

- Update config and dependencies

## 1.27.0

- footer
  - Remove ISO, HDS from "Security"

## 1.26.0

- footer
  - Replace WeChat Public Account QR code
  - Add WeChat Video logo with QR code
  - Remove Toutiao logo and link

## 1.25.0

- header
  - Menu -> Resources: update "Gift shop" link

## 1.24.0

- header
  - Menu -> Resources: remove "Training courses"
- footer
  - Replace "Training courses" with "ONLYOFFICE Academy"

## 1.23.0

- header
  - Products → Other products: Add "ONLYOFFICE MCP Server" menu item

## 1.22.0

- header → Products → ONLYOFFICE Docs: Correct links in the /en menu
  - /office-suite => /docs
  - /document-editor => /word-processor
  - /spreadsheet-editor => /sheets

## 1.21.0

- advent-announce
  - Explore the latest AI updates in ONLYOFFICE
- header
  - Products
    - ONLYOFFICE Docs: "Diagram Viewer" → "Diagram viewer"
    - Other products
      - Add "AI in ONLYOFFICE"
      - Remove "Online converters"
    - footer
      - Replace "AI assistant" → "Online converters"
      - Add "Book a demo"
  - Resources → Blog
    - "ONLYOFFICE Docs 9.1 released" → "ONLYOFFICE Docs 9.2 released"
    - "ONLYOFFICE DocSpace 3.5 released" → "ONLYOFFICE DocSpace 3.6 released"
  - Update text of the button "Login" → "Log in" (for English)
  - Update the "Download" and "Log in / Sign up" button styles on the mobile version

## 1.20.0

- header
  - Add aria attributes
- footer
  - Adjust heading structure

## 1.19.0

- Disable prefetch for Link component
- footer
  - Improve form handling and added error messages in Subscribe modal

## 1.18.0

- advent-announce
  - Meet ONLYOFFICE DocSpace 3.5
- header
  - Menu -> Resources -> Blog: Update DocSpace 3.1 -> DocSpace 3.5
  - Add header themes: white-secondary, white-tertiary
  - Add menu closing when clicking the button again on desktop
  - Fix incorrect menu items click with touchscreen on mobile
  - Fix search closing behavior on mobile

## 1.17.0

- advent-announce
  - ONLYOFFICE Docs 9.1 released
- header
  - Resources:
    - Update Docs 9.0 to Docs 9.1

## 1.16.0

- header
  - Сhange border-radius for Download and Login/Sign up buttons
  - Fix links for Marketplace and Blog

## 1.15.0

- advent-announce
  - Get ready for ONLYOFFICE Docs 9.1

## 1.14.0

- Update next.js version
- header
  - Update mouse leave event
  - Remove Workspace from Pricing menu
  - Fix active menu highlight
  - Resources:
    - Rename "ForContributers" to "ForContributors"
    - Fix key typo "ForInfluencers" in Portuguese
- footer
  - Update Mail popup form
  - Replace Xiaohongshu with Weibo in Chinese
  - Fix Language selector styles
  - Fix Mail popup api

## 1.13.2

- header
  - Close search on page navigation

## 1.13.1

- header
  - Add id for download links
  - Fix styles

## 1.13.0

- advent-announce
  - Rename AdventAnnounce to OOAdventAnnounce
- header
  - Rename HeaderMenu to OOHeader
  - Replace menu with full header component
- footer
  - Rename FooterMenu to OOFooter
  - Add links to Templates, Converters, For Educations
  - Add "For non-profits", "Security" sections
  - Add language selector
  - Change round social icons to square with rounding

## 1.12.0

- advent-announce
  - ONLYOFFICE Docs 9.0 released
- header-menu
  - Products:
    - Replace Zoom meeting rooms with Meeting Rooms
    - add Moodle to ONLYOFFICE DocSpace > DocSpace connectors
    - add Diagram Viewer to ONLYOFFICE Docs > What is ONLYOFFICE Docs
    - add Telegram to ONLYOFFICE Docs > Docs connectors
  - Resources: replace Blog "Meet ONLYOFFICE Docs 9.0" with "ONLYOFFICE Docs 9.0 released"

## 1.11.0

- advent-announce
  - Meet ONLYOFFICE Docs 9.0
- header-menu
  - Resources: replace Docs 8.3 with Docs 9.0

## 1.10.0

- advent-announce
  - ONLYOFFICE DocSpace 3.1 released
- header-menu
  - Resources: update 1st blog to "ONLYOFFICE DocSpace 3.1 released"

## 1.9.0

- Add Dutch language

## 1.8.1

- header-menu
  - Products: fix "Créateur de livres électroniquesroniques" to "Créateur de livres électroniques" in French
  - Resources: update 2nd blog to "ONLYOFFICE Docs 8.3 released: PDF stamps, enhanced format support, Merge Shapes, and more"

## 1.8.0

- advent-announce
  - ONLYOFFICE Docs 8.3 released
- header-menu
  - Products: change some Docs connectors for Chinese (add Alfresco and Seafile)
  - Log in | Sign up: remove dropdown, add https://www.onlyoffice.com/docspace-registration.aspx link to the button
  - Resources: fix helpcenter links in German, French, Spanish, Russian, Italian

## 1.7.0

- advent-announce
  - Add New Year banner for Chinese

## 1.6.0

- header-menu
  - Remove "Get ONLYOFFICE" menu
  - Remove "Login" menu on mobile
  - Add "Download", "Login | Sing up" menu
  - Add "Virtual data rooms", replace "AI assistant" link in Products menu
  - Replace blog "2024 插件开发大赛" with "Docs 8.2" in Resources menu in Chinese

## 1.5.1

- header-menu
  - Fix translation for Arabic

## 1.5.0

- Add translations for Arabic
- advent-announce
  - Update styles for Arabic

## 1.4.4

- header-menu
  - Fix "all connectors" icon in Products menu
  - Update link for Contact sales in Enterprise and Developers menu

## 1.4.3

- header-menu
  - Add DocSpace Developer for Pricing menu

## 1.4.2

- footer-menu
  - Fix translation "Pour les ensaignants" » "Pour les enseignants" for French subsite

## 1.4.1

- advent-announce
  - Fix styles for Arabic

## 1.4.0

- advent-announce
  - ONLYOFFICE DocSpace 3.0 released
- header-menu
  - Replace "Document Editor" with "Document editors" in Products > DocSpace menu
  - Update Developers menu
  - Update Get ONLYOFFICE menu (except Italian, French, German)
  - Replace links for download pages
- footer-menu
  - Change Discord link

## 1.3.1

- header-menu
  - Update styles for Products, Partners, Pricing menu

## 1.3.0

- header-menu
  - Update Products and Developers menu
  - Update Get ONLYOFFICE menu in German, French, Italian

## 1.2.0

- Add translations for Arabic
- advent-announce
  - Update styles for Arabic
- footer-menu
  - Update social links

## 1.1.0

- Add translations for Arabic

## 1.0.0

- Initial release
