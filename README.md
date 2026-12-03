# CVweb

Freelance portfolio of Oliver Hruban: skills, projects and contact, in Czech and English (switch in the top bar, `?lang=en` also works).

Static site: `index.html`, `style.css`, `script.js` (language switch), `images/`. No build step and no dependencies; open `index.html` in a browser.

Placeholders for Oliver to fill in are marked `<!-- TODO Brokie: ... -->` in `index.html`.

## CV PDF

`cv/cv.html` is the print source of the one-page A4 CV (Czech by default, `?lang=en` for English). The PDFs `cv/oliver-hruban-cv-cs.pdf` and `cv/oliver-hruban-cv-en.pdf` are generated from it and linked by the "CV (PDF)" buttons on the site (the link follows the CZ/EN switch). After changing the CV text, rebuild with headless Chrome or Edge and commit the PDFs:

```
node scripts/build-cv.mjs        # set CHROME=<path> if Chrome/Edge is not found
```

Keep both languages on exactly one page (the page clips overflow, so look at the PDFs after a rebuild).
