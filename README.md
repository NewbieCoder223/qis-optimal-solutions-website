# QIS Optimal Solutions website

Static website for QIS Optimal Solutions Ltd (Port Harcourt, Nigeria). No build step is needed.

## Viewing it on your computer

Unzip the whole folder first (right-click, Extract All), then open `index.html` from the extracted folder. Opening a single file from inside the zip will show unstyled text because the styles and photos are in the `assets` folder next to it.

## Structure

- `index.html`: home page
- `about/`, `services/`, `remote-monitoring/`, `projects/`, `contact/`, `privacy/`, `terms/`: one folder per page, each with its own `index.html`
- `404.html`: page shown for broken links
- `assets/`: styles, scripts, photos and the video
- `_headers`: security and caching rules used by Cloudflare Pages
- `robots.txt`: search engine rules

## Hosting on Cloudflare Pages

1. In Cloudflare, go to Workers & Pages, then Create, then Pages, then Connect to Git.
2. Choose this repository.
3. Framework preset: None. Build command: leave empty. Build output directory: `/` (or leave blank).
4. Every change pushed to the main branch is published automatically.

## Contact form

The form opens an email to info@qisoptimalsolutions.com. To send enquiries without opening an email app, set the form `action` in `contact/index.html` to a form service address.



Cloudflare Pages production deploys automatically from the `main` branch when files in this repository change.
