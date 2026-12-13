export interface Project {
  id: string;
  title: string;
  subtitle: string;
  timeline: string;
  category: string;
  points: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  reportUrl?: string;
  reportLabel?: string;
  badge?: string;
}

export interface Experience {
  company: string;
  role: string;
  location?: string;
  period: string;
  points: string[];
  tech: string[];
}

export interface Responsibility {
  role: string;
  organization: string;
  period: string;
  points: string[];
}

export interface Achievement {
  title: string;
  detail: string;
  tag: string;
}

export const personalInfo = {
  name: "Md Waqar Moid",
  shortName: "Waqar",
  initials: "WM",
  headline: "Final-year BSBE undergraduate at IIT Kanpur.",
  tagline: "Working across AI, data, and biological sciences.",
  email: "waqarmoid23@iitk.ac.in",
  institute: "IIT Kanpur",
  department: "Biological Sciences & BioEngineering",
  degree: "B.Tech in Biological Sciences and BioEngineering",
  year: "Final Year (2023 - Present)",
  cpi: "7.5 / 10",
  schooling: "St. Thomas' Boys' School, Kolkata (ISC 95.0% | ICSE 98.2%)",
  bio: "Undergraduate student at IIT Kanpur exploring machine learning, computational biology, data visualization, and web applications. Passionate about quizzing, quantitative problem solving, and building clean tools.",
  resumeUrl: "/resume.pdf",
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/waqar-moid-754a0427b/",
  spotify: "https://open.spotify.com/user/31nvbznzvoy5xcq375tddbozlga4?si=c10cc037eed649f4",
  instagram: "https://www.instagram.com/waqar_moid/",
  letterboxd: "https://boxd.it/fLdzD",
  twitter: "https://x.com/waqarandpeace",
  github: "https://github.com/WaqarMoid",
  email: "mailto:waqarmoid23@iitk.ac.in",
};

export const metrics = [
  { label: "Academic CPI", value: "7.5", detail: "IIT Kanpur (BSBE)" },
  { label: "Quizverse Championship", value: "₹11L+", detail: "National Winner" },
  { label: "Inter-IIT Medals", value: "2x", detail: "Cultural Meet 6.0 & 8.0" },
  { label: "Projects Completed", value: "20+", detail: "AI, Product & Full-Stack" },
];

export const experiences: Experience[] = [
  {
    company: "CarbonTatva AI",
    role: "Software Development Intern",
    period: "May '26 - June '26",
    points: [
      "Engineered a Vectorless RAG chatbot for Bureau of Energy Efficiency (BEE) guidebooks, replacing embeddings with an LLM-driven hierarchical Table of Contents section tree to eliminate hallucinations.",
      "Built an offline data pipeline with PyMuPDF & Tesseract OCR for text extraction and semantic chunking.",
      "Developed a FastAPI backend powered by Mistral API with verification guardrails, source traceability, and page citations.",
      "Deployed serverless on Vercel using local JSON caching, removing external vector database dependency.",
    ],
    tech: ["Python", "FastAPI", "Mistral API", "PyMuPDF", "OCR", "Vercel"],
  },
  {
    company: "Unstop",
    role: "Content Marketing Intern",
    period: "June '25 - July '25",
    points: [
      "Authored 1000+ multiple-choice questions across business, technology, and trivia, improving question diversity.",
      "Researched newsletters, journals, and articles to curate trivia and visual assets.",
      "Contributed to database scaling and platform engagement optimization.",
    ],
    tech: ["Research", "Content Strategy", "Trivia & Analytics"],
  },
];

