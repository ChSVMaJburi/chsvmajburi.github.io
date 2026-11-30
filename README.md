# Shahrom Aminov — personal website

Static multilingual GitHub Pages website. English is the default at /, Russian at /ru/, Tajik at /tg/. Each language has separate HTML pages with canonical and reciprocal hreflang links. All PDF URLs stay language-neutral under assets/documents/<id>/v1.pdf.

## Local development
Run `python3 -m http.server 8000` and open http://localhost:8000. No build dependencies.

## Deployment
Settings → Pages → Deploy from a branch → main → /(root). The .nojekyll file disables Jekyll.

## Archive
data/achievements.json contains the Russian record fields, English and Tajik translations in i18n, and a shared file URL. The HTML pages are static; when adding a record update the JSON, all three archive indexes and detail pages, and sitemap.xml. Do not change existing slugs or PDF version URLs. Only publish approved, irreversibly redacted copies. Never commit original private documents.

This is a personal website, not an independent media outlet. See COPYRIGHT.md for reuse and citation policy. No blanket open licence is granted.
