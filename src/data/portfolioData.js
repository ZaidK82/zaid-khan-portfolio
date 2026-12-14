export const profile = {
  name: 'Zaid Khan',
  initials: 'ZK',
  headline: 'AI & Full-Stack Developer',
  subheadline:
    'Building practical business applications and AI-powered systems using Python, FastAPI, React, TypeScript, and machine learning.',
  location: 'Mumbai, Maharashtra, India',
  email: 'zaidkhansl4782@gmail.com',
  github: 'https://github.com/ZaidK82',
  linkedin: 'https://www.linkedin.com/in/zaidkhan82',
  availability: 'Open to Software Developer, Full-Stack & Applied AI Roles',
  resume: {
    label: 'Download Resume',
    file: '/resumes/Zaid_Khan_Resume.pdf',
    filename: 'Zaid_Khan_Resume.pdf',
  },
  highlights: [
    { label: 'B.E. CGPA', value: '8.66 / 10', detail: 'Top 3 in AI & DS Dept.' },
    { label: 'Publication', value: 'Springer LNNS', detail: 'Accepted Paper' },
    { label: 'Data Scale', value: '255,442', detail: 'Records Across 662 Districts' },
    { label: 'Backend Tests', value: '63 Passing', detail: 'MarketPulse Test Suite' },
  ],
};