export const projects: Project[] = [
  {
    id: "risa-sponsor-growth",
    title: "RISA Labs — CampusFest Sponsor Growth Center",
    subtitle: "Growth APM Assignment & Live Web App",
    timeline: "Nov '26",
    category: "AI & Web Apps",
    points: [
      "Built an interactive sponsorship growth web app for CampusFest sponsor discovery, outreach tracking, and pipeline management.",
      "Authored the full Sponsorship Growth Strategy and pitch deck detailing acquisition funnels and pricing tiers.",
    ],
    tech: ["React", "TypeScript", "Vite", "Vercel", "Growth Strategy"],
    liveUrl: "https://risa-sponsor-growth-center-alpha.vercel.app",
    githubUrl: "https://github.com/WaqarMoid/risa-sponsor-growth-center",
    reportUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/risa-labs-growth-apm/RISA_Deck_FINAL_v2_Md_Waqar_Moid.pdf",
    reportLabel: "Strategy Deck (PDF)",
    badge: "Live",
  },
  {
    id: "zamp-invoice-agent",
    title: "Zamp — AP Automation & Invoice Agent",
    subtitle: "Invoice-to-Decision Live Pipeline",
    timeline: "Nov '26",
    category: "AI & Web Apps",
    points: [
      "Built an accounts payable automation web app with a live invoice-to-decision pipeline view and exception handling.",
      "Deployed on Vercel with interactive invoice inspection, approval routing, and status tracking.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://zamp-invoice-agent.vercel.app",
    githubUrl: "https://github.com/WaqarMoid/zamp-invoice-agent",
    badge: "Live",
  },
  {
    id: "raapid-grounded-rag",
    title: "RAAPID — Grounded Financial & Clinical RAG",
    subtitle: "Applied AI & Data Science Take-Home Systems",
    timeline: "Nov '26",
    category: "AI & Web Apps",
    points: [
      "Built a grounded financial RAG pipeline over 682 SEC 10-K/10-K/A PDFs with BM25 retrieval, deterministic Python math, prompt-injection defense, and exact bounding-box citations.",
      "Engineered a grounded clinical coding & payer policy RAG microservice with tool calling (ICD-10, eligibility, RAF), Pydantic quote validation, and PHI log redaction.",
    ],
    tech: ["Python", "FastAPI", "Gemini", "PyMuPDF", "BM25", "Pydantic"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/raapid-grounded-rag/Financial_RAG_REPORT.pdf",
    reportUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/raapid-grounded-rag/Clinical_RAG_Architecture_NOTE.pdf",
    reportLabel: "Clinical RAG Note (PDF)",
    badge: "AI Systems",
  },
  {
    id: "vectorless-rag-bot",
    title: "Vectorless RAG Bot (TOC Subsection-Wise)",
    subtitle: "CarbonTatva AI · Serverless Vercel App",
    timeline: "May '26 - Nov '26",
    category: "AI & Web Apps",
    points: [
      "Replaced vector embeddings with an LLM-driven hierarchical Table of Contents section tree for Bureau of Energy Efficiency guidebooks.",
      "Deployed serverless on Vercel with FastAPI, local JSON caching, and exact page-level citations.",
    ],
    tech: ["Python", "FastAPI", "Mistral API", "PyMuPDF", "Vercel"],
    liveUrl: "https://toc-vectorless-rag-chatbot-zeta.vercel.app",
    githubUrl: "https://github.com/WaqarMoid/vectorless-rag-bot_subsection_wise",
    badge: "Live",
  },
  {
    id: "cricengine",
    title: "CricEngine",
    subtitle: "Local Match Scoring & Live Spectator Platform",
    timeline: "Aug '26 - Nov '26",
    category: "AI & Web Apps",
    points: [
      "Built a ball-by-ball cricket scoring web platform with a Finite State Machine handling overs, wickets, and extras.",
      "Implemented offline state persistence, PIN-based scorer auth, shareable spectator URLs, and SVG worm charts.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "FSM", "Vercel"],
    liveUrl: "https://cricengine.vercel.app",
    githubUrl: "https://github.com/WaqarMoid/cricengine",
    badge: "Live",
  },
  {
    id: "finn-investment-agent",
    title: "FINN — Evidence-First Investment Agent",
    subtitle: "ENAM Screening · Indian Equity Research Engine",
    timeline: "Nov '26",
    category: "AI & Web Apps",
    points: [
      "Built a mobile-first equity briefing and research desk syncing NSE filings with deterministic financial math and zero LLM arithmetic.",
      "Implemented a 4-quarter management guidance ledger with dual-evidence inspection across INFY, HCLTECH, TCS, and RELIANCE.",
    ],
    tech: ["Python", "FastAPI", "React", "SQLite FTS5", "Docker"],
    githubUrl: "https://github.com/WaqarMoid/finn-investment-agent",
    badge: "70 Tests Passing",
  },
  {
    id: "kuku-promofinder",
    title: "Kuku FM — PromoFinder",
    subtitle: "AI Generalist Assignment · Screenplay Analysis",
    timeline: "Nov '26",
    category: "AI & Web Apps",
    points: [
      "Built an automated pipeline to detect promo cut points across 50 microdrama screenplay episodes.",
      "Identified 111 promo cuts and 3,727 timed events at $0.00 model cost using deterministic structure and pacing heuristics.",
    ],
    tech: ["Python", "NLP", "Heuristics", "CLI"],
    githubUrl: "https://github.com/WaqarMoid/promofinder-problem1",
    reportUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/kuku-promofinder/Kuku%20Problem%201%20-%20Solution%20(2%20pages).pdf",
    reportLabel: "Solution Brief (PDF)",
  },
  {
    id: "bluestone-garmin",
    title: "BlueStone × Garmin — Earn Your Charm",
    subtitle: "Management Trainee Brand Collaboration Strategy",
    timeline: "Nov '26",
    category: "Product & Strategy",
    points: [
      "Designed a co-branded campaign connecting marathon finishers on Garmin with milestone jewelry purchases at BlueStone.",
      "Built target-segment sizing, campaign mechanics, and retail activation funnels.",
    ],
    tech: ["Brand Strategy", "GTM", "Campaign Design"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/bluestone-garmin-strategy/Waqar_Moid_MT_Assessment.pdf",
    reportUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/bluestone-garmin-strategy/BlueStone_x_Garmin_Final.pptx",
    reportLabel: "Pitch Deck (PPTX)",
  },
  {
    id: "hilabs-workbench",
    title: "HiLabs — Case Management Workbench",
    subtitle: "APM Product Case · Healthcare Care Management",
    timeline: "Nov '26",
    category: "Product & Strategy",
    points: [
      "Designed an MVP workbench for care managers handling 48+ active cases and conflicting discharge alerts across systems.",
      "Defined data reconciliation workflows, member priority queues, and measurable KPIs.",
    ],
    tech: ["Product Management", "Healthcare AI", "UX Spec"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/hilabs-case-management/HiLabs_Case_Management_Workbench_FINAL.pdf",
    reportUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/hilabs-case-management/HiLabs_Case_Management_Workbench_FINAL.pptx",
    reportLabel: "Deck (PPTX)",
  },
  {
    id: "groww-apm-case",
    title: "Groww — APM Product Case Submission",
    subtitle: "Product Strategy & Investor Experience",
    timeline: "Nov '26",
    category: "Product & Strategy",
    points: [
      "Analyzed Indian ETFs vs direct equity investing, fee/tax transparency, and retail investor decision-making on Groww.",
      "Proposed product features and comparison flows to improve user clarity and trust.",
    ],
    tech: ["Product Strategy", "FinTech", "User Research"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/groww-apm-case/Md_Waqar_Moid_Groww_APM_Case_Submission.pdf",
    reportLabel: "Case Study (PDF)",
  },
  {
    id: "giva-ship-from-store",
    title: "GIVA — Ship-from-Store Omnichannel Spec",
    subtitle: "APM Assignment · Retail Fulfillment",
    timeline: "Nov '26",
    category: "Product & Strategy",
    points: [
      "Scoped an omnichannel fulfillment system routing out-of-stock warehouse orders to nearby GIVA retail stores.",
      "Designed store inventory sync, SLA rules, and cancellation reduction metrics.",
    ],
    tech: ["Product Spec", "Omnichannel", "Operations"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/giva-ship-from-store/GIVA%20APM%20Assignment%20-%20Ship-from-Store%20-%20Md%20Waqar%20Moid.pdf",
    reportLabel: "Product Spec (PDF)",
  },
  {
    id: "frnd-strategy",
    title: "FRND — Strategy Analyst Case",
    subtitle: "Experiment Analysis & Growth Modeling",
    timeline: "Nov '26",
    category: "Product & Strategy",
    points: [
      "Evaluated A/B experiment arms and scaled unit economics across 9 lakh monthly new users.",
      "Formulated retention and monetization recommendations backed by funnel math.",
    ],
    tech: ["Growth Strategy", "A/B Testing", "Unit Economics"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/frnd-strategy-assignment/frnd_strategy_assignment.pdf",
    reportLabel: "Assignment (PDF)",
  },
  {
    id: "house-of-edtech",
    title: "House of EdTech — Product & Quant Pitch",
    subtitle: "90-Day Execution Roadmap & Strategy Deck",
    timeline: "Nov '26",
    category: "Product & Strategy",
    points: [
      "Presented a 90-day Understand-Build-Own execution plan across Product Management and Quant Research tracks.",
      "Covered systems-first AI design principles and cost-transparent FinTech product thinking.",
    ],
    tech: ["Product Roadmap", "Quant Research", "FinTech"],
    githubUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/house-of-edtech/hoet_slides.pdf",
    reportUrl: "https://github.com/WaqarMoid/product-and-ai-case-studies/blob/main/house-of-edtech/Waqar_Moid_House_of_EdTech.pptx",
    reportLabel: "Slides (PPTX)",
  },
  {
    id: "bounded-book-rag",
    title: "Bounded Book RAG Chatbot",
    subtitle: "Strict Grounded Q&A Web App",
    timeline: "June '26",
    category: "AI & Web Apps",
    points: [
      "Built a strict bounded RAG chatbot over uploaded books with grounded citations and a web UI.",
      "Deployed live on Vercel.",
    ],
    tech: ["Python", "RAG", "LLM", "Vercel"],
    liveUrl: "https://bounded-book-rag-chatbot.vercel.app",
    githubUrl: "https://github.com/WaqarMoid/bounded-book-rag-chatbot",
    badge: "Live",
  },
  {
    id: "india-electoral-atlas",
    title: "India Electoral Atlas",
    subtitle: "State → Lok Sabha → Assembly Interactive Map",
    timeline: "April '26",
    category: "Data & Quant",
    points: [
      "Built an interactive electoral atlas of India with State, Lok Sabha, and Assembly constituency drill-down.",
      "Deployed live on Vercel with responsive map visualizations.",
    ],
    tech: ["JavaScript", "HTML/CSS", "GeoJSON", "Vercel"],
    liveUrl: "https://india-electoral-atlas.vercel.app/",
    githubUrl: "https://github.com/WaqarMoid/india-electoral-atlas",
    badge: "Live",
  },
  {
    id: "stock-analytics",
    title: "Interactive Stock Performance Visualisation",
    subtitle: "CS661 Course Project | Prof. Soumya Dutta",
    timeline: "May '25 - July '25",
    category: "Data & Quant",
    points: [
      "Processed OHLCV data for 1,700+ NASDAQ stocks; engineered a Greed-Fear Index using RSI, Bollinger Bands, and ATR.",
      "Modeled sector overlays against macroeconomic factors including CPI, GDP, and Fed interest rates.",
      "Deployed a multi-page Streamlit dashboard featuring interactive US choropleth heatmaps and risk analytics in Plotly.",
    ],
    tech: ["Python", "Streamlit", "Plotly", "Pandas", "Technical Indicators"],
    liveUrl: "https://waqarmoid-cs661-project-stock-market-performance-an-home-drwff9.streamlit.app/",
    githubUrl: "https://github.com/WaqarMoid/CS661_Project_Stock_Market_Performance_Analysis",
    badge: "Live",
  },
  {
    id: "derivatives-pricing",
    title: "Stochastic Modelling of Financial Derivatives",
    subtitle: "Stamatics, IIT Kanpur",
    timeline: "May '25 - July '25",
    category: "Data & Quant",
    points: [
      "Built the Black-Scholes-Merton engine in Python and implemented Monte Carlo Brownian simulation for European and Asian options.",
      "Calibrated the Heston stochastic-volatility model against real-world NSE option-chain implied volatilities.",
      "Achieved stable numerical convergence and pricing precision across path-dependent and barrier option contracts.",
    ],
    tech: ["Python", "NumPy", "Monte Carlo", "Heston Model", "Stochastic Calculus"],
    githubUrl: "https://github.com/WaqarMoid/StochasticModellingofDerivatives",
  },
  {
    id: "plant-stress",
    title: "Plant Stress Resistance Classification",
    subtitle: "Research Project | Prof. Rajesh M. Hegde",
    timeline: "May '25 - Present",
    category: "Bio & Research",
    points: [
      "Classified plant proteins into 6 abiotic stress categories using sequence data and dN/dS evolutionary selection ratios.",
      "Applied small-world network topology to compute graph centrality, clustering, and evolutionary features.",
      "Trained an SVM model achieving 61% accuracy, performing on par with the benchmark ASRPro model.",
    ],
    tech: ["BioPython", "Scikit-Learn", "NetworkX", "SVM", "Protein Bioinformatics"],
    githubUrl: "https://github.com/WaqarMoid/Stress-Resistance-Classification-via-Evolutionary-Networks",
    badge: "Research",
  },
  {
    id: "biobytes",
    title: "BioBytes: Clinical & Drug Discovery Informatics",
    subtitle: "BioSoc, IIT Kanpur",
    timeline: "May '24 - July '24",
    category: "Bio & Research",
    points: [
      "Queried the ChEMBL database and screened bioactive chemical compounds satisfying Lipinski's Rule of Five.",
      "Executed feature engineering, PCA, and hyperparameter tuning across Random Forest, Logistic Regression, and SVM.",
      "Achieved 78% accuracy and 75% F1-score on hospital readmissions, and identified antiviral candidates against SARS-CoV-2.",
    ],
    tech: ["Python", "ChEMBL", "Scikit-Learn", "PCA", "Drug Discovery"],
    githubUrl: "https://github.com/WaqarMoid/Biobytes-Biosoc",
  },
  {
    id: "spotify-repositioning",
    title: "Market Driven Brand Repositioning",
    subtitle: "MBA631 Course Project | Prof. Amit Shukla",
    timeline: "June '25",
    category: "Product & Strategy",
    points: [
      "Conducted a comprehensive 4P market analysis of Spotify to formulate an actionable brand repositioning strategy.",
      "Evaluated competitive positioning in global music streaming; identified key opportunities in social networking.",
      "Redefined product, price, place, and promotion to pivot the platform into a social discovery ecosystem; produced a TV ad storyboard.",
    ],
    tech: ["Market Analysis", "Brand Strategy", "4P Framework", "Competitive Intelligence"],
  },
  {
    id: "aca-web-apps",
    title: "Full-Stack Web Applications (ACA253)",
    subtitle: "Association for Computing Activities, IIT Kanpur",
    timeline: "May '25 - July '25",
    category: "AI & Web Apps",
    points: [
      "Designed responsive user interfaces using semantic HTML5, modular CSS3/Bootstrap, and modern client-side JavaScript.",
      "Built an end-to-end MERN stack (MongoDB, Express, React, Node.js) platform featuring JWT authentication.",
      "Deployed an e-commerce platform and an interactive online portfolio on cloud infrastructure.",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Bootstrap"],
    githubUrl: "https://github.com/WaqarMoid/ACA253",
  },
];

export const skillsData = {
  languages: ["Python", "C", "C++", "Java", "SQL"],
  mlAndLibraries: [
    "PyTorch",
    "TensorFlow",
    "Scikit-Learn",
    "NumPy",
    "Pandas",
    "OpenCV",
    "Matplotlib",
    "Seaborn",
    "TextBlob",
    "BioPython",
    "Talib",
    "VTK",
  ],
  toolsAndSystems: [
    "PostgreSQL",
    "Langchain",
    "Docker",
    "ChromaDB",
    "GitHub",
    "Vercel",
    "FastAPI",
    "PowerBI",
    "Tableau",
    "LaTeX",
    "Paraview",
    "Google Colab",
  ],
  coursework: [
    "Big Data Visual Analytics",
    "Bioinformatics & Computational Biology",
    "Applied Probability & Statistics",
    "Linear Algebra & Differential Equations",
    "Global Value Chains",
    "Development Economics",
    "Marketing Management",
    "Neurobiology",
    "Design for Biosecurity",
    "Political Economy of Climate Change",
  ],
};

export const responsibilities: Responsibility[] = [
  {
    role: "Organiser, Inter-IIT Cultural Meet 8.0",
    organization: "IIT Kanpur",
    period: "Aug '25 - Dec '25",
    points: [
      "Led a 20+ member team to organise the Quiz Cup at Inter-IIT Cult Meet 8.0, catering to 4,000+ participants across 23 IITs.",
      "Orchestrated 7 flagship quizzes featuring 100+ competing teams and 400+ quizzers.",
      "Managed an allocated budget of ₹3 Lakhs+ and hosted 5 renowned Quizmasters.",
    ],
  },
  {
    role: "Events Secretary, Media & Cultural Council",
    organization: "IIT Kanpur",
    period: "June '24 - April '25",
    points: [
      "Secured brand sponsorships and onboarded vendor stalls for flagship events like Treasure Hunts and Cultural Nexus.",
      "Part of the core organizing teams for Alfaaz (Literary Fest) and Cultural Extravaganza.",
    ],
  },
  {
    role: "Secretary, Quiz Club",
    organization: "IIT Kanpur",
    period: "April '24 - March '25",
    points: [
      "Represented IIT Kanpur at premier inter-collegiate competitions including Inter-IIT and Nihilanth (Inter-IIT-IIM Quiz Fest).",
      "Organized regular open quizzes and campus tournaments.",
    ],
  },
  {
    role: "Academic Mentor",
    organization: "Institute Counselling Service, IIT Kanpur",
    period: "July '24 - March '25",
    points: [
      "Conducted one-to-one English Communication classes for first-year undergraduate students schooled in vernacular languages.",
    ],
  },
  {
    role: "Secretary, BioSoc",
    organization: "IIT Kanpur",
    period: "July '24 - March '25",
    points: [
      "Built a comprehensive database of over 100 Biotech and Pharmaceutical companies, contacting HR teams for campus placements.",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    title: "National Champion — IconIQ Quizverse",
    detail: "Secured ₹11 Lakhs+ prize money across competitive stages hosted by the Shiv Nadar Foundation, outperforming 1,000+ participants from 430+ colleges.",
    tag: "National Winner",
  },
  {
    title: "Bronze Medals — Inter-IIT Cultural Meet 6.0 & 8.0",
    detail: "Won Bronze Medal in General Quiz (Cult Meet 6.0) and Sports Quiz (Cult Meet 8.0) competing against teams from across 23 IITs.",
    tag: "Inter-IIT",
  },
  {
    title: "Bithoor Mahotsav Quiz & India Quiz",
    detail: "Secured 3rd place in Bithoor Mahotsav Quiz (UP Ministry of Culture, ₹15k prize) and 2nd in India Quiz (UP Tourism).",
    tag: "State Level",
  },
  {
    title: "1st Place — Kolkata International Quiz Festival",
    detail: "Won 1st place at the Kolkata International Quiz Festival School Quiz and Alipore Zoo Festival Quiz beating 300+ participants.",
    tag: "1st Place",
  },
  {
    title: "1st Position — Fresher's Case Study Competition",
    detail: "Secured 1st position in the case study competition organized by the IITK Consulting Group.",
    tag: "Consulting",
  },
];
