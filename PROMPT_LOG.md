# Prompt Log

Every prompt given to the AI assistant while building this project, with a brief explanation of what was achieved.

**AI tool used:** Claude (Anthropic), in the Claude app

---

## Prompt 1

**Date:** December 13, 2026

**Prompt text:**

> Hi! I would like you to produce an html code for a website with a background of transparency around 0.5, but also that I could input an image behind it (just like the photo attached). I would like a header with some greeting text (preferably in grid) and also footer with links to my LinkedIn, Instagram, TikTok, and Facebook. For the body, I would like to get a bootstrap carousel, that could display 3 of my websites. Each of them has links in header; if it's possible, I would like to be able to click on those and transport to the other page of my website (each of them has 3 pages, so 9 pages in total); I would like to input the html codes myself, but it is imperial for my websites to be in a carousel.

*(Attached: a screenshot of my earlier personal site, to show the look I wanted: a picture in the background with a half-transparent panel on top.)*

**What we achieved:**

- Created the first version of `index.html` as a single file.
- Full-page background image with a panel on top at 0.5 transparency.
- Header with greeting text laid out with CSS Grid.
- Bootstrap 5 carousel with three slides. Each slide shows one of my websites inside an `<iframe>`, so the links in each website's own header keep working and move between its three pages without leaving the carousel.
- The carousel arrows and dots were moved below the websites so they do not cover any links, and auto-sliding was switched off.
- Footer with links to LinkedIn, Instagram, TikTok and Facebook, using Bootstrap Icons.

---

## Prompt 2

**Date:** December 13, 2026

**Prompt text:**

> Could you please also follow those instructions to upgrade my website? Also specifically make it responsive to screen sizes, perhaps using grid, and the carousel to get larger/smaller as well. My teacher's guidelines for responsive design are this: Key ideas
>
> * Fluid layouts — Use relative units (%, em, rem) and flexible containers (e.g. max-width) so columns and spacing scale with the viewport.
> * Flexible images — Prevent images from overflowing with `max-width: 100%`(and optionally height: auto) so they scale down on small screens.
> * Media queries — Use `@media` in CSS to apply different styles at different widths (breakpoints), e.g. change from a single column to multiple columns, or adjust font sizes and spacing.
> * Viewport meta tag — Include `<meta name="viewport" content="width=device-width, initial-scale=1">` in the `<head>` so mobile browsers don't scale the page down and your breakpoints behave correctly.
>
> Common breakpoints (screen widths)
> These are typical widths used in media queries. Exact values vary by project; the goal is to match how your layout should change, not to target every device exactly.
>
> * Mobile (small) — up to about 480px
> * Tablet — about 768px
> * Desktop — about 1024px and up
>
> You can use `min-width` (mobile-first: add complexity as the screen gets wider) or `max-width` (desktop-first: simplify as the screen gets narrower).

*(Attached: two screenshots of the assignment instructions, covering the PROMPT_LOG / FEATURES / README rules and the grading criteria.)*

**What we achieved:**

- Reorganized the project: the CSS moved out of `index.html` into its own file, `css/style.css`, with numbered sections and comments.
- Rewrote the CSS mobile-first, with `min-width` media queries at 480px, 768px and 1024px.
- Fluid layout: sizes use `rem`, `%`, `fr`, `vw` and `clamp()`, and the page panel has a `max-width`.
- CSS Grid is now used for the page, the header (one column on phones, two columns from 768px) and the footer links (2 x 2 on phones, one row of four from 768px).
- The carousel now scales with the screen: each website window is 100% wide and its height follows its width through `aspect-ratio` (3:4 on phones, 1:1 on large phones, 4:3 on tablets, 16:9 on desktops).
- Added the flexible media rule (`max-width: 100%`) and kept the viewport meta tag.
- Added color and font variables so the palette and typography stay consistent.
- Created `PROMPT_LOG.md`, `FEATURES.md` and `README.md`.
- Checked the layout at 375px, 768px and 1280px wide: no sideways scrolling, links inside a slide change pages, and the arrows and dots switch slides.

---

## Prompt 3

**Date:** December 13, 2026

**Prompt text:**

> The website reflects like this; could it be because the starting page is called hw7.html and not index.html? What updates do I need to make

