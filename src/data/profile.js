export const PROFILE = {
  name: 'Elamathy E',
  shortBrand: 'Elamathy',
  rolePrimary: 'AI/ML Engineer',
  roleSecondary: 'Data Science & Analytics',
  heroRoles: ['Aspiring AI/ML Engineer', 'Data Science'],
  locationShort: 'Located in Tamil Nadu, India',
  locationFull: 'Tamil Nadu, India',
  availability: 'Open to relocation',
  email: 'elamathy.el@gmail.com',
  phone: '',
  phoneRaw: '',
  portrait: '/assets/elamathy-portrait.jpg',
  resumeUrl: '/assets/Elamathy_E_Resume.pdf',
  edition: '2026 © Edition',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/elamathy-elanchezhian-796972322/',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Elamathyy',
    },
    {
      label: 'Email',
      href: 'mailto:elamathy.el@gmail.com',
    },
  ],
  headline: 'Building practical AI and analytics that solve real-world problems.',
  summary:
    'Final-year B.Tech Artificial Intelligence and Data Science student with hands-on experience in machine learning, NLP, data analytics and application development. Built end-to-end projects in complaint classification, demand forecasting, retail analytics and regulatory document retrieval.',
  aboutHeroHeadline: 'Helping teams turn complex data into intelligent products',
  aboutSubtext:
    'I combine machine learning modeling, NLP pipelines, data storytelling, and clean front-end engineering to deliver measurable, end-to-end systems. Currently seeking an entry-level AI/ML Engineer or Data Science role.',
  services: [
    {
      number: '01',
      title: 'Machine Learning & NLP',
      description:
        'Developing classification, forecasting, and retrieval pipelines using scikit-learn, LightGBM, Ridge/Logistic Regression, TF-IDF, and MiniLM embeddings — backed by rigorous model evaluation.',
    },
    {
      number: '02',
      title: 'Data Analytics & BI',
      description:
        'Transforming raw operational and retail datasets into decision-ready insights with Python, SQL, Pandas, NumPy, Excel, Power BI, and Matplotlib dashboards.',
    },
    {
      number: '03',
      title: 'Applied AI & Full-Stack',
      description:
        'Deploying interactive, explainable AI applications end-to-end — integrating FastAPI, ONNX, application backends with crisp React, Streamlit, and JavaScript interfaces.',
    },
  ],
  projects: [
    {
      id: 'rulecheck',
      title: 'RuleCheck',
      subtitle: 'RBI Digital Lending Research Assistant',
      category: 'Retrieval-Augmented Generation',
      filterTag: 'AI & NLP',
      year: '2026',
      roleLabel: 'Local RAG, Retrieval & FastAPI',
      cardMeta: 'Python · RAG · pgvector',
      summary: 'A local research assistant that retrieves entity-specific RBI credit directions and presents answers with quoted source evidence.',
      theme: 'violet',
      gradient: 'linear-gradient(135deg, #211c43 0%, #443878 55%, #7560ba 100%)',
      highlights: [
        'Built a local retrieval pipeline using BM25, BGE embeddings, pgvector and a MiniLM reranker, with commercial bank and NBFC source filters.',
        'Integrated Ollama and FastAPI to generate answers with source quotations and checks, including a verbatim-passage fallback.',
        'Created 100 draft evaluation questions and tests for retrieval, refusals and prompt injection. Labels and citation accuracy still need independent review.',
      ],
      metrics: [
        { value: '2', label: 'RBI directions' },
        { value: '100', label: 'Draft questions' },
        { value: '15', label: 'Injection checks' },
      ],
      tech: ['Python', 'FastAPI', 'Ollama', 'PostgreSQL', 'pgvector', 'BM25', 'MiniLM'],
      links: [
        { label: 'Interactive search', href: 'https://rulecheck-elamathy.netlify.app/search.html', primary: true },
        { label: 'Recorded demo', href: 'https://rulecheck-elamathy.netlify.app/' },
        { label: 'GitHub', href: 'https://github.com/Elamathyy/RuleCheck' },
      ],
    },
    {
      id: 'complaintiq',
      preview: '/assets/preview-complaintiq.jpg',
      title: 'ComplaintIQ',
      subtitle: 'NLP Complaint Analytics',
      category: 'NLP & Analytics',
      filterTag: 'AI & NLP',
      year: '2026',
      roleLabel: 'NLP, Machine Learning & FastAPI',
      cardMeta: 'Python · TF-IDF · MiniLM',
      summary:
        'Complaint classification, similar-case retrieval, and interactive analytics dashboard built on 99,625 consumer complaint records.',
      theme: 'cobalt',
      gradient: 'linear-gradient(135deg, #1b2848 0%, #2d448f 55%, #455ce9 100%)',
      highlights: [
        'Developed a complaint classification system on 99,625 consumer complaint records, achieving 82.48% accuracy and 0.729 macro F1 on 19,936 later complaints.',
        'Implemented similar-case retrieval using MiniLM and TF-IDF, with complaint summarization and an interactive analytics dashboard.',
      ],
      metrics: [
        { value: '82.48%', label: 'Accuracy' },
        { value: '0.729', label: 'Macro F1' },
        { value: '99,625', label: 'Records' },
      ],
      tech: ['Python', 'NLP', 'TF-IDF', 'MiniLM', 'FastAPI', 'SQL'],
      links: [
        { label: 'Analytics Demo', href: 'https://complaintiq-elamathy-demo.netlify.app/', primary: true },
        { label: 'Backend API', href: 'https://complaintiq-elamathy.onrender.com/docs' },
        { label: 'GitHub', href: 'https://github.com/Elamathyy/complaintiq' },
      ],
    },
    {
      id: 'intelliops',
      preview: '/assets/preview-intelliops.jpg',
      title: 'IntelliOps',
      subtitle: 'Demand Forecasting & Retail Sales Analytics',
      category: 'Forecasting & Analytics',
      filterTag: 'Forecasting',
      year: '2026',
      roleLabel: 'Forecasting, LightGBM & Web Dashboard',
      cardMeta: 'Python · scikit-learn · FastAPI',
      summary:
        'Interactive forecasting workspace comparing Ridge Regression and LightGBM across weekly demand and daily UK retail sales.',
      theme: 'emerald',
      gradient: 'linear-gradient(135deg, #122624 0%, #1c4d45 55%, #2e7b6b 100%)',
      highlights: [
        'Compared forecasting models across 52 weekly bike-demand forecasts, reducing mean absolute error by 17% over the previous-week baseline using Ridge Regression.',
        'Analyzed UK retail sales data across 182 evaluation days, achieving a 2.9% reduction in daily forecasting error over the previous-week baseline.',
        'Built an interactive dashboard with CSV upload, forecasting, product-level analysis and downloadable results.',
      ],
      metrics: [
        { value: '-17%', label: 'Weekly MAE' },
        { value: '-2.9%', label: 'Daily Error' },
        { value: '182', label: 'Eval Days' },
      ],
      tech: ['Python', 'scikit-learn', 'LightGBM', 'FastAPI', 'SQLite', 'JavaScript'],
      links: [
        { label: 'Interactive Demo', href: 'https://intelliops-elamathy-demo.netlify.app/', primary: true },
        { label: 'Backend API', href: 'https://intelliops-elamathy.onrender.com/docs' },
        {
          label: 'Retail Results CSV',
          href: 'https://github.com/Elamathyy/intelliops/blob/main/retail-results.csv',
        },
        { label: 'GitHub', href: 'https://github.com/Elamathyy/intelliops' },
      ],
    },
    {
      id: 'retail',
      preview: '/assets/preview-retail.jpg',
      title: 'Online Retail Sales',
      subtitle: 'Interactive Retail Sales Analytics',
      category: 'Data Analytics',
      filterTag: 'Analytics',
      year: '2025',
      roleLabel: 'Retail Analytics & Dashboard',
      cardMeta: 'Retail · Data Analytics',
      summary: 'An interactive retail dashboard for exploring sales performance by country and month, developed from my Preludesys internship work.',
      theme: 'emerald',
      highlights: [
        'Built a dashboard to explore sales by country and month.',
        'Presented sales, invoice and unit totals alongside interactive visualizations.',
      ],
      metrics: [],
      tech: ['Data Analytics', 'Dashboard', 'Retail'],
      links: [
        { label: 'Live Demo', href: 'https://elamathy-retail-analytics.netlify.app/', primary: true },
        { label: 'Results on GitHub', href: 'https://github.com/Elamathyy/intelliops/blob/main/retail-results.csv' },
      ],
    },
    {
      id: 'certscope',
      title: 'CertScope',
      subtitle: 'Explainable AI Document Screening',
      category: 'Computer Vision & XAI',
      filterTag: 'Computer Vision',
      year: '2026',
      roleLabel: 'Vision Transformer, OCR & Explainable AI',
      cardMeta: 'Python · ViT · ONNX · OCR',
      summary:
        'Local document-screening prototype combining Vision Transformer features, OCR, and layout comparison with explainable anomaly highlights.',
      theme: 'violet',
      gradient: 'linear-gradient(135deg, #1e182e 0%, #3a2d5c 55%, #5b4891 100%)',
      highlights: [
        'Built a local document-screening prototype using Vision Transformer features, OCR and layout comparison to flag unusual certificate patterns.',
        'Developed an explainable interface showing anomaly scores, visual highlights and contributing signals for manual review.',
      ],
      metrics: [
        { value: 'ViT', label: 'Feature Extractor' },
        { value: 'ONNX', label: 'Local Inference' },
        { value: 'XAI', label: 'Visual Signals' },
      ],
      tech: ['Python', 'Vision Transformer', 'ONNX', 'OCR', 'Computer Vision'],
      links: [
        { label: 'Visual Demo', href: 'https://certscope-demo.onrender.com/', primary: true },
        {
          label: 'Explainable AI Demo',
          href: 'https://certscope-demo.onrender.com/#explanation',
        },
        { label: 'GitHub', href: 'https://github.com/Elamathyy/CertScope' },
      ],
    },
  ],
  experience: [
    {
      role: 'Front-End Developer Intern',
      company: 'AdroIT Technologies, Chennai',
      period: 'Mar 2026 – Apr 2026',
      points: [
        'Developed dashboard components for an IBM Cognos Analytics project.',
        'Tested and refined UI components to improve usability.',
      ],
    },
    {
      role: 'Winter Training Intern',
      company: 'India Space Lab',
      period: 'Feb 2026 – Mar 2026',
      points: [
        'Completed practical training in programming and project-based application development.',
      ],
    },
    {
      role: 'Data Analyst Intern',
      company: 'Preludesys India Pvt. Ltd., Chennai',
      period: 'Jun 2025 – Jul 2025',
      points: [
        'Cleaned and analyzed datasets using Python and Excel.',
        'Prepared visual reports to support business analysis and reporting.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech – Artificial Intelligence and Data Science',
      institution: 'SRM Madurai College for Engineering and Technology, Madurai',
      period: '2023 – 2027 (Expected)',
    },
  ],
  certifications: [
    {
      title: 'Python for Data Science',
      issuer: 'SRM Institute of Science and Technology',
    },
    {
      title: 'Data Science Tools for AI Applications',
      issuer: 'SRM Institute of Science and Technology',
    },
  ],
  achievements: [
    {
      title: 'First Prize – Bot Velocity',
      detail: 'NPR College of Engineering and Technology',
      href: 'https://lnkd.in/p/g9cpYcye',
    },
    {
      title: 'Participant, IAM Campus Hackathon 2026',
      detail: 'Smart Agriculture and Rural Innovation',
      href: 'https://lnkd.in/p/gwe7ZTa9',
    },
  ],
  skillGroups: [
    {
      category: 'Languages',
      items: ['Python', 'SQL', 'Java', 'JavaScript', 'TypeScript'],
    },
    {
      category: 'Machine Learning',
      items: [
        'scikit-learn',
        'LightGBM',
        'Ridge Regression',
        'Logistic Regression',
        'Model Evaluation',
      ],
    },
    {
      category: 'AI & NLP',
      items: ['TF-IDF', 'MiniLM', 'Vision Transformers', 'OCR', 'ONNX'],
    },
    {
      category: 'Data Analytics',
      items: ['Pandas', 'NumPy', 'Excel', 'Power BI', 'Matplotlib'],
    },
    {
      category: 'Development',
      items: ['FastAPI', 'Streamlit', 'React', 'SQLite', 'MySQL', 'Git', 'GitHub'],
    },
  ],
  coreSkills: [
    'Python',
    'SQL',
    'scikit-learn',
    'LightGBM',
    'TF-IDF & MiniLM',
    'Vision Transformers',
    'FastAPI',
    'Power BI',
    'React',
    'ONNX & OCR',
  ],
};
