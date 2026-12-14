# Mark Dekman | Portfolio

A three-page personal website. The home page presents three websites I built, inside one Bootstrap carousel, and two further pages show my resume in the American format and in the Europass format.

**Live site:** [https://i6.cims.nyu.edu/~md7019/Assignments/portfolio/index.html]

## Summary

| Page | File | What it shows |
|---|---|---|
| My Websites | `index.html` | A carousel with three slides, one per website. Each website is loaded in an `<iframe>`, so its own menu works and all nine pages can be browsed without leaving the portfolio. |
| American Resume | `american-resume.html` | My resume in the U.S. format: one column, education first, month and year dates. |
| Europass | `europass.html` | My CV in the European Union's Europass format: personal information, day/month/year dates, and a language table with A1 to C2 levels. |

The three websites in the carousel:

| Website | Folder | Pages | Main features used |
|---|---|---|---|
| Personal Site (Alan Wake-themed) | `site1` | Home, About, Contact | HTML page layout, external CSS stylesheet, jQuery library with events and effects |
| Hobby Site (Shamisen-themed) | `site2` | About, Zao (Types), Songs | UI/UX implementation from Figma, CSS Grid, media queries |
| Cause Site (Lumon Industries-themed) | `site3` | Home, Macrodata, Tempers | Bootstrap grid, Bootstrap components, responsive optimization |

Every page of the portfolio shares the same header navigation, footer with social links, fonts and colors. A background picture fills the screen, and the content sits on a half-transparent panel so the picture shows through. The layout is responsive and written mobile-first.

**Built with:** HTML5, CSS3 (Grid, Flexbox, media queries), Bootstrap 5.3 (carousel), Bootstrap Icons, Google Fonts (Oswald and Jost).

## Getting Started

### Features

- Full-screen background image behind a panel with 0.5 transparency
- Navigation bar with three links on every page, with the current page highlighted
- Greeting header built with CSS Grid (one column on phones, two columns from 768px)
- Bootstrap carousel showing three complete websites
- Links inside each website work, giving access to all 9 pages
- Bar above each website with its name, the main features used to build it, and two buttons
- "First page" and "Full size" buttons that stay at the right edge of the bar
- Arrows and dots placed below the slides so they never cover a website's links
- No auto-sliding, so a slide does not move while it is being read
- American resume page that follows the U.S. layout (place and date at the right edge on wide screens)
- Europass CV page that follows the Europass layout (dates in a left column, language level table, skills as tags)
- Organizations on both resume pages link to their websites
- Responsive, mobile-first layout with breakpoints at 480px, 768px and 1024px
- Carousel that grows and shrinks with the screen (`aspect-ratio`)
- Fluid sizing with relative units, `max-width` and `clamp()`
- Footer with four social links in a responsive grid
- Colors and fonts defined once as CSS variables in a single shared stylesheet

More detail on how each feature works is in [FEATURES.md](FEATURES.md).

### Folder structure

```
portfolio/
├── index.html             home page: my websites
├── american-resume.html   resume, American format
├── europass.html          CV, Europass format
├── css/
│   ├── style.css          all styles, shared by the three pages
│   └── images/
│       └── blacklodge.webp   background picture
├── site1/                 Personal Site
│   ├── hw7.html           Home
│   ├── about.html         About
│   ├── contact.html       Contact
│   ├── styles.css
│   ├── js/
│   ├── Images/
│   └── fonts/
├── site2/                 Hobby Site
│   ├── hw5.html           About
│   ├── zao.html           Zao (Types)
│   ├── songs.html         Songs
│   ├── custom.css
│   ├── images/
│   └── icons/
├── site3/                 Cause Site
│   ├── hw6.html           Home
│   ├── refine.html        Macrodata
│   ├── tempers.html       Tempers
│   ├── css/
│   └── images/
├── README.md
├── FEATURES.md
└── PROMPT_LOG.md
```

### Run it on your computer

1. Download or clone this folder.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server** (Live Server extension).

Opening `index.html` by double-clicking also works, but embedded YouTube videos inside the websites may show an error unless the page is served by Live Server or a real web server.

An internet connection is needed, because Bootstrap, jQuery, the icons and the fonts are loaded from a CDN.

### Customize it

| To change | Edit |
|---|---|
| Background picture | the file in `css/images/`, and the `background-image` line in section 2 of `css/style.css` |
| Which part of the picture shows | the `background-position` line just below it |
| Panel transparency | `--panel` in section 1 of `css/style.css` (the last number, `0.5`) |
| Colors and fonts | the variables in section 1 of `css/style.css` |
| Navigation links | the `<nav class="main-nav">` at the top of each page |
| Greeting text | the `<div class="greeting">` in each page |
| A website's name and features line | the `<div class="site-text">` in its slide in `index.html` |
| The three websites | the files inside `site1`, `site2` and `site3` |
| Resume content | `american-resume.html` and `europass.html` |
| Social links | the `<footer>` in each page |

Each slide in `index.html` names its website's first page in three places (two buttons and the `<iframe>`). If a first page is renamed, change all three.

### Publish it

Upload the whole folder, keeping the same structure, to the web server (for this class: i6). The portfolio is then available at the folder's address. File and folder names are case-sensitive on the server, so links must match them exactly.

## Responsive design

| Screen | Width | Layout |
|---|---|---|
| Phone | below 480px | stacked navigation, one-column header, tall website window (3:4), resume entries in one column, footer links 2 x 2 |
| Large phone | 480px and up | navigation in one row, square website window (1:1), Europass personal details in two columns |
| Tablet | 768px and up | two-column header, 4:3 website window, resume dates beside the text, footer links in one row |
| Desktop | 1024px and up | wider spacing, 16:9 website window, fixed background, resume contact details on one line |

## Development process

This project was built with the help of an AI assistant. Every prompt and its result is recorded in [PROMPT_LOG.md](PROMPT_LOG.md).

## Author

Mark Dekman, New York University