*(Attached: three photos of my screen showing an empty white carousel slide and the project's file list in VS Code.)*

**What we achieved:**

- Confirmed the cause: each slide was loading `site1/index.html`, but my first website's home page is called `hw7.html`, so the frame was empty.
- Fixed it by changing the three references in each slide (the two buttons and the `<iframe>`) to the real file names: `site1/hw7.html`, `site2/hw5.html` and `site3/hw6.html`.
- Learned not to rename the websites' own files, because their internal links depend on those names, and that file names are case-sensitive on the web server.

---

## Prompt 4

**Date:** December 13, 2026

**Prompt text:**

> It works exactly like I wanted! But every time I click on home, after I am in other section, it doesn't go back. What to dov

*(Attached: two photos of my screen showing website 1 working inside the carousel and the updated code.)*

**What we achieved:**

- Found that the problem was inside website 1's own pages, not in the carousel: the "Home" link in `about.html` and `contact.html` has to point to `hw7.html`.
- Also spotted that the three references for website 2 did not all name the same file, and corrected them.

---

## Prompt 5

**Date:** December 13, 2026

**Prompt text:**

> It is very nice! Could you please make a second and third page of the website as my resume? Please, if possible, also attach the links of websites of the organizations from my resume to the resume itself? Attached are the code I would like updated, AS WELL as my resume; both in europass and American format; please make two separate pages for American and Europass format, and name them respectively. Keep the website's fonts and styling, but pay attention to the differences in both resumes and their formats. I would like three links in header in total: my websites, American resume, and Europass. Thank you so much!

*(Attached: my current `index.html`, my American resume as a PDF and my Europass CV as a PDF.)*

**What we achieved:**

- Added a navigation bar with three links (My Websites, American Resume, Europass) to the header of every page. The current page is highlighted. The links are stacked on phones and side by side from 480px.
- Created `american-resume.html`: my resume in the U.S. format, in one column, with the name and contact line centered, education first, the organization and place on one line and the role and date on the next, and dates written as month and year.
- Created `europass.html`: my CV in the Europass format, with a personal information block, dates as day/month/year in a left column, a "Website" line under each entry, a language table using the A1 to C2 levels, and skills shown as tags.
- Each page follows its own source document, so the two differ where my documents differ (section order, wording of the Pace University entry, and how languages and skills are presented).
- Linked the organizations to their websites: New York University, Pace University, Lyceum Alpinum Zuoz, the Zuoz Club, Snow Polo World Cup St. Moritz, CfC St. Moritz, UNICEF USA (for UNICEF at Pace) and Uptown Square (the group that runs Malindi Beach Bar & Restaurant).
- Left my ID number, date of birth and street address off the Europass page, because the site is published publicly.
- Both pages reuse the site's fonts, colors and half-transparent panel, and are responsive at the same three breakpoints.
- Filled in my real LinkedIn address in the footer of all three pages.
- Checked all three pages at 375px, 768px and 1280px wide: no sideways scrolling, and the navigation links move between the pages.

---

## Prompt 6

**Date:** December 14, 2026

**Prompt text:**

> How do I change the background image?

**What we achieved:**

- Located where the background is set: the `background-image` line in section 2 (BASE) of `css/style.css`.
- Learned that this one line controls the background of all three pages, because they share the stylesheet.

---

## Prompt 7

**Date:** December 14, 2026

**Prompt text:**

> How do I select the picture that is in the files alongside FEATURES and README

*(Attached: a photo of my screen showing `css/style.css` and the file list.)*

**What we achieved:**

- Fixed the background line, which was missing the word `url` and the path back out of the `css` folder.
- The background is now `url("../blacklodge.webp")`: `../` steps up from `css` to the main folder, where the picture is.

---

## Prompt 8

**Date:** December 14, 2026

**Prompt text:**

> If it’s very vertical, how to defender it to the bottom?

**What we achieved:**

- Used `background-position` to choose which part of a tall picture stays visible when `background-size: cover` crops it.
- Anchored the picture to the bottom, so the floor of the image shows and only the top is cropped.

---

## Prompt 9

**Date:** December 14, 2026

**Prompt text:**

> How do I make the text on the left centered? So that first page full size would constantly be to the right. Considering browser width of course

*(Attached: two photos of my screen showing the bar above a website wrapping badly, and the code for it.)*

**What we achieved:**

- I had added a second line of text ("Main features used: ...") to the bar above each website, which gave the bar three items and made them wrap unpredictably.
- Planned the fix: group the title and the features line in one `<div class="site-text">`, so the bar has two items again (text on the left, buttons on the right).
- In CSS, `flex: 1` on `.site-text` makes the text take the free space, and `margin-left: auto` on `.site-links` keeps the buttons at the right edge at every browser width.

---

## Prompt 10

**Date:** December 14, 2026

**Prompt text:**

> Like this?

*(Attached: a photo of my screen showing the new `.site-text` rules in `css/style.css`.)*

**What we achieved:**

- Confirmed that the CSS I had written was correct, including adding `margin-left: auto` to the existing `.site-links` rule instead of creating a duplicate rule.

---

## Prompt 11

**Date:** December 14, 2026

**Prompt text:**

> *(No text. Two photos of my screen showing `index.html` with the new `site-text` wrapper in websites 1 and 2.)*

**What we achieved:**

- Confirmed that the HTML structure was correct, and applied the same wrapper to website 3.
- Noted that the features line should be a paragraph instead of a second heading.

---

## Prompt 12

**Date:** December 14, 2026

**Prompt text:**

> Are those names accurate?

*(Attached: three photos of my screen showing the finished bar above each of the three websites.)*

**What we achieved:**

- Reviewed the wording of the "Main features used" lines against the standard names for those techniques.
- Renamed the features of website 1 to "HTML Page Layout; External CSS Stylesheet; jQuery Library, events and effects".

---

## Prompt 13

**Date:** December 14, 2026

**Prompt text:**

> * "Create a PROMPT_LOG.md file and after every prompt I give you, update that file with the prompt text and a brief explanation of what we achieved."
> * "Create a FEATURES.md file. Every time we finish a component, update that file with a checkmark and a brief description of how it works."
> * When you are done : "Based on all our work, generate a professional README.md. Include a 'Getting Started' section that includes a full feature list, and a summary of the project and keep updating it as we build out the game application." - I am done with everything from the checklist, links inserted! Please check the new index code and update the files that are listed in mz assignment, so that I could upload!

*(Attached: my current `index.html` and the nine pages of my three websites.)*

**What we achieved:**

- Checked the final `index.html`: all tags are balanced, each slide points to the right first page, and the footer links are filled in.
- Changed the three "Main features used" lines from a second `<h2>` to a `<p>`, so each bar has one heading, and tidied the indentation.
- Brought `PROMPT_LOG.md`, `FEATURES.md` and `README.md` up to date with the finished project: the new background, the two-line bar above each website, the real names and contents of the three websites, and the completed footer links.

---

## Prompt 14

**Date:** December 14, 2026

**Prompt text:**

> Does assignment ask to submit your own profiles if it#s for fun?

**What we achieved:**

- Checked the assignment instructions I had shared: they say nothing about whose social media profiles the footer must link to.
- Decided the footer links are my own choice, keeping in mind the "real content" line of the grading criteria.

---

## Prompt 15

**Date:** December 14, 2026

**Prompt text:**

> Is it okay to submit on GitHub with Lumon Facebook link?

**What we achieved:**

- Confirmed that a link to a public Facebook page can be included in a public GitHub repository.
- Noted that the repository is visible to anyone, so the themed link is a presentation choice and not a technical problem.

---

## Prompt 16

**Date:** December 14, 2026

**Prompt text:**

> I have my background in css images folder; still okay to use?

**What we achieved:**

- Moved the background picture into `css/images/`, so it sits in a folder next to the stylesheet.
- Learned that the path in `style.css` has to change when the picture moves, because the path is read starting from the stylesheet's own folder.

---

## Prompt 17

**Date:** December 14, 2026

**Prompt text:**

> It#s in css no? Mz current line is:  background-image: url("../css/images/blacklodge.webp");  it works!

**What we achieved:**

- Confirmed that my line works: `../` steps out of the `css` folder and `css/images/` steps back in, so it reaches the right file.
- Learned that `url("images/blacklodge.webp")` reaches the same file with a shorter path, because the `images` folder is beside `style.css`.

---

## Prompt 18

**Date:** December 14, 2026

**Prompt text:**

> Fixed! Can you please make a final version of those edits to replace readme etc?

**What we achieved:**

- Shortened the background path in `css/style.css` to `url("images/blacklodge.webp")`.
- Produced the final `README.md`, `FEATURES.md` and `PROMPT_LOG.md`: the folder structure and the background feature now show the picture in `css/images/`, and the log includes every prompt up to this one.

---

<!-- Add each new prompt below, using the same format:

## Prompt 19

**Date:**

**Prompt text:**

> ...

**What we achieved:**

- ...
-->
