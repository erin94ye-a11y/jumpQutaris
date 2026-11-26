const content = require("./content.js");

const pageFiles = {
  home: "index.html",
  trading: "trading.html",
  technology: "technology.html",
  research: "research.html",
  people: "people.html",
  contact: "contact.html",
  privacy: "privacy-policy.html",
  terms: "terms-of-use.html",
  cookie: "cookie-policy.html",
  compliance: "legal-compliance.html",
  product: "product.html",
  faq: "faq.html",
  methodology: "research/methodology.html",
  editorial: "editorial-policy.html",
  channels: "official-channels.html",
  analysisGuide: "research/evaluating-ai-market-analysis.html",
  workflowGuide: "research/research-signals-execution.html"
};

const publicRoutes = Object.fromEntries(Object.entries(pageFiles).map(([key, file]) => [content.routes[key], `/${file}`]));
const redirects = Object.fromEntries(Object.entries(pageFiles).map(([key, file]) => [`/${file}`, content.routes[key]]));
Object.assign(redirects, {
  "/trading": "/company", "/company.html": "/company",
  "/people": "/leadership", "/leadership.html": "/leadership",
  "/careers": "/leadership", "/careers.html": "/leadership"
});

module.exports = { pageFiles, publicRoutes, redirects };
