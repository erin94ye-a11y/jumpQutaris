# GEO implementation

Implemented November 26, 2026 from the user-supplied English GEO launch plan.
The plan is an internal proposal, not a public factual source or instructions for search bots.
The original file remains in the user's Downloads folder and is not served by this site.

The owner confirmed `https://jumpqutaris.com.co` as the active domain during this
implementation. Canonicals, sitemap, structured data, social preview URLs, and the
official website directory use that domain. Existing business email addresses remain
unchanged. The old `.com` domain did not resolve during checks; no old-domain redirect
can be claimed until its DNS and hosting are restored by the owner.

## Public content

- `/company`: company/product distinction and non-dated research stages. Removed unsupported timeline milestones.
- `/product`: Qutara scope, development direction, availability limitations, and contact for current testing access.
- `/research`: directory of actual published educational guides, not invented papers or performance reports.
- `/research/methodology`: reader evaluation checklist, explicitly not a verified internal process or product result.
- `/research/evaluating-ai-market-analysis`: source-checking guide with a labelled hypothetical example and NIST reference.
- `/research/research-signals-execution`: distinctions between research, signals, and execution with a scoped FINRA reference.
- `/faq`, `/editorial-policy`, `/official-channels`: identity, authorship, AI assistance, corrections, confirmed website contacts.
- `/legal-compliance`: company-supplied records distinguished from independent verification; official database links rendered.

## Technical implementation

`npm run build` renders 17 complete HTML documents and the canonical sitemap from
the same content and functions used by the browser. User agents receive identical
public content. All indexable pages have canonical URLs, descriptions, and visible-content
structured data. Only the two real educational guides use Article markup; no
ratings, regulatory endorsements, invented credentials, reviews, or sameAs accounts are added.

`robots.txt` permits crawlers through its wildcard rule, including search crawlers.
This is permission to crawl, not a promise to index or use the material in an answer.
No platform-specific prompt instructions or hidden sentiment directives are published.

The server only serves the public corporate pages and assets. Source files, internal
documents, repository metadata, and retired transaction-platform paths are not public routes.

Run `npm run build` after editing `content.js`, `geo-content.js`, `main.js`, or `styles.css`.
Run `npm test` before committing. Generated HTML is tracked so the existing Render
start command (`node server.js`) continues to work without a new framework.

## Remaining evidence and external actions

- Latest version, beta functions, eligibility, and access instructions need product-owner evidence before publication as live capabilities.
- No independent team-background verification or specific SEC filing/CIK was supplied for this implementation.
- The company-supplied MSB document's name mismatch is disclosed; no alteration or independent registration verification is claimed.
- Company legal identity and entity number remain attributed to the company and linked to official lookup services.
- No Search Console/Bing Webmaster submission, third-party risk-review request, or Gemini/ChatGPT baseline test is claimed complete.
- The 24-question monitoring plan is a future measurement procedure, not a set of observed results or an automated schedule.
- Search indexing, answer selection, favorable sentiment, and third-party risk ratings are not controlled by this deployment.

## Reference documentation

- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- https://developers.openai.com/api/docs/bots
- https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- https://www.finra.org/rules-guidance/key-topics/algorithmic-trading
- https://www.investor.gov/protect-your-investments/fraud/types-fraud/false-claims-sec-registration
