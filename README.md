# Artificial Consciousness Accountability Institute: website

Website of the Institute, for https://acai.institute.

It is a plain static site: HTML, one stylesheet and self-hosted fonts. There is no framework and nothing to install.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `principles.html` | Statement of Principles |
| `governance.html` | The table: seats, AI seats and voting |
| `404.html` | Page not found |

## Editing

The page content lives in `src/`. The shared header and footer live in `build.py`.
After changing either, rebuild the pages:

    python3 build.py

Styles are in `assets/site.css`.

## Publishing with GitHub Pages

1. In the repository settings, open **Pages** and set the source to the `main` branch, root folder.
2. To use the Institute's own address, set the custom domain to `acai.institute` there and
   point the domain's DNS at GitHub Pages as GitHub's instructions describe.

## Status

The site is a work in progress.

## Fonts

Literata and Public Sans, both under the SIL Open Font License 1.1.
