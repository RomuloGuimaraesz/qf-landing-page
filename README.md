# Landing page

Mobile-first static landing for the platform: vanilla HTML, CSS, and JavaScript (no build step).

## Local preview

Serve the project root over HTTP (any static server works), for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## GitHub Pages

1. Push this repository to GitHub.
2. **Settings → Pages → Build and deployment**: source **Deploy from a branch**, branch **main**, folder **/** (root).
3. After deploy, the site is available at `https://<user-or-org>.github.io/<repo>/` (exact URL is shown on the Pages settings page).

## Performance

Keep requests few and assets small; defer non-critical JavaScript. Validate with Lighthouse after adding real content and images.
