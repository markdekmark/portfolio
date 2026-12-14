# Features

Each finished component gets a checkmark and a brief description of how it works.

## Layout and design

- ✅ **Background image with transparent panel**
  The picture (`css/images/blacklodge.webp`) is set on `body` in `css/style.css` with `background-size: cover`, and `background-position` keeps the bottom of the tall picture in view. All content sits in a `.page` panel whose color is `rgba(70, 75, 72, 0.5)`; the last number is the 0.5 transparency, so the picture shows through. One line changes the background of all three pages.

- ✅ **Consistent colors and typography**
  Colors and fonts are stored once as CSS variables in `:root`. Headings use Oswald and body text uses Jost, both from Google Fonts.

- ✅ **Organized code**
  HTML and CSS are in separate files. One stylesheet, `css/style.css`, is shared by all three pages and has a table of contents, numbered sections and comments.

## Header and navigation

- ✅ **Navigation between three pages**
  Every page has the same `<nav>` with three links: My Websites (`index.html`), American Resume (`american-resume.html`) and Europass (`europass.html`). It is a CSS Grid: one column on phones, three columns from 480px. The link for the current page has the class `active`, which gives it a dark background.

- ✅ **Greeting header (CSS Grid)**
  The `.greeting` block is a grid. On phones it has one column (title above text). From 768px it becomes two columns (`2fr 1fr`) with the title on the left and the introduction on the right. The title size uses `clamp()` so it grows smoothly with the screen.

## Home page: my websites

- ✅ **Bootstrap carousel of three websites**
  A Bootstrap 5 carousel with three slides. Each slide holds one website inside an `<iframe>` that points to that website's first page: `site1/hw7.html`, `site2/hw5.html` or `site3/hw6.html`.

- ✅ **Working links inside each website (9 pages in total)**
  Because every website runs in its own iframe, clicking a link in that website's own menu loads its other pages inside the same slide. The carousel stays where it is.

- ✅ **Title bar above each website**
  Each slide has a bar with the website's name, a line listing the main features used to build it, and two buttons. The name and features line are grouped in `.site-text`, which has `flex: 1` so it takes the free space. The buttons are in `.site-links` with `margin-left: auto`, which keeps them at the right edge at every width; on a narrow phone they drop below the text.

- ✅ **"First page" and "Full size" buttons**
  "First page" reloads that website's home page inside the slide (the link's `target` is the iframe's `name`). "Full size" opens the website in a new browser tab.

- ✅ **Carousel controls that do not block the websites**
  Bootstrap normally places the arrows on top of the slide. Here they are moved into a strip below it, with the dots between them, so every link inside a website can be clicked. Auto-sliding is off (`data-bs-interval="false"`), so a slide never moves away while someone is reading.

- ✅ **Carousel that grows and shrinks with the screen**
  Each website window is `width: 100%` and uses `aspect-ratio`, so its height always follows its width. A `max-height` in `vh` keeps it from becoming taller than the screen.

## The three websites in the carousel

- ✅ **Website 1: Personal Site (Alan Wake-themed)**
  Three pages: Home (`hw7.html`), About (`about.html`) and Contact (`contact.html`). Built with an HTML page layout, an external CSS stylesheet (`styles.css`) and the jQuery library with a script in `js/app.js`. Includes an embedded video and map, a resume table and a contact form.

- ✅ **Website 2: Hobby Site (Shamisen-themed)**
  Three pages: About (`hw5.html`), Zao (Types) (`zao.html`) and Songs (`songs.html`). A Figma design built in HTML and CSS, laid out with CSS Grid and adapted to screen sizes with media queries.

- ✅ **Website 3: Cause Site (Lumon Industries-themed)**
  Three pages: Home (`hw6.html`), Macrodata (`refine.html`) and Tempers (`tempers.html`). Built with the Bootstrap grid (`container`, `row`, `col`) and Bootstrap components: a navbar with a slide-out menu, carousels, cards, an accordion, a toast and buttons.

## Resume pages

- ✅ **American resume page**
  `american-resume.html` follows the U.S. resume format: one column, name and contact details centered, education first. Each entry uses two `.entry-row` grids: organization and place, then role and date. On phones the place and date sit underneath; from 768px they move to the right edge, as on a printed resume.

- ✅ **Europass CV page**
  `europass.html` follows the Europass format. Personal information is a definition list (`<dl>`) in a grid of one, two or three columns depending on the screen. From 768px each entry is a two-column grid with the dates and place on the left and the text on the right. Languages are in a table with the Europass columns (understanding, speaking, writing) and A1 to C2 levels; the table can scroll sideways on small phones. Skills are shown as tags using Flexbox.

- ✅ **Links to organizations**
  Schools, employers and events link to their websites and open in a new tab. On the American resume the organization name itself is the link. On the Europass page each entry has a "Website" line showing the address, which is how Europass presents links.

## Footer

- ✅ **Footer with social links**
  Four links (LinkedIn, Instagram, TikTok, Facebook) with Bootstrap Icons, laid out with CSS Grid: 2 x 2 on phones and one row of four from 768px. Each opens in a new tab.

## Responsive design

- ✅ **Responsive layout (mobile-first)**
  The base CSS is written for phones. Media queries with `min-width` add changes at three breakpoints:
  - 480px: navigation in one row, more padding, square website window
  - 768px: two-column header, four footer links in one row, 4:3 website window, resume dates beside the text
  - 1024px: wider spacing, 16:9 website window, fixed background, resume contact details on one line

- ✅ **Fluid sizing and flexible media**
  Sizes use relative units (`rem`, `%`, `fr`, `vw`). The page panel has `max-width: 81.25rem`. Images and iframes have `max-width: 100%` so nothing overflows. The viewport meta tag is in the `<head>` of every page.
