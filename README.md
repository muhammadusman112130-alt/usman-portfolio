# Muhammad Usman — Portfolio

A premium, fully static personal portfolio website for a Web Designer & Web Developer.
Dark navy + cyan design with an animated developer hero scene (live code editor window,
terminal typing, floating tech chips and an interactive constellation background).

## Structure

```text
portfolio/
├── index.html          # Complete single-page website
├── css/
│   └── styles.css      # Design system & responsive styles
├── js/
│   └── main.js         # Navbar, hero canvas & terminal, scroll reveal, filters, mailto
└── assets/
    ├── images/
    ├── videos/
    └── resume/
        └── Usman_Resume.pdf
```

## Run locally

No build step or server required — just open `index.html` in a browser.

Or serve it locally:

```bash
python -m http.server 8000
```

Then open http://localhost:8000

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose `main` branch and `/ (root)` folder, then Save.
5. Your site will be live at `https://<username>.github.io/<repo-name>/`

All asset paths are relative, so the site works from any repository path.

## Notes

- The contact form opens the visitor's email client via `mailto:` (no backend).
- Projects are static HTML cards — edit `index.html` to update them.
- Resume links point to `assets/resume/Usman_Resume.pdf`.
