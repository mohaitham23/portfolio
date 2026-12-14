# Mohamed Haitham — Portfolio

A static single-page portfolio built with plain HTML, CSS, and vanilla JavaScript (no frameworks, libraries, or build tools).

## Files

- `index.html` — Semantic split-rail page structure and default English content across all sections (`Home`, `About`, `Education`, `Experience`, `Skills`, `Projects`, `Testimonials`, `Services`, `Feedback`, `Get in touch`).
- `styles.css` — Dark (`#0B132B`, `#1C2541`, `#3A506B`) and light (`#BFC6C4`, `#BFC9D1`, `#EAEFEF`) theme tokens, persistent desktop side-rail and responsive mobile navigation, RTL support, reduced-motion fallbacks, and subtle pointer/ambient styling.
- `script.js` — Editable configuration (`CONFIG`), full English/Arabic translations (`TRANSLATIONS`), RTL toggling, `localStorage` persistence for theme and language, active section scroll indicator, `IntersectionObserver` reveals, and bilingual feedback validation.
- `assets/` — Place your CV PDF here.

## Opening the site locally

1. **Direct open:** Double-click `index.html` to open it in your browser.
2. **Local static server (optional):** Run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Adding your CV PDF

The **View CV** and **Download CV** buttons point to:

```text
assets/Mohamed-Haitham-CV.pdf
```

No placeholder PDF was created. Add your real CV file at `assets/Mohamed-Haitham-CV.pdf`, or change `CONFIG.cvPath` at the top of `script.js` (and the matching `href` values in `index.html`).

## Connecting an email service for the Feedback form

Without a backend service, valid submissions open a prefilled `mailto:mohaitham23@gmail.com` draft in the visitor's email app and clearly inform them to send it from there.

To submit directly over HTTPS without opening an email app:

1. Create a public form endpoint with a static-friendly provider (such as **Formspree**, **Getform**, or a small endpoint you host).
2. Set `CONFIG.feedbackEndpoint` at the top of `script.js`:

   ```js
   feedbackEndpoint: "https://formspree.io/f/your-form-id"
   ```

3. Never store secret API keys or credentials inside `script.js`.

## Testimonials

The **Testimonials** section displays an empty state until real notes are received and approved. When publishing approved notes, display only the sender's name, rating out of 5, and message—never their email address.