export const projects = [
  {
    id: 'billing-software',
    order: '01',
    title: 'Business Billing & Inventory Management System',
    shortTitle: 'Billing Software',
    subtitle: 'Full-Stack Invoicing, Inventory & Financial Reporting Platform',
    category: ['Backend & Full-Stack'],
    badge: 'Currently Used in Business Workflow',
    previewType: 'billing',
    github: null,
    repoStatus: 'Private Business Repository (In Active Workflow)',
    summary:
      'Production business software actively used to manage customers, product catalogs, customizable PDF invoices, stock movements, and profitability reporting.',
    metrics: [
      { label: 'DB Migrations', value: '20 Alembic' },
      { label: 'Report Modules', value: '4 Analytics' },
      { label: 'Auth Layer', value: 'Supabase JWT' },
    ],
    tech: [
      'React',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Supabase Auth',
      'Tailwind CSS',
    ],
    modalDetails: {
      problemStatement:
        'Manual invoicing and spreadsheet inventory tracking caused pricing discrepancies, slow PDF bill preparation, and limited visibility into customer balances, stock movements, and item-level profit margins.',
      technicalArchitecture:
        'React + TypeScript SPA communicating with a FastAPI REST backend backed by PostgreSQL, SQLAlchemy ORM, and 20 versioned Alembic migrations. Authenticated via Supabase JWT verification, with dedicated backend services for PDF invoice rendering, Excel/PDF product catalog imports, inventory ledger movements, and financial analytics.',
      implementationDecisions: [
        'Stored purchase-price, selling-unit, and customer snapshots on each invoice line item so historical invoices and profit reports remain accurate even when catalog prices change.',
        'Built customizable invoice column configurations, GSTIN/Udyam business profile fields, and plain-text invoice parsing to speed up daily billing entry.',
        'Added Excel and PDF product import pipelines alongside movement-tracked inventory updates and targeted PostgreSQL performance indexes.',
      ],
      resultsAndTesting:
        'Actively adopted in an ongoing business workflow with verified responsive UI refinements (Dashboard, BillEditor, BillPreview, BillHistory, and 4 reporting views: Sales, Inventory, Profitability, and Customer reports) using sanitized sample records in public previews.',
    },
  },
  {
    id: 'marketpulse',
    order: '02',
    title: 'MarketPulse',
    shortTitle: 'MarketPulse',
    subtitle: 'Full-Stack Stock Watchlist & Automated Alert System',
    category: ['Backend & Full-Stack'],
    badge: 'Full-Stack Engineering',
    previewType: 'marketpulse',
    github: 'https://github.com/ZaidK82/MARKETPULSE',
    repoStatus: 'Public GitHub Repository',
    summary:
      'Full-stack stock monitoring platform combining FastAPI, SQLAlchemy, yfinance technical indicators, APScheduler background scans, and Discord webhook alerts.',
    metrics: [
      { label: 'Backend Tests', value: '63 Passing' },
      { label: 'Indicators', value: 'SMA · EMA · RSI · MACD' },
      { label: 'Automation', value: 'APScheduler + Cron' },
    ],
    tech: [
      'FastAPI',
      'React',
      'SQLite',
      'SQLAlchemy',
      'yfinance',
      'APScheduler',
      'Discord Webhooks',
      'GitHub Actions',
    ],
    modalDetails: {
      problemStatement:
        'Retail investors tracking multiple tickers across technical indicators need automated, rule-based price and indicator alerts without noisy duplicate notifications.',
      technicalArchitecture:
        'Layered FastAPI backend with SQLAlchemy + SQLite persistence, yfinance market data ingestion, a rule evaluation engine computing SMA, EMA, RSI, and MACD indicators, APScheduler / GitHub Actions cron execution, Discord webhook delivery logs, and a React + Tailwind dashboard.',
      implementationDecisions: [
        'Designed configurable alert rules supporting close price and technical indicators with standard comparison operators (>, >=, <, <=, ==, !=).',
        'Implemented duplicate-alert cooldown windows so sustained threshold breaches do not spam Discord channels.',
        'Added scheduler status controls, manual scan triggers, notification delivery logs, and manual Discord resend support.',
      ],
      resultsAndTesting:
        'Validated end-to-end backend alert rules, cooldowns, database operations, and API endpoints with 63 passing backend tests and comprehensive setup documentation.',
    },
  },
  {
    id: 'agrochain',
    order: '03',
    title: 'AgroChain',
    shortTitle: 'AgroChain',
    subtitle: 'Multi-Modal Agricultural Intelligence Framework',
    category: ['AI / ML', 'Research'],
    badge: 'Springer LNNS Accepted',
    previewType: 'agrochain',
    github: 'https://github.com/ZaidK82/Agrochain',
    repoStatus: 'Public GitHub Repository',
    summary:
      'National-scale agricultural intelligence platform integrating ML yield forecasting, computer vision crop-disease & soil classification, FAISS RAG advisory, and Web3 verification.',
    metrics: [
      { label: 'Yield Model R²', value: 'Up to 0.8903' },
      { label: 'Disease / Soil', value: '97.5% / 96.1%' },
      { label: 'Dataset Scale', value: '255,442 rows' },
    ],
    tech: [
      'Python',
      'LightGBM',
      'XGBoost',
      'CatBoost',
      'Computer Vision',
      'RAG',
      'FAISS',
      'Web3.py',
    ],
    modalDetails: {
      problemStatement:
        'Fragmented agricultural datasets, isolated crop models, and unverified advisory records limit reliable district-level yield prediction and actionable farmer guidance.',
      technicalArchitecture:
        'Multi-modal pipeline combining a harmonized 255,442-record tabular dataset (662 districts, 61 crops from DES, IMD, NASA POWER, SoilGrids, and ICRISAT), hybrid yield routing across LightGBM/XGBoost/CatBoost/Random Forest, computer vision classifiers for leaf disease and soil type, a FAISS-indexed RAG advisory module, and SHA-256 + Web3.py smart-contract verification.',
      implementationDecisions: [
        'Engineered a hybrid routing layer that dynamically selects between unified national models and crop-specific estimators based on crop coverage and accuracy.',
        'Grounded advisory generation in retrieved agronomic documents via FAISS vector search to reduce unsupported recommendations.',
        'Anchored SHA-256 hashes of advisory and prediction outputs via Web3.py smart contracts for tamper-evident auditability.',
      ],
      resultsAndTesting:
        'Evaluated across 662 districts and 61 crops with yield forecasting R² up to 0.8903, crop-disease classification accuracy of 97.5%, and soil classification accuracy of 96.1%. Research paper accepted for publication in Springer LNNS and presented at MAiTRI 2026, ICCIET 2026, and Electrowiz 2026.',
    },
  },
  {
    id: 'vaeface',
    order: '04',
    title: 'VAEFace Studio',
    shortTitle: 'VAEFace Studio',
    subtitle: 'Full-Stack Variational Autoencoder Face Generator',
    category: ['AI / ML', 'Backend & Full-Stack'],
    badge: 'Generative AI',
    previewType: 'vaeface',
    github: 'https://github.com/ZaidK82/VAE-face-generator',
    repoStatus: 'Public GitHub Repository',
    summary:
      'Full-stack generative AI web app serving a PyTorch Variational Autoencoder trained on 50K CelebA images with an interactive React studio for 128D latent-space exploration.',
    metrics: [
      { label: 'Training Data', value: '50K CelebA' },
      { label: 'Latent Vector', value: '128-Dim' },
      { label: 'API Stack', value: 'PyTorch + FastAPI' },
    ],
    tech: ['PyTorch', 'FastAPI', 'React', 'REST APIs', 'Python'],
    modalDetails: {
      problemStatement:
        'Deep generative models are often trapped in offline notebooks, making it difficult to inspect latent-space continuity, interpolations, and batch outputs interactively.',
      technicalArchitecture:
        'PyTorch convolutional Variational Autoencoder (128-dimensional latent space) wrapped in a FastAPI inference service exposing generation, decoding, interpolation, metadata, and health endpoints, paired with an interactive React frontend.',
      implementationDecisions: [
        'Exposed dedicated REST endpoints for random sampling, explicit latent-vector decoding, batch synthesis, linear latent-space interpolation, and model health/metadata inspection.',
        'Separated model inference lifecycle and tensor decoding cleanly inside FastAPI so the React UI can smoothly traverse latent directions without page reloads.',
      ],
      resultsAndTesting:
        'Trained on 50,000 CelebA face images and verified across single-sample, batch generation, and smooth two-point latent interpolation flows in the React studio.',
    },
  },
];

