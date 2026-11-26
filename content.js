const SITE_CONTENT = {
  brand: {
    name: "Jump Qutaris",
    first: "Jump",
    second: "Qutaris",
    description: "Jump Qutaris develops Qutara, AI-assisted software for financial research and market analysis."
  },
  site: {
    url: "https://jumpqutaris.com.co",
    locale: "en_US"
  },
  routes: {
    home: "/",
    trading: "/company",
    technology: "/technology",
    research: "/research",
    people: "/leadership",
    careers: "/leadership",
    contact: "/contact",
    privacy: "/privacy-policy",
    terms: "/terms-of-use",
    cookie: "/cookie-policy",
    compliance: "/legal-compliance"
  },
  nav: [
    { key: "trading", label: "Company", href: "/company" },
    { key: "technology", label: "Technology", href: "/technology" },
    { key: "research", label: "Research", href: "/research" },
    { key: "people", label: "Leadership", href: "/leadership" },
    { key: "contact", label: "Contact", href: "/contact" }
  ],
  assets: {
    logo: "assets/jump-qutaris-logo.png",
    footerLogo: "assets/jump-qutaris-logo-footer.png",
    homeHero: "assets/qutara-home-hero.webp",
    companyEvolution: "assets/qutara-company-evolution.webp",
    technologyPlatform: "assets/qutara-technology-platform.webp",
    technologyLoop: "assets/qutara-technology-loop-v3.png",
    leadershipStrategy: "assets/qutara-leadership-strategy.webp",
    researchLab: "assets/qutara-research-lab.webp",
    teamWorkspace: "assets/qutara-team-workspace.webp",
    contactNetwork: "assets/qutara-contact-network.webp"
  },
  home: {
    title: "Jump Qutaris | Qutara and AI-Assisted Financial Research",
    meta: "Jump Qutaris develops Qutara for AI-assisted financial research. Read the product overview, research guides, official contacts, and company disclosures.",
    hero: {
      label: "Qutara by Jump Qutaris",
      headline: "Qutara. AI-Assisted Financial Research.",
      body: "Jump Qutaris develops Qutara, AI-assisted software for financial research and market analysis. Our work explores the path from human-led analysis to AI research agents and, over time, risk-aware automation.",
      image: "homeHero",
      imageStyle: "illustration",
      imageAlt: "Qutara AI financial intelligence core with signal and risk-control modules",
      actions: [
        { label: "Explore Qutara", href: "/product", style: "primary" },
        { label: "Company Overview", href: "/company", style: "secondary" }
      ],
      metrics: [
        { label: "Product", value: "Qutara" },
        { label: "Path", value: "Human + AI" },
        { label: "Focus", value: "Research" },
        { label: "Control", value: "Risk Aware" }
      ]
    },
    approach: {
      label: "Why Jump Qutaris",
      title: "The next step after human analysis.",
      body: "Our research direction connects information gathering, analysis, and workflow automation. These stages describe the product direction, not a list of generally available features. See the product overview for status and limitations.",
      items: [
        {
          icon: "history",
          title: "Manual Analysis",
          text: "Traditional teams spend time finding data, reading markets, and forming views by hand."
        },
        {
          icon: "brain",
          title: "AI-Assisted Research",
          text: "AI helps collect information, summarize context, detect patterns, and reduce research friction."
        },
        {
          icon: "network",
          title: "Agentic Workflows",
          text: "Research agents can monitor signals, update analysis, and connect market events across assets."
        },
        {
          icon: "bar-chart-3",
          title: "Autonomous Trading",
          text: "The long-term direction is AI-supported trading execution with clear risk controls."
        }
      ]
    },
    markets: {
      label: "Product Direction",
      title: "Collect. Analyze. Evaluate.",
      body: "Qutara's development direction starts with AI-assisted research. Signals, agents, risk controls, and autonomous trading are separate research topics; a roadmap is not evidence of a live capability or investment performance.",
      items: [
        { icon: "database", title: "Data Collection", text: "Gather market data, news, filings, macro signals, and cross-asset information." },
        { icon: "brain", title: "AI Analysis", text: "Use models to interpret data, detect structure, and generate research context." },
        { icon: "radar", title: "Trading Signals", text: "Transform research outputs into monitored signals and decision frameworks." },
        { icon: "shield-alert", title: "Risk-Controlled Execution", text: "Move toward autonomous trading workflows with risk checks and monitoring." }
      ]
    },
    people: {
      label: "Leadership",
      title: "Leadership built for AI finance.",
      body: "Our team brings together market structure, AI engineering, quantitative research, and global operations experience.",
      image: "teamWorkspace",
      imageAlt: "Bright AI finance operations workspace with market intelligence displays",
      action: { label: "Meet Leadership", href: "/leadership" }
    },
    join: {
      label: "Research Areas",
      title: "The Qutara roadmap.",
      items: [
        {
          icon: "message-square-code",
          title: "Financial LLMs",
          text: "Models that read financial documents, news, macro events, and market narratives."
        },
        {
          icon: "bot",
          title: "Research Agents",
          text: "Agents that collect data, refresh analysis, and support repeatable market workflows."
        },
        {
          icon: "radar",
          title: "Automated Trading Systems",
          text: "A path toward AI-generated signals, risk controls, and autonomous execution logic."
        }
      ]
    }
  },
  pages: {
    trading: {
      title: "Company | Jump Qutaris",
      meta: "About Jump Qutaris, the developer of Qutara: company identity, AI-assisted financial research, product direction, and official information.",
      hero: {
        label: "Company",
        headline: "Jump Qutaris. Research-Led Financial AI.",
        body: "Jump Qutaris develops Qutara, AI-assisted software for financial research and market analysis. Our work focuses on organizing market information, examining quantitative methods, and exploring the progression from human analysis to AI agents and risk-aware automation.",
        actions: [
          { label: "Why We Exist", href: "#mission", style: "primary" },
          { label: "Qutara Overview", href: "/product", style: "secondary" }
        ],
        image: "companyEvolution",
        imageStyle: "illustration",
        imageAlt: "Human market research transforming into AI-powered trading signals"
      },
      sections: [
        {
          type: "feature-grid",
          id: "mission",
          label: "Why We Exist",
          title: "Human analysis is no longer enough.",
          body: "Market teams face more data, faster events, and more complex risk. Qutara is designed to make AI part of the full trading workflow.",
          items: [
            { icon: "database", title: "Data Burden", text: "News, filings, prices, macro data, policy, and sentiment now move faster than manual review." },
            { icon: "brain", title: "AI Assistance", text: "Qutara helps collect data, read context, compare signals, and support human judgment." },
            { icon: "cpu", title: "Autonomous Direction", text: "The product roadmap moves from assistance to agents, signals, controls, and trading automation." }
          ]
        },
        {
          type: "market-grid",
          id: "timeline",
          label: "Research Direction",
          title: "From human analysis to AI workflows.",
          body: "These stages explain our research direction. They are not dated company milestones or a record of completed product releases.",
          items: [
            {
              title: "Human-Led Analysis",
              detail: "Start with clear questions, original market information, and human judgment.",
              points: ["Source selection", "Market context", "Explicit assumptions"]
            },
            {
              title: "AI-Assisted Research",
              detail: "Explore how AI can help organize documents and compare information while keeping sources available for review.",
              points: ["Document analysis", "Source checks", "Human review"]
            },
            {
              title: "Research Agents",
              detail: "Investigate repeatable information-gathering and analysis workflows. Evaluation must address errors and limitations.",
              points: ["Financial language models", "Research agents", "Market reasoning workflows"]
            },
            {
              title: "Long-Term Automation",
              detail: "Study the additional controls needed to connect research, signals, and automation. This direction does not establish general availability or financial results.",
              points: ["AI data collection", "Signal intelligence", "Autonomous trading workflows"]
            }
          ]
        },
        {
          type: "callout",
          label: "Mission and Vision",
          title: "From assistant to agent. From analysis to execution.",
          body: "Our long-term direction is to make AI useful across research and trading workflows. This corporate website publishes product information and educational guides; it does not accept public funds or custody customer assets."
        }
      ]
    },
    technology: {
      title: "Technology | Jump Qutaris",
      meta: "Explore Qutara's technology research: data collection, AI-assisted analysis, research agents, and risk-aware automation. Read scope and status in the product guide.",
      hero: {
        label: "Technology",
        headline: "Qutara: AI for the Trading Workflow.",
        body: "Qutara's technology direction connects AI-assisted data collection, market analysis, research agents, and risk-aware automation. The architecture below describes research and development goals, not a guarantee that every module is available.",
        actions: [
          { label: "Core Capabilities", href: "#capabilities", style: "primary" },
          { label: "Product Status", href: "/product#status", style: "secondary" }
        ],
        image: "technologyPlatform",
        imageStyle: "illustration",
        imageAlt: "Qutara platform architecture with data, AI analysis, signal, risk, and execution modules"
      },
      sections: [
        {
          type: "feature-grid",
          id: "capabilities",
          label: "AI Research Engine",
          title: "From data collection to execution.",
          body: "The system is designed to support the full evolution from human research to AI-assisted analysis and autonomous trading workflows.",
          items: [
            { icon: "database", title: "AI Data Collection", text: "Collect market prices, news, filings, macro data, sentiment, and alternative signals." },
            { icon: "brain", title: "AI Market Analysis", text: "Interpret information, compare patterns, and organize market context into usable insight." },
            { icon: "route", title: "Autonomous Workflow Logic", text: "Move from assisted research to agents, signals, controls, and trading execution logic." }
          ]
        },
        {
          type: "system",
          label: "Qutara Intelligence Loop",
          title: "Data in. Signals out. Risk monitored.",
          body: "This conceptual architecture links market data, AI research, signal evaluation, and risk monitoring. It illustrates a design direction, not a live product screen or a verified performance result.",
          image: "technologyLoop",
          imageAlt: "Qutara AI intelligence loop connecting data, risk, signal, and market modules"
        },
        {
          type: "feature-grid",
          label: "Platform Layers",
          title: "Four layers of the product.",
          body: "Each layer supports a different step in the transition from manual analysis to automated trading.",
          items: [
            { icon: "database", title: "Data Layer", text: "Collect structured and unstructured market information from multiple sources." },
            { icon: "newspaper", title: "Analysis Layer", text: "Use AI to summarize events, interpret signals, and support research decisions." },
            { icon: "bot", title: "Agent Layer", text: "Automate repeatable research tasks, monitoring routines, and signal updates." },
            { icon: "shield-alert", title: "Execution Layer", text: "Connect signals with risk checks and automated trading workflow logic." }
          ]
        },
        {
          type: "callout",
          label: "Future Technologies",
          title: "The goal is autonomous trading intelligence.",
          body: "Our long-term research explores the progression from AI assistance to agents and risk-aware automation. Availability requires version-specific documentation, testing, access conditions, and applicable legal review."
        }
      ]
    },
    people: {
      title: "Leadership | Jump Qutaris",
      meta: "Meet the Jump Qutaris leadership team guiding financial AI strategy, technology, quantitative research, architecture, and global operations.",
      hero: {
        label: "Leadership",
        headline: "Led by Market Builders.",
        body: "Our leadership combines market structure, high-performance systems, quantitative research, AI engineering, and global operations.",
        actions: [
          { label: "Leadership Team", href: "#leadership", style: "primary" },
          { label: "Research Center", href: "/research", style: "secondary" }
        ],
        image: "leadershipStrategy",
        imageStyle: "photo",
        imageAlt: "Executive strategy room with market intelligence displays"
      },
      sections: [
        {
          type: "role-grid",
          id: "leadership",
          label: "Core Leadership",
          title: "Leadership for AI finance.",
          body: "A focused team guiding strategy, technology, research, architecture, and operations.",
          items: [
            {
              id: "robert-sterling",
              icon: "landmark",
              image: "assets/leadership/robert-sterling.jpg",
              imageAlt: "Robert Bob Sterling portrait",
              title: "Robert \"Bob\" Sterling - CEO",
              text: "Bob guides strategy, brand direction, and long-term vision across markets, liquidity, and financial infrastructure."
            },
            {
              id: "albert-saplitski",
              icon: "server-cog",
              image: "assets/leadership/albert-saplitski.jpg",
              imageAlt: "Albert Saplitski portrait",
              title: "Albert Saplitski - CIO",
              text: "Albert leads technology across high-performance infrastructure, resilient systems, and market-scale computing."
            },
            {
              id: "marcus-thorne",
              icon: "bar-chart-3",
              image: "assets/leadership/marcus-thorne.jpg",
              imageAlt: "Marcus Thorne portrait",
              title: "Dr. Marcus Thorne - Chief Analyst",
              text: "Marcus leads quantitative research, data science, machine learning, and multi-asset market analysis."
            },
            {
              id: "ethan-brooks",
              icon: "network",
              image: "assets/leadership/ethan-brooks.jpg",
              imageAlt: "Ethan Brooks portrait",
              title: "Ethan Brooks - Chief Architect",
              text: "Ethan designs platform architecture, market data systems, and high-concurrency technology built for stability."
            },
            {
              id: "elena-vega",
              icon: "globe-2",
              image: "assets/leadership/elena-vega.jpg",
              imageAlt: "Elena Vega portrait",
              title: "Elena Vega - Global Ops Manager",
              text: "Elena coordinates global operations, post-trade workflows, reconciliation, and cross-team execution."
            }
          ]
        },
        {
          type: "photo-split",
          label: "Our Team",
          title: "Built by researchers, engineers, and operators.",
          body: "The broader team works across AI, data science, quantitative research, software engineering, and fintech systems.",
          image: "teamWorkspace",
          imageAlt: "Collaborative AI finance operations workspace"
        },
        {
          type: "callout",
          label: "Leadership Philosophy",
          title: "Research first. Systems always.",
          body: "We value rigorous thinking, strong infrastructure, intelligent tools, and calm operational judgment."
        }
      ]
    },
    research: {
      title: "Research and Market Education | Jump Qutaris",
      meta: "Read Jump Qutaris educational guides on evaluating AI market analysis, research versus signals and execution, and source-checking methods.",
      hero: {
        label: "Research",
        headline: "Research and Market Education.",
        body: "Explore financial AI research topics and practical reading guides. Our published guides explain how to examine sources, distinguish research from execution, and identify the limits of an AI-generated analysis.",
        actions: [
          { label: "Read the Guides", href: "#publications", style: "primary" },
          { label: "Research Checklist", href: "/research/methodology", style: "secondary" }
        ],
        image: "researchLab",
        imageStyle: "illustration",
        imageAlt: "AI financial research workspace with model diagrams and market data"
      },
      sections: [
        {
          type: "role-grid",
          id: "research-areas",
          label: "Research Areas",
          title: "From assistant to agent.",
          body: "These are areas of interest and development, not a claim that we have published validated findings or released every capability described here.",
          items: [
            {
              id: "financial-llms",
              icon: "message-square-code",
              title: "Financial LLMs",
              text: "Models that understand filings, news, earnings, macro data, and market language."
            },
            {
              id: "ai-agents",
              icon: "bot",
              title: "AI Agents",
              text: "Agents that collect information, refresh analysis, and run repeatable research tasks."
            },
            {
              id: "market-intelligence",
              icon: "radar",
              title: "Market Intelligence",
              text: "Signal systems for market structure, sector rotation, flows, sentiment, and cross-asset links."
            },
            {
              id: "risk-intelligence",
              icon: "shield-alert",
              title: "Risk and Execution Intelligence",
              text: "Risk propagation, early warning, execution controls, and automated trading workflow logic."
            }
          ]
        },
        {
          type: "feature-grid",
          label: "Research Philosophy",
          title: "Research must become workflow.",
          body: "The goal is not just better analysis. The goal is a product path where AI can observe, reason, act, and monitor risk.",
          items: [
            { icon: "microscope", title: "Clear Questions", text: "Each capability starts with a specific trading or research workflow problem." },
            { icon: "database", title: "Disciplined Data", text: "Market data, alternative data, macro releases, and news are structured for model use." },
            { icon: "check-circle-2", title: "Risk-Aware Evaluation", text: "Evaluation should document assumptions, errors, feedback, and changing market conditions. A research goal is not a verified result." }
          ]
        },
        {
          type: "callout",
          label: "Publications",
          title: "The roadmap is automated market intelligence.",
          body: "Research outputs will support product updates, AI finance notes, signal intelligence reports, and the evolution of Qutara."
        }
      ]
    },
    careers: {
      title: "Research | Jump Qutaris",
      meta: "Meet the Jump Qutaris leadership team and learn how the company builds Qutara for financial AI and autonomous trading workflows.",
      hero: {
        label: "Research",
        headline: "Research for AI Trading.",
        body: "Our research studies how AI can collect data, analyze markets, generate signals, control risk, and support automated trading workflows.",
        actions: [
          { label: "Research Areas", href: "#research-areas", style: "primary" },
          { label: "Technology Platform", href: "/technology", style: "secondary" }
        ],
        image: "researchLab",
        imageStyle: "illustration",
        imageAlt: "AI financial research workspace with model diagrams and market data"
      },
      sections: [
        {
          type: "role-grid",
          id: "leadership",
          label: "Leadership",
          title: "Meet the people behind the platform.",
          body: "Clients can see the leaders guiding strategy, technology, research, architecture, and operations.",
          items: [
            {
              id: "robert-sterling-profile",
              image: "assets/leadership/robert-sterling.jpg",
              imageAlt: "Robert Bob Sterling portrait",
              title: "Robert \"Bob\" Sterling - CEO",
              text: "Leads global strategy, long-term vision, and the growth of Jump Qutaris as a financial AI company."
            },
            {
              id: "albert-saplitski-profile",
              image: "assets/leadership/albert-saplitski.jpg",
              imageAlt: "Albert Saplitski portrait",
              title: "Albert Saplitski - CIO",
              text: "Oversees high-performance infrastructure, resilient systems, and market-scale computing."
            },
            {
              id: "marcus-thorne-profile",
              image: "assets/leadership/marcus-thorne.jpg",
              imageAlt: "Marcus Thorne portrait",
              title: "Dr. Marcus Thorne - Chief Analyst",
              text: "Leads quantitative research, data science, and AI-assisted market analysis."
            },
            {
              id: "ethan-brooks-profile",
              image: "assets/leadership/ethan-brooks.jpg",
              imageAlt: "Ethan Brooks portrait",
              title: "Ethan Brooks - Chief Architect",
              text: "Guides platform architecture, market data infrastructure, and high-concurrency systems."
            },
            {
              id: "elena-vega-profile",
              image: "assets/leadership/elena-vega.jpg",
              imageAlt: "Elena Vega portrait",
              title: "Elena Vega - Global Ops Manager",
              text: "Coordinates global operations, post-trade workflows, reconciliation, and cross-team execution."
            }
          ]
        },
        {
          type: "role-grid",
          id: "research-areas",
          label: "Research Areas",
          title: "From assistant to agent.",
          body: "Like AI moving from text chat to agents such as Codex, financial AI is moving from answering questions to running research and trading workflows.",
          items: [
            {
              id: "financial-llms",
              icon: "message-square-code",
              title: "Financial LLMs",
              text: "Models that understand filings, news, earnings, macro data, and market language."
            },
            {
              id: "ai-agents",
              icon: "bot",
              title: "AI Agents",
              text: "Agents that collect information, refresh analysis, and run repeatable research tasks."
            },
            {
              id: "market-intelligence",
              icon: "radar",
              title: "Market Intelligence",
              text: "Signal systems for market structure, sector rotation, flows, sentiment, and cross-asset links."
            },
            {
              id: "risk-intelligence",
              icon: "shield-alert",
              title: "Risk and Execution Intelligence",
              text: "Risk propagation, early warning, execution controls, and automated trading workflow logic."
            }
          ]
        },
        {
          type: "feature-grid",
          label: "Research Philosophy",
          title: "Research must become workflow.",
          body: "The goal is not just better analysis. The goal is a product path where AI can observe, reason, act, and monitor risk.",
          items: [
            { icon: "microscope", title: "Clear Questions", text: "Each capability starts with a specific trading or research workflow problem." },
            { icon: "database", title: "Disciplined Data", text: "Market data, alternative data, macro releases, and news are structured for model use." },
            { icon: "check-circle-2", title: "Risk-Aware Validation", text: "Signals and workflows are tested through validation, feedback, and market behavior." }
          ]
        },
        {
          type: "callout",
          label: "Publications",
          title: "The roadmap is automated market intelligence.",
          body: "Research outputs will support product updates, AI finance notes, signal intelligence reports, and the evolution of Qutara."
        }
      ]
    },
    contact: {
      title: "Contact | Jump Qutaris",
      meta: "Contact Jump Qutaris for Qutara product questions, partnership inquiries, media requests, and general business communication.",
      hero: {
        label: "Contact",
        headline: "Let's Talk Financial AI.",
        body: "Reach out for product questions, partnerships, media, or general business inquiries.",
        actions: [
          { label: "Send Message", href: "#contact-form", style: "primary" },
          { label: "Technology Platform", href: "/technology", style: "secondary" }
        ],
        image: "contactNetwork",
        imageStyle: "illustration",
        imageAlt: "Global financial AI communication network with secure routing nodes"
      },
      sections: [
        {
          type: "contact",
          id: "contact-form",
          label: "Let's Connect",
          title: "Send the right question to the right team.",
          body: "Share a brief note and we will route it to the right contact.",
          recipient: "Qutara@jumpqutaris.com",
          contacts: [
            { icon: "mail", title: "General", text: "Qutara@jumpqutaris.com", href: "mailto:Qutara@jumpqutaris.com" },
            { icon: "boxes", title: "Product", text: "product@jumpqutaris.com", href: "mailto:product@jumpqutaris.com" },
            { icon: "handshake", title: "Partnerships", text: "partners@jumpqutaris.com", href: "mailto:partners@jumpqutaris.com" }
          ]
        }
      ]
    },
    privacy: {
      title: "Privacy Policy | Jump Qutaris",
      meta: "Read the Jump Qutaris Privacy Policy for information about personal information, cookies, analytics, data retention, and privacy rights.",
      layout: "policy",
      sections: [
        {
          type: "policy",
          label: "Data Protection and Privacy Policy",
          title: "How Jump Qutaris handles personal information",
          intro:
            "This Privacy Policy explains how Jump Qutaris, together with its subsidiaries and affiliates where applicable, may collect, use, disclose, protect, and retain personal information when you visit our website, communicate with us, or otherwise interact with our business.",
          groups: [
            {
              title: "Scope of this policy",
              body: [
                "This policy applies to personal information collected through this website, online forms, direct communications, events, product inquiries, partnership inquiries, and similar business interactions.",
                "Separate notices or internal policies may be provided to vendors, investors, enterprise customers, partners, or other categories of individuals where required by law or by the nature of the relationship."
              ]
            },
            {
              title: "Information we may collect",
              body: [
                "We may collect information you provide directly, such as your name, email address, company, role, message content, product interest, partnership details, and any other information you choose to submit.",
                "We may also collect limited website and device information, such as IP address, browser type, pages viewed, referring pages, approximate location, date and time of access, and usage information generated by cookies or similar technologies."
              ]
            },
            {
              title: "Cookies and analytics",
              body: [
                "Our website may use cookies, pixels, tags, analytics tools, or similar technologies to understand site performance, improve user experience, secure the website, and measure how visitors interact with our pages.",
                "Most browsers allow you to block or delete cookies. If you disable cookies, some website functions may not work as intended."
              ]
            },
            {
              title: "How we use personal information",
              body: [
                "We may use personal information to respond to questions, manage product or business communications, provide access to website features, maintain records, improve our website, protect systems, detect fraud or misuse, comply with legal obligations, and support other lawful business purposes.",
                "We do not use personal information collected through this website for automated decisions that produce legal or similarly significant effects about you."
              ]
            },
            {
              title: "Legal bases for processing",
              body: [
                "Where privacy laws require a legal basis, we may process personal information based on consent, contract necessity, compliance with legal obligations, legitimate interests, protection of vital interests, or other lawful bases available under applicable law.",
                "Our legitimate interests may include operating and securing our website, responding to inquiries, managing business relationships, protecting legal rights, and improving our services."
              ]
            },
            {
              title: "Sharing personal information",
              body: [
                "We do not sell personal information. We may share personal information with affiliates, service providers, hosting providers, analytics providers, professional advisors, business partners, or other third parties that support our business and process information on our behalf.",
                "We may also disclose information when required or permitted by law, regulation, legal process, governmental request, security investigation, corporate transaction, or to protect the rights, safety, property, or integrity of Jump Qutaris, our users, or others."
              ]
            },
            {
              title: "International transfers",
              body: [
                "Jump Qutaris may operate across jurisdictions. Personal information may be transferred to, stored in, or accessed from countries that may have different privacy laws from your country of residence.",
                "Where required, we use appropriate safeguards designed to protect personal information in connection with international transfers."
              ]
            },
            {
              title: "Data retention",
              body: [
                "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, to comply with legal or regulatory requirements, to resolve disputes, to enforce agreements, or to protect legitimate business interests.",
                "Retention periods may vary depending on the type of information, sensitivity, applicable legal requirements, and whether the information is needed for security, audit, tax, accounting, or legal purposes."
              ]
            },
            {
              title: "Security",
              body: [
                "We use administrative, technical, and organizational measures designed to protect personal information from unauthorized access, disclosure, alteration, loss, misuse, or destruction.",
                "No method of transmission or storage is completely secure, and we cannot guarantee absolute security of information transmitted through or stored on the internet."
              ]
            },
            {
              title: "Your privacy rights",
              body: [
                "Depending on where you live, you may have rights to request access, correction, deletion, restriction, portability, objection to certain processing, withdrawal of consent, or information about how your personal information has been used or disclosed.",
                "You may also have the right to opt out of certain uses of personal information and to lodge a complaint with a data protection authority. We will not discriminate against you for exercising privacy rights available under applicable law."
              ]
            },
            {
              title: "California privacy disclosures",
              body: [
                "If California privacy law applies to you, the categories of personal information we may collect include identifiers, internet or network activity, commercial or business contact information, product inquiry information, and other information you provide to us.",
                "We do not knowingly sell or share personal information as those terms are defined under applicable California privacy law, and we do not knowingly sell or share the personal information of individuals under 16."
              ]
            },
            {
              title: "Third-party websites",
              body: [
                "Our website may link to third-party websites, social platforms, or services that are not owned or controlled by Jump Qutaris.",
                "We are not responsible for the privacy practices, security, or content of those third-party services. Review their privacy notices before providing information to them."
              ]
            },
            {
              title: "Policy updates",
              body: [
                "We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, legal requirements, or business operations.",
                "When we update this policy, we will revise the date above. Continued use of the website after an update means you have reviewed the updated policy."
              ]
            },
            {
              title: "Contact",
              body: [
                "If you have questions or requests about this Privacy Policy or your personal information, contact Jump Qutaris at privacy@jumpqutaris.com.",
                "Please include enough information for us to understand and respond to your request. We may need to verify your identity before acting on certain privacy rights requests."
              ]
            }
          ]
        }
      ]
    },
    terms: {
      title: "Terms of Use | Jump Qutaris",
      meta: "Read the Jump Qutaris Terms of Use covering website access, intellectual property, disclaimers, limitations, and acceptable use.",
      layout: "policy",
      sections: [
        {
          type: "policy",
          label: "Website Terms and Conditions",
          title: "Rules for using the Jump Qutaris website",
          intro:
            "By accessing or using this website, you agree to these Terms of Use. If you do not agree, you should not use the website. These terms govern the website operated by Jump Qutaris and, where relevant, its subsidiaries and affiliates.",
          groups: [
            {
              title: "Acceptance and updates",
              body: [
                "Each time you use this website, you agree to the version of these Terms of Use then posted on the site.",
                "Jump Qutaris may update, suspend, replace, or remove any part of the website or these terms at any time without prior notice. Continued use of the website after changes are posted means you accept the updated terms."
              ]
            },
            {
              title: "Privacy policy",
              body: [
                "The Jump Qutaris Privacy Policy is incorporated into these Terms of Use by reference.",
                "Please review the Privacy Policy to understand how we may collect, use, retain, and disclose personal information connected with website use and communications with us."
              ]
            },
            {
              title: "Limited website license",
              body: [
                "Jump Qutaris grants you a limited, revocable, nonexclusive, nontransferable license to access and use this website for personal, informational, and non-commercial purposes.",
                "You may not copy, modify, distribute, perform, publish, sell, license, create derivative works from, or exploit website content except as expressly allowed by these terms or by written permission from Jump Qutaris."
              ]
            },
            {
              title: "Ownership and intellectual property",
              body: [
                "The website, including its text, graphics, interfaces, code, logos, names, designs, icons, images, data presentations, and other materials, is owned by Jump Qutaris or its licensors and is protected by applicable intellectual property laws.",
                "Nothing on the website transfers any ownership interest or grants a license to use any Jump Qutaris name, logo, trademark, service mark, trade dress, or other source-identifying material."
              ]
            },
            {
              title: "No investment, trading, or professional advice",
              body: [
                "Website materials are provided for general informational purposes only and do not constitute investment advice, trading advice, legal advice, tax advice, an offer to buy or sell securities or digital assets, or a recommendation regarding any strategy, product, or transaction.",
                "You should not rely on website content as the basis for financial, investment, trading, or other professional decisions."
              ]
            },
            {
              title: "No warranty",
              body: [
                "The website and its materials are provided on an as-is and as-available basis. Jump Qutaris does not warrant that the website will be accurate, complete, current, secure, uninterrupted, error-free, or free from harmful components.",
                "To the fullest extent permitted by law, Jump Qutaris disclaims all express, implied, and statutory warranties, including warranties of merchantability, fitness for a particular purpose, title, non-infringement, availability, and reliability."
              ]
            },
            {
              title: "Limitation of liability",
              body: [
                "To the fullest extent permitted by law, Jump Qutaris and its affiliates, directors, officers, employees, contractors, agents, service providers, and representatives will not be liable for any indirect, incidental, special, consequential, exemplary, punitive, or similar damages arising from or connected with your use of, or inability to use, the website.",
                "This limitation applies whether the claim is based in contract, tort, negligence, strict liability, statute, or any other legal theory, even if Jump Qutaris has been advised of the possibility of such damages."
              ]
            },
            {
              title: "Third-party links",
              body: [
                "The website may contain links to third-party websites, platforms, services, or resources that are not owned or controlled by Jump Qutaris.",
                "Jump Qutaris is not responsible for third-party content, policies, security, availability, or practices. Accessing third-party resources is at your own discretion and risk."
              ]
            },
            {
              title: "User conduct and security",
              body: [
                "You may not use the website in a way that is unlawful, harmful, deceptive, abusive, infringing, disruptive, or inconsistent with these terms.",
                "You may not attempt to interfere with website operation, bypass security controls, introduce malicious code, scrape content in an unauthorized manner, or access systems or data without permission."
              ]
            },
            {
              title: "General provisions",
              body: [
                "If any provision of these Terms of Use is found invalid or unenforceable, the remaining provisions will remain in effect, and the affected provision will be interpreted to best accomplish its intended purpose to the extent permitted by law.",
                "Failure by Jump Qutaris to enforce any provision does not waive our right to enforce that provision or any other provision later."
              ]
            },
            {
              title: "Contact",
              body: [
                "Questions about these Terms of Use may be sent to legal@jumpqutaris.com.",
                "For privacy-related requests, please use the contact information provided in the Jump Qutaris Privacy Policy."
              ]
            }
          ]
        }
      ]
    },
    cookie: {
      title: "Cookie Policy | Jump Qutaris",
      meta: "Read the Jump Qutaris Cookie Policy covering cookies, analytics, preference controls, browser choices, and related privacy information.",
      layout: "policy",
      sections: [
        {
          type: "policy",
          label: "Cookie Policy",
          title: "How Jump Qutaris uses cookies",
          intro:
            "This Cookie Policy explains how Jump Qutaris may use cookies and similar technologies on our website to operate the site, understand performance, improve the visitor experience, and protect our systems.",
          groups: [
            {
              title: "What cookies are",
              body: [
                "Cookies are small text files that a website stores on your device when you visit a page. Similar technologies may include pixels, tags, local storage, scripts, and analytics identifiers.",
                "These technologies help a website remember basic information, measure how pages are used, and support security and performance functions."
              ]
            },
            {
              title: "Types of cookies we may use",
              body: [
                "Strictly necessary cookies help the website load, route traffic, maintain security, prevent abuse, and provide core functions that cannot reasonably operate without them.",
                "Performance and analytics cookies help us understand how visitors use the website, which pages are viewed, and where technical improvements may be needed.",
                "Preference cookies may remember choices such as language, region, display settings, or similar site preferences where those options are available."
              ]
            },
            {
              title: "Why we use cookies",
              body: [
                "Jump Qutaris may use cookies to operate and secure the website, diagnose technical issues, understand aggregate usage trends, improve content and navigation, and support lawful business communications.",
                "We do not use cookies on this website to make automated decisions that produce legal or similarly significant effects about visitors."
              ]
            },
            {
              title: "Third-party technologies",
              body: [
                "Some cookies or similar technologies may be provided by service providers that help us host the website, measure usage, detect security issues, or improve reliability.",
                "Those providers may process limited information such as IP address, browser type, device information, pages viewed, referring pages, and approximate location according to their own terms and privacy notices."
              ]
            },
            {
              title: "Your choices",
              body: [
                "Most browsers allow you to block, delete, or manage cookies through browser settings. Your device or browser may also provide privacy controls for tracking, analytics, and local storage.",
                "If you disable some cookies, certain parts of the website may not load correctly or may not remember your preferences."
              ]
            },
            {
              title: "Do Not Track and similar signals",
              body: [
                "Some browsers send Do Not Track or similar signals. Because there is no consistent industry standard for responding to these signals, our website may not respond to every such signal in the same way.",
                "Where legally required, Jump Qutaris will honor applicable opt-out signals or consent choices through the mechanisms provided on the website or through supported browser controls."
              ]
            },
            {
              title: "Relationship to privacy policy",
              body: [
                "Information collected through cookies and similar technologies may be considered personal information under some laws.",
                "Please review the Jump Qutaris Privacy Policy for more information about how we collect, use, disclose, retain, and protect personal information."
              ]
            },
            {
              title: "Contact",
              body: [
                "Questions about this Cookie Policy may be sent to privacy@jumpqutaris.com.",
                "Please include enough detail for us to understand your request and respond appropriately."
              ]
            }
          ]
        }
      ]
    },
    compliance: {
      title: "Legal & Compliance | Jump Qutaris",
      meta: "Official company identity, product scope, verification links, and compliance disclosures for Jump Qutaris Ltd.",
      layout: "policy",
      sections: [
        {
          type: "policy",
          label: "Company Verification",
          title: "Company identity and verification",
          intro: "This page distinguishes company-supplied details from official verification sources. It is not an independent assessment, a government endorsement, or a substitute for legal or financial advice.",
          groups: [
            {
              title: "Legal entity",
              body: [
                "Company-supplied legal name: Jump Qutaris Ltd.",
                "Company-supplied jurisdiction: Colorado, United States. Entity form: Corporation. Colorado entity ID: 20201660973. These details identify the record to check; they are not independent verification of its current standing.",
                "The company maintains its corporate records through the Colorado Secretary of State. Use the official state search to verify the current entity record and standing."
              ],
              links: [
                { label: "Colorado Secretary of State business search", href: "https://www.sos.state.co.us/biz/BusinessEntityCriteriaExt.do" }
              ]
            },
            {
              title: "Business scope",
              body: [
                "Jump Qutaris Ltd develops and promotes Qutara, quantitative software for market data research, analysis, signal workflows, and related financial technology research.",
                "The public website does not accept public funds or custody customer assets. Product descriptions should be read together with the Terms of Use."
              ]
            },
            {
              title: "Government databases and terminology",
              body: [
                "SEC EDGAR is an official database for filings made by entities and individuals. A company should not be described as SEC-registered, SEC-approved, certified, or endorsed without a specific filing and legal basis that supports that exact statement.",
                "The company-supplied MSB document lists registration number 31000341772180 and the legal name 'Jump Qutari'. The company attributes the spelling difference to a printing error; that explanation and the current official record have not been independently verified here. Use FinCEN's official search to check the matching entity and current information. Registration is not a recommendation, certification of legitimacy, or endorsement."
              ],
              links: [
                { label: "SEC EDGAR search", href: "https://www.sec.gov/search-filings" },
                { label: "FinCEN MSB Registrant Search", href: "https://www.fincen.gov/resources/msb-state-selector?secure_link=yes" }
              ]
            },
            {
              title: "Regulatory Filings and Registration",
              body: [
                "Corporate registration, SEC filings, and FinCEN MSB registration describe different records. A link to an agency homepage is not evidence that an entity holds a particular registration, authorization, or license. This page does not provide a verified SEC filing identifier for Jump Qutaris Ltd.",
                "Company-supplied documents and database entries must be checked against the relevant official record and its scope. They do not constitute government approval, endorsement, or a guarantee of any specific investment product, service, or financial return.",
                "Before using any financial technology service, please consider the laws and regulations applicable in your jurisdiction and make an independent decision based on your own circumstances and risk tolerance."
              ]
            },
            {
              title: "Verification contact",
              body: [
                "For company verification, brand-protection, or compliance questions, contact Qutara@jumpqutaris.com. Please reference the exact page, document, or communication that you would like us to verify."
              ]
            }
          ]
        }
      ]
    }
  },
  footer: {
    columns: [
      {
        title: "Company",
        links: [
          { label: "Company", href: "/company" },
          { label: "Technology", href: "/technology" },
          { label: "Research", href: "/research" },
          { label: "Leadership", href: "/leadership" },
          { label: "Contact", href: "/contact" }
        ]
      },
      {
        title: "Resources",
        links: [
          { label: "Qutara Overview", href: "/product" },
          { label: "FAQ", href: "/faq" },
          { label: "Research Checklist", href: "/research/methodology" },
          { label: "Editorial Policy", href: "/editorial-policy" },
          { label: "Official Channels", href: "/official-channels" }
        ]
      },
      {
        title: "Legal",
        links: [
          { label: "Legal & Compliance", href: "/legal-compliance" },
          { label: "Privacy Policy", href: "/privacy-policy" },
          { label: "Terms of Use", href: "/terms-of-use" },
          { label: "Cookie Policy", href: "/cookie-policy" }
        ]
      }
    ]
  }
};

const geoContent = typeof module !== "undefined" && module.exports
  ? require("./geo-content.js")
  : window.GEO_CONTENT;
Object.assign(SITE_CONTENT.routes, geoContent.routes);
Object.assign(SITE_CONTENT.pages, geoContent.pages);
SITE_CONTENT.pages.research.sections.splice(0, 0, geoContent.publications);
if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_CONTENT;
} else {
  window.SITE_CONTENT = SITE_CONTENT;
}
