# Jump Qutaris Website

This corporate website for Jump Qutaris uses plain HTML, CSS, JavaScript, and a small Node server on Render. The active domain is `https://jumpqutaris.com.co`.

## Pages

- `/`: home page
- `/company`: company overview
- `/technology`: Qutara technology platform
- `/research`: financial AI research
- `/leadership`: leadership team
- `/contact`: contact form and email links
- `/privacy-policy`: privacy policy
- `/terms-of-use`: terms of use
- `/cookie-policy`: cookie policy
- `/legal-compliance`: company-supplied records and verification sources
- `/product`: Qutara overview and development status
- `/faq`: company and product questions
- `/research/methodology`: reading and evaluation checklist
- `/research/evaluating-ai-market-analysis`: educational guide
- `/research/research-signals-execution`: educational guide
- `/editorial-policy`: sources, AI assistance, and corrections
- `/official-channels`: website and company contact directory

The underlying `.html` files are generated and tracked. `server.js` serves clean URLs and redirects legacy `.html` addresses.

## Edit Content

Core content lives in `content.js`; product documentation and educational guides live in `geo-content.js`. After editing content, the renderer, or styles, run `npm run build` and `npm test`. Full HTML, metadata, and the sitemap are generated from the same public content used in the browser.

Update these common fields:

- Brand name and short description: `brand`
- Header navigation: `nav`
- Home page sections: `home`
- Subpage content: `pages.trading` (Company), `pages.technology`, `pages.people`, `pages.research`, `pages.contact`, and policy pages
- Footer columns and social links: `footer`

The header logo uses `assets/jump-qutaris-logo.png`, and the black footer uses `assets/jump-qutaris-logo-footer.png`. Logo sizing is controlled in `styles.css`.

## Preview Locally

From this folder, run:

```bash
npm start
```

Then open:

```text
http://localhost:4173
```

You can still use `python -m http.server 4173` for a quick static preview, but Railway uses the Node start command above.

## SEO

- `sitemap.xml` lists the clean public URLs for Google Search Console.
- `robots.txt` allows crawlers and points them to the sitemap.
- Each page includes a unique title, meta description, canonical URL, Open Graph tags, Twitter tags, and basic structured data.
- After deployment, submit `https://jumpqutaris.com.co/sitemap.xml` for the new domain in Google Search Console. This is a separate owner action, not an indexing guarantee.
- See `docs/geo-implementation.md` for the implemented GEO scope and remaining evidence checks.

## Deploy On Railway

Railway will detect `package.json` and run:

```bash
npm start
```

The included `server.js` listens on `0.0.0.0:$PORT`, which is the port Railway provides for public networking.

## Publish On GitHub Pages

1. Create a GitHub repository.
2. Upload these files to the repository root.
3. In GitHub, open Settings -> Pages.
4. Set the source to the default branch and root folder.
5. Save, then wait for GitHub to show the published URL.

## Assets

- `assets/jump-qutaris-logo.png`: transparent company logo used in the header.
- `assets/jump-qutaris-logo-footer.png`: transparent footer logo with light Qutaris text for the black footer.
- `assets/qutara-home-hero.webp`: homepage Qutara AI intelligence core visual.
- `assets/qutara-company-evolution.webp`: company page visual for the shift from human research to AI trading.
- `assets/qutara-technology-platform.webp`: technology page Qutara platform architecture visual.
- `assets/qutara-leadership-strategy.webp`: leadership page strategy room visual.
- `assets/qutara-research-lab.webp`: research page AI financial research visual.
- `assets/qutara-team-workspace.webp`: team and operations workspace visual.
- `assets/qutara-contact-network.webp`: contact page client connection network visual.
- `assets/favicon.png`, `assets/favicon-32.png`, `assets/apple-touch-icon.png`: browser tab and touch icons generated from the current logo.