export const additionalProjects = [
  {
    title: 'Fitness Studio Booking API',
    summary:
      'Layered FastAPI + SQLAlchemy + SQLite REST API with JWT authentication, Argon2 password hashing, Asia/Kolkata timezone scheduling, and transactional slot booking.',
    highlight: '138 passing tests (~98% coverage)',
    tech: ['FastAPI', 'SQLAlchemy', 'SQLite', 'JWT', 'Argon2', 'Pytest'],
  },
  {
    title: 'AI Security Testing Lab',
    summary:
      'OWASP LLM & Agentic AI security proof of concept evaluating 10 risk categories (30 attack prompts), deterministic tool authorization, MCP client/server controls, and a Streamlit dashboard.',
    highlight: 'OWASP LLM & ASI POC + Pytest suite',
    tech: ['Python', 'Streamlit', 'MCP', 'Gemini / Claude APIs', 'Pytest'],
  },
];

export const skillCategories = [
  {
    title: 'Languages',
    icon: 'Code2',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
  },
  {
    title: 'Frontend',
    icon: 'Layout',
    skills: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    icon: 'Server',
    skills: ['FastAPI', 'Flask', 'REST APIs', 'SQLAlchemy', 'Pydantic'],
  },
  {
    title: 'AI / ML',
    icon: 'BrainCircuit',
    skills: [
      'PyTorch',
      'Scikit-learn',
      'LightGBM',
      'XGBoost',
      'CatBoost',
      'Computer Vision',
    ],
  },
  {
    title: 'LLM & Retrieval',
    icon: 'Sparkles',
    skills: ['RAG', 'FAISS', 'Embeddings'],
  },
  {
    title: 'Database & Tools',
    icon: 'Database',
    skills: [
      'PostgreSQL',
      'SQLite',
      'Supabase Auth',
      'Firebase',
      'Alembic',
      'Git',
      'Docker',
      'Postman',
    ],
  },
];

export const publicationsAndAchievements = [
  {
    type: 'Journal / Proceedings Publication',
    title:
      'AgroChain: A Multi-Modal Agricultural Intelligence Framework Integrating Machine Learning, Computer Vision, and Blockchain-Based Verification',
    venue: 'Springer Lecture Notes in Networks and Systems (LNNS)',
    status: 'Accepted for Publication',
    description:
      'Research paper accepted for publication in Springer Lecture Notes in Networks and Systems (LNNS). Publication link and DOI will be added once proceedings are published.',
  },
  {
    type: 'Conference Presentations',
    title: 'MAiTRI 2026 & ICCIET 2026 Research Presentations',
    venue:
      'NERIST, Arunachal Pradesh (MAiTRI 2026) & Mohan Babu University with CRC Press, Taylor & Francis Group (ICCIET 2026)',
    status: 'Presented',
    description:
      'Presented the AgroChain architecture, 662-district dataset engineering, and experimental evaluation results to academic and industry panels.',
  },
  {
    type: 'National Competition',
    title: 'Electrowiz 2026 — National-Level Project Presentation Competition',
    venue: 'Organized by IETE-DMCE',
    status: 'Presenter',
    description:
      'Showcased AgroChain at the national-level engineering project presentation competition organized by IETE-DMCE.',
  },
  {
    type: 'Academic Distinction',
    title: 'Top 3 Rank in AI & Data Science Department',
    venue: 'New Horizon Institute of Technology and Management, University of Mumbai',
    status: '8.66 / 10 CGPA',
    description:
      'Ranked among the Top 3 students in the AI & Data Science department based on academic performance across the B.E. program (2022–2026).',
  },
];

export const experience = [
  {
    role: 'Data Analyst Intern',
    organization: 'InAmigos Foundation',
    period: '6 June 2026 – 19 June 2026',
    bullets: [
      'Analyzed NGO-related datasets including organization counts and initiatives, identifying areas for improvement via data-oriented research.',
    ],
  },
];

export const education = [
  {
    degree: 'B.E. in Artificial Intelligence & Data Science',
    institution: 'New Horizon Institute of Technology and Management, University of Mumbai',
    period: '2022 – 2026',
    score: 'CGPA: 8.66 / 10 (Graduated)',
    note: 'Top 3 in AI & Data Science department',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: "Lord's Universal College of Commerce and Science",
    period: '2020 – 2022',
    score: '80.17%',
    note: null,
  },
];

export const certifications = [
  { title: 'Full Stack Development', issuer: '100xDevs' },
  { title: 'IBM Information Technology Fundamentals', issuer: 'IBM' },
  { title: 'AWS Cloud Computing Workshop', issuer: 'NHITM' },
];
