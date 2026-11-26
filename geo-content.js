const GEO_CONTENT = {
  routes: {
    product: "/product",
    faq: "/faq",
    methodology: "/research/methodology",
    editorial: "/editorial-policy",
    channels: "/official-channels",
    analysisGuide: "/research/evaluating-ai-market-analysis",
    workflowGuide: "/research/research-signals-execution"
  },
  publications: {
    type: "role-grid",
    id: "publications",
    label: "Published Guides",
    title: "Start with the evidence.",
    body: "Published November 26, 2026 by Jump Qutaris. Educational explanations, not investment recommendations, product test reports, or independently validated findings.",
    items: [
      {
        icon: "file-search",
        title: "Evaluating AI Market Analysis",
        text: "A practical sequence for checking sources, dates, assumptions, and uncertainty in an AI-generated brief.",
        action: { label: "Read the Guide", href: "/research/evaluating-ai-market-analysis" }
      },
      {
        icon: "workflow",
        title: "Research, Signals, and Execution",
        text: "Three different functions. Understand why a research summary is not a trading signal or an executed order.",
        action: { label: "Read the Guide", href: "/research/research-signals-execution" }
      },
      {
        icon: "list-checks",
        title: "Research Reading Checklist",
        text: "Questions to ask about data, methods, evaluation records, limitations, and product status.",
        action: { label: "View the Checklist", href: "/research/methodology" }
      }
    ]
  },
  pages: {
    product: {
      title: "What Is Qutara? Product Scope and Development Status | Jump Qutaris",
      meta: "Qutara is the AI-assisted financial research software developed by Jump Qutaris. Understand its development direction, status limitations, and official contact.",
      layout: "article",
      label: "Qutara Overview",
      heading: "What is Qutara?",
      intro: "Qutara, developed by Jump Qutaris, is AI-assisted software for financial research and market analysis. Its development direction progresses from human-led analysis to AI-assisted information gathering, research agents, and risk-aware automation.",
      image: "technologyPlatform",
      imageAlt: "Concept illustration of Qutara's data, analysis, and risk research architecture",
      groups: [
        {
          title: "Company and product are different names",
          body: ["Jump Qutaris is the company brand; Jump Qutaris Ltd is the company-supplied legal entity name. Qutara is the software product it develops. Product descriptions are company statements, not independent certification."],
          links: [{ label: "About Jump Qutaris", href: "/company" }, { label: "Company records and verification", href: "/legal-compliance" }]
        },
        {
          id: "status",
          title: "Development and availability status",
          body: [
            "Qutara is described by the company as a software development and testing project. This overview does not publish a version-specific feature inventory, general-access release, country eligibility list, or verified product performance report.",
            "Publicly available now: this corporate website, the product overview, and the educational guides linked below. Product testing or beta access: contact the team for the current version, actual available functions, access conditions, and regional restrictions. Do not assume that a capability is open to the public because it appears in an architecture illustration.",
            "Research direction: AI-assisted data collection and analysis. Longer-term topics: research agents, signal evaluation, risk controls, and autonomous trading workflows. These are development areas, not release dates, promises of availability, or evidence of returns."
          ],
          links: [{ label: "Ask about current product access", href: "mailto:Qutara@jumpqutaris.com" }]
        },
        {
          title: "What this website provides",
          body: ["This website provides company information, software research and development descriptions, and educational material. It does not accept public funds or custody customer assets. It does not provide a virtual trading account or simulated trading service.", "Educational examples and architecture visuals are not transaction records, an investment offer, or personalized financial advice. A future capability needs its own scope, documentation, evaluation, and applicable legal review."],
          links: [{ label: "Terms of Use", href: "/terms-of-use" }]
        },
        {
          title: "Read more",
          body: ["Use the guides to separate the research process from signals and execution, and to identify questions that require evidence rather than a marketing statement."],
          links: [{ label: "Research, signals, and execution", href: "/research/research-signals-execution" }, { label: "Frequently asked questions", href: "/faq" }]
        }
      ]
    },
    faq: {
      title: "Jump Qutaris and Qutara FAQ | Company, Product, and Official Information",
      meta: "Answers about Jump Qutaris, its Qutara software, development status, research guides, official contacts, and company verification.",
      layout: "article",
      label: "Frequently Asked Questions",
      heading: "Jump Qutaris and Qutara FAQ",
      intro: "Direct answers about the company, the software it develops, and the information available on this website.",
      groups: [
        { title: "What is Jump Qutaris?", body: ["Jump Qutaris develops Qutara, AI-assisted software for financial research and market analysis. This corporate website introduces the company and product direction and publishes educational reading guides."], links: [{ label: "Company overview", href: "/company" }] },
        { title: "What is the relationship between Jump Qutaris and Qutara?", body: ["Jump Qutaris is the company brand. Qutara is the product it develops. They should not be treated as interchangeable product names."], links: [{ label: "Qutara overview", href: "/product" }] },
        { title: "Which Qutara features are available today?", body: ["The public website does not list a verified, version-specific feature inventory or general-access product release. The product overview separates public website resources from development topics. Contact the team to confirm current testing access, actual features, and country eligibility."], links: [{ label: "Product status and scope", href: "/product#status" }] },
        { title: "Does this website accept funds or custody assets?", body: ["No. This website does not accept public funds or custody customer assets. It provides company, software development, and educational information. Verify any communication that appears inconsistent with this scope using the contact listed on the official website."], links: [{ label: "Official channels", href: "/official-channels" }] },
        { title: "Where can I read research and check its sources?", body: ["The Research page links to educational guides with named organizational authorship, publication dates, original reference links, and stated limitations. These guides are not investment recommendations or audited product results."], links: [{ label: "Published guides", href: "/research#publications" }, { label: "Research reading checklist", href: "/research/methodology" }] },
        { title: "How can I verify company or regulatory information?", body: ["Use the official databases linked in Legal & Compliance and match the legal entity and record identifier. Company-provided records are not independent verification. Corporate records, SEC filings, and FinCEN MSB registration have different meanings; none should be treated as government endorsement of Qutara or a guarantee of returns."], links: [{ label: "Legal & Compliance", href: "/legal-compliance" }] },
        { title: "How can I contact the company or report an error?", body: ["General questions and corrections: Qutara@jumpqutaris.com. Include the exact page address, the statement in question, and a source or explanation for the proposed correction."], links: [{ label: "Editorial and corrections policy", href: "/editorial-policy" }] }
      ]
    },
    methodology: {
      title: "Research Methodology: A Reading and Evaluation Checklist | Jump Qutaris",
      meta: "A practical checklist for reading financial AI research: sources, timestamps, assumptions, evaluation records, uncertainty, and corrections.",
      layout: "article",
      label: "Research Methodology",
      heading: "A checklist for reading the evidence",
      intro: "This is an educational evaluation framework for readers, not an audited description of Qutara's internal development process or a report of product test results.",
      groups: [
        { title: "1. Define the question and scope", body: ["Record the question, instruments or topics covered, observation period, and intended use. A summary of published information, a model forecast, a trading signal, and an execution workflow answer different questions. State which one is being evaluated."] },
        { title: "2. Preserve the source and timestamp", body: ["Record the original publisher, document URL, release date, data reference period, and retrieval time with its time zone. Check revisions and publication delays before treating a figure as current. Separate the source's observations from the author's interpretation."] },
        { title: "3. State assumptions and uncertainty", body: ["Describe missing data, transformations, model limitations, and alternative explanations. For an AI-assisted note, check each material factual statement against its cited source. An articulate explanation can still contain an unsupported inference."] },
        { title: "4. Ask what was actually evaluated", body: ["For a quantitative evaluation, ask for the sample, method, comparison baseline, costs, and failure cases. Distinguish historical backtests, hypothetical examples, and observed live results. Do not infer product performance from a diagram, a selected chart, or an educational example."] },
        { title: "5. Keep a review and corrections record", body: ["A useful record identifies the author, any reviewer actually involved, publication date, material revisions, and remaining unresolved questions. A named organization is not a substitute for independent assessment. Our guides disclose organizational authorship and AI assistance rather than inventing an individual expert review."], links: [{ label: "Editorial standards and corrections", href: "/editorial-policy" }] },
        { title: "Apply the checklist", body: ["The two guides below apply these distinctions to source checking and workflow definitions. They contain no Qutara performance measurements or return claims."], links: [{ label: "Evaluating AI-generated market analysis", href: "/research/evaluating-ai-market-analysis" }, { label: "Research, signals, and execution", href: "/research/research-signals-execution" }] }
      ]
    },
    editorial: {
      title: "Editorial Standards, Sources, and Corrections | Jump Qutaris",
      meta: "How Jump Qutaris labels its educational guides, organizational authorship, AI-assisted preparation, sources, limitations, and correction requests.",
      layout: "article",
      label: "Editorial Policy",
      heading: "Sources, scope, and corrections",
      intro: "This policy describes the educational guides published on this website. Company and product statements come from Jump Qutaris; they are not independent third-party assessments.",
      groups: [
        { title: "Authorship and AI assistance", body: ["The launch guides are attributed to Jump Qutaris as the publishing organization and were prepared with AI assistance. They do not claim independent expert review, peer review, or a named human reviewer. Organizational authorship does not imply endorsement by a cited institution."] },
        { title: "Sources and interpretations", body: ["Guides link to original institutional references for the concepts discussed. Our reading checklists and worked examples are our educational synthesis, not quotations or official regulatory advice. Sources may change; consult the linked publisher for its current text."] },
        { title: "Examples, dates, and limitations", body: ["Hypothetical examples are explicitly identified. Publication dates describe publication on this website, not the age of an external source. No educational guide should be read as audited product evidence, a live market feed, a trading recommendation, or a guarantee of a financial result."] },
        { title: "Request a correction", body: ["Send the page URL, the precise statement, your proposed correction, and supporting original sources to Qutara@jumpqutaris.com. Do not include passwords, private keys, account credentials, or unnecessary personal information. A correction request does not require a payment."], links: [{ label: "Email a correction request", href: "mailto:Qutara@jumpqutaris.com?subject=Website%20correction%20request" }] },
        { title: "Change record", body: ["November 26, 2026: initial publication of the product overview, FAQ, reading checklist, editorial policy, official channels page, and two educational guides. Future substantive corrections should be described on the affected page. This record does not assert that external search indexes have already updated."] }
      ]
    },
    channels: {
      title: "Official Jump Qutaris Website and Contacts",
      meta: "Verify the Jump Qutaris website and published contact addresses. Confirm unfamiliar domains and messages using official company contacts.",
      layout: "article",
      label: "Official Channels",
      heading: "Verify the source",
      intro: "This directory lists the website and contact addresses published by Jump Qutaris. A similar name or logo alone does not establish that another website or account belongs to the company.",
      groups: [
        { title: "Company website", body: ["Official company website: https://jumpqutaris.com.co/. Other domains or social accounts are not confirmed by this directory. If you receive an unfamiliar link, contact the team through the details below before relying on it."], links: [{ label: "Jump Qutaris homepage", href: "https://jumpqutaris.com.co/" }] },
        { title: "Published company contacts", body: ["General and verification: Qutara@jumpqutaris.com", "Product: product@jumpqutaris.com", "Partnerships: partners@jumpqutaris.com"], links: [{ label: "General inquiries", href: "mailto:Qutara@jumpqutaris.com" }, { label: "Product inquiries", href: "mailto:product@jumpqutaris.com" }, { label: "Partnership inquiries", href: "mailto:partners@jumpqutaris.com" }] },
        { title: "Check a message against the website scope", body: ["This public website does not accept public funds or custody customer assets. Confirm any message asking you to transfer funds or share account credentials directly with the company using the published contact. Do not send passwords, private keys, or verification codes in a verification request."], links: [{ label: "Business scope and company records", href: "/legal-compliance" }] }
      ]
    },
    analysisGuide: {
      title: "How to Evaluate AI-Generated Market Analysis | Jump Qutaris",
      meta: "Check an AI-generated market brief by tracing its sources, dates, assumptions, and uncertainty. An educational guide with original references and a hypothetical example.",
      layout: "article",
      kind: "education",
      label: "Market Education",
      heading: "How to evaluate AI-generated market analysis",
      intro: "Start with the evidence, not the confidence of the wording. Check the underlying source, its timing, and the reasoning that connects an observation to a conclusion. This guide is a reading checklist, not a test of Qutara or a recommendation to trade.",
      published: "2026-11-26",
      author: "Jump Qutaris",
      image: "researchLab",
      imageAlt: "Conceptual financial AI research workspace, not a live product interface",
      groups: [
        { title: "Separate observations from interpretation", body: ["Identify which statements report a source and which add an explanation or prediction. Open the original document and check whether it supports the specific claim, including units, scope, and reference period. Treat a missing or mismatched source as an unresolved question, not as confirmation."] },
        { title: "Check the time context", body: ["A release date is not the same as the period measured by the data. Record both, check revisions, and ask whether the note uses information that was available at the time it describes. A correctly quoted old figure can still be unsuitable for a current question."] },
        { title: "Ask what could change the conclusion", body: ["List missing information and at least one alternative interpretation. Ask whether the conclusion is a description, an inference, or a forecast. NIST's generative AI profile provides a voluntary risk-management reference for considering trustworthiness through development, use, and evaluation; citing it does not certify a particular product."], links: [{ label: "NIST: Generative Artificial Intelligence Profile", href: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" }] },
        { title: "Hypothetical reading exercise", body: ["Suppose a generated brief says that an economic release improved and therefore an asset must rise. No actual release, asset, price, or result is asserted in this example. First check the original release and comparison period. Then ask whether the statement confuses a change in the data with a certain market reaction. The word 'must' needs more support than the observation alone.", "A useful review would preserve the source, timestamp, interpretation, alternative explanation, and unanswered questions. It would not turn this hypothetical exercise into a reported investment outcome."] },
        { title: "Use a repeatable review record", body: ["Write down what you checked and what remains uncertain. Use the same questions across notes so that fluent presentation does not replace evidence. These steps are Jump Qutaris's educational synthesis, not an institutional checklist or evidence that a specific model has passed validation."], links: [{ label: "Research reading checklist", href: "/research/methodology" }, { label: "Editorial policy and corrections", href: "/editorial-policy" }] }
      ]
    },
    workflowGuide: {
      title: "AI Research, Trading Signals, and Automated Execution Explained | Jump Qutaris",
      meta: "Understand the difference between financial research, trading signals, and automated execution, including the limits of roadmap and architecture descriptions.",
      layout: "article",
      kind: "education",
      label: "Market Education",
      heading: "Research, signals, and execution are different functions",
      intro: "Research organizes and interprets information. A trading signal expresses a rule or condition for a decision. Execution submits and manages orders. Evidence about one function does not establish that another is available, reliable, or suitable for a particular person.",
      published: "2026-11-26",
      author: "Jump Qutaris",
      groups: [
        { title: "Research asks a question", body: ["A research note might summarize documents, compare observations, or discuss an explanation. Its quality depends on sources, assumptions, and reasoning. A well-sourced summary is not automatically an instruction to buy or sell."] },
        { title: "A signal needs an explicit definition", body: ["A signal should describe its inputs, condition, timing, and intended interpretation. To evaluate a signal, ask for a documented sample and method, including costs and limitations where relevant. A selected successful example does not establish repeatable performance."] },
        { title: "Execution introduces a separate operational question", body: ["An execution system must translate a decision into orders and handle operational constraints and failures. FINRA's algorithmic trading guidance discusses development, testing, supervision, and controls for its member firms. That guidance is a reference for understanding the topic, not a claim that Jump Qutaris is a FINRA member or that Qutara meets a particular regulatory standard."], links: [{ label: "FINRA: Algorithmic Trading", href: "https://www.finra.org/rules-guidance/key-topics/algorithmic-trading" }] },
        { title: "Hypothetical workflow example", body: ["Imagine a research note describing a change in market activity. A separate rule might classify the observation as a signal. An order would still require a distinct execution decision and process. This is a conceptual example, not a description of a live Qutara feature or a reported transaction."] },
        { title: "Read product status separately from the roadmap", body: ["A diagram can explain a development goal without demonstrating a working integration. Ask for the specific release, available functions, access conditions, evaluation records, and limitations before making a judgment. Qutara's overview separates public website resources from longer-term development topics."], links: [{ label: "Qutara scope and status", href: "/product#status" }, { label: "Research reading checklist", href: "/research/methodology" }] }
      ]
    }
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = GEO_CONTENT;
} else {
  window.GEO_CONTENT = GEO_CONTENT;
}
