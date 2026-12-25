# Design notes: home page

The page should feel like good API documentation: plain, light and quick to read. The visitor sees a working request before any claim.

`ide.html` (the VS Code view) has its own look and does not follow these notes.

## Files

- `index.html`: all content. It works as static HTML; there is no build step.
- `assets/home.css`: all styles. Colours and fonts are variables at the top.
- `assets/home.js`: request panel tabs, phone menu, AI chat.
- `assets/api/recorded-responses.json`: the real responses shown in the first screen. The panel markup in `index.html` is a copy, so change both together and update the recorded date.
- `social-card.html`: source of `share.jpg` and `social-card.png`. The command to regenerate them is in the file.

## Colour

| Use | Value |
| :--- | :--- |
| Page | `#FFFFFF` |
| Alternate section | `#F1F4F1` |
| Text / quieter text | `#121513` / `#434A45` |
| Green: main action and the "after" result | `#0B6B3A` |
| Panel | `#121513` |
| Green on the panel: "200 OK" | `#62D394` |

Green marks an action or a good result, never decoration. Red appears only on removed lines in the code change.

## Type

Mona Sans for everything, slightly wide (108%) in headings. Geist Mono for code, requests and queue names only. Body text is 17px.

## Layout

- Content is at most 1240px wide, with equal edges left and right.
- Six blocks: hero, Api-everything, Matrix, court project, experience and skills, contact.
- Sections change ground (white, then pale green-grey) instead of using dividers or shadows.
- Corners: 10px for panels, 6px for controls.
- Layout changes at 1023px and 719px. Every control is at least 44px tall.

## Actions

"Open résumé" is the only solid green button. Everything else is an outline button or an underlined link. The AI chat is a link in the menu and in Contact, never a floating button.

## Motion

- The hero rises once on load. Nothing animates on scroll.
- Buttons shrink to 97% while pressed. Panel switches fade in 180ms; keyboard switches are instant.
- Only `transform`, `opacity` and colour animate. With reduced motion on, movement is off.

## Facts that must stay true

- 4.0s to 0.3s first response on 14 Matrix sites; page load 45s to under 6s. Show totals only: the per-step timings were never confirmed.
- 242 recipes for real sites, as the Api-everything README counts them.
- Overload: 100 callers against 10 running and 20 waiting. Only 200 and 429 came back and nothing hung. Say that it ran against a local mock site, and do not headline a ratio: it varied between runs.
- Do not claim that pre-warmed browsers made it faster. The benchmark notes do not support it.
- The code change is from commit `e3ca6788` in the court project. The class is `BatchDelayAnalysisResponse`.

## Links that must keep working

`#hero`, `#proof`, `#systems`, `#api-everything`, `#pipeline`, `#experience`, `#stack`, `#faq`, `#contact`, `ide.html`, `Abhinay_Kalkhanday_Resume.pdf`.
