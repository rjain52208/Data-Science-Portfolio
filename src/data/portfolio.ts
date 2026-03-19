import { Briefcase, LineChart, ShieldCheck, Sparkles } from "lucide-react";

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email";
};

export type NavItem = {
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type ExperienceItem = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  tags: string[];
};

export type ProjectMetric = {
  label: string;
  value: string;
  note?: string;
};

export type ProjectCaseStudySection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type Project = {
  key: "fraud-risk" | "semantic-resume";
  title: string;
  subtitle: string;
  dateRange: string;
  githubUrl: string;
  liveUrl?: string;
  tags: string[];
  summaryBullets: string[];
  metrics: ProjectMetric[];
  caseStudy: ProjectCaseStudySection[];
  visuals: {
    kind: "repo-assets" | "placeholder";
    images: Array<{
      src: string;
      alt: string;
      caption?: string;
    }>;
  };
};

export type EducationItem = {
  school: string;
  program: string;
  location: string;
  startOrGrad: string;
  details: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  note: string;
  image?: {
    src: string;
    alt: string;
  };
};

export const portfolio = {
  seo: {
    title: "Riddhi Jain | Data Science Portfolio",
    description:
      "Recruiter-ready data science portfolio featuring applied ML, analytics engineering, and deployable systems across fraud risk, semantic search, and reporting automation.",
    url: "https://example.com",
  },
  personal: {
    name: "Riddhi Jain",
    headline: "Data Scientist | Machine Learning | SQL | Python | FastAPI",
    intro:
      "I build reproducible ML and analytics systems end-to-end—from leakage-safe feature engineering and evaluation to explainable decision support and deployment-ready APIs. I’m currently pursuing an M.S. in Computer Science at Binghamton University and enjoy shipping work that’s measurable, reviewable, and operational.",
    location: "New York, NY",
    email: "rjain5@binghamton.edu",
    phone: "+1 (607) 235-6378",
    github: "https://github.com/rjain52208",
    linkedin: "https://linkedin.com/in/riddhijain2208",
    resumeHref: "/resume.pdf",
    social: [
      { label: "GitHub", href: "https://github.com/rjain52208", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com/in/riddhijain2208", icon: "linkedin" },
      { label: "Email", href: "mailto:rjain5@binghamton.edu", icon: "email" },
    ] satisfies SocialLink[],
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  about: {
    title: "About",
    summary:
      "I focus on applied machine learning and analytics workflows that stand up in real operations: clean data contracts, leakage-safe splits, transparent evaluation, and fast explanations that help people make decisions. My work spans Python + SQL feature pipelines, PR-AUC and retrieval metrics, dashboards for stakeholders, and API-first delivery (FastAPI, Docker, MLflow).",
    highlights: [
      {
        title: "ML Modeling & Evaluation",
        icon: LineChart,
        body: "Cross-validation, imbalanced modeling, operating-point decisions, and metrics like PR-AUC, Recall@K, MRR, and nDCG@5.",
      },
      {
        title: "Data Pipelines & Feature Engineering",
        icon: Sparkles,
        body: "Leakage-safe behavioral features with SQL CTEs/window functions, reproducible Python pipelines, and validation checks.",
      },
      {
        title: "Explainability & Decision Support",
        icon: ShieldCheck,
        body: "SHAP reason codes, reviewer-ready exports, and dashboards that reduce investigation time and stakeholder churn.",
      },
      {
        title: "API Deployment & Experiment Tracking",
        icon: Briefcase,
        body: "FastAPI services, Dockerized runs, MLflow tracking, and clean interfaces to ship models and retrieval systems.",
      },
    ],
  },
  skills: [
    {
      title: "ML & Modeling",
      items: [
        "XGBoost",
        "Logistic Regression",
        "Decision Trees",
        "SHAP",
        "Imbalanced modeling",
        "Feature engineering",
        "Cross-validation",
        "PR-AUC",
        "Recall@K",
        "A/B testing",
        "Hypothesis testing",
        "LLM integration (embedding pipelines, semantic search, sentence-transformers)",
      ],
    },
    {
      title: "Languages & Data Tools",
      items: [
        "Python (Pandas, NumPy, scikit-learn)",
        "SQL (PostgreSQL, MySQL — CTEs, window functions, joins)",
        "R",
        "Git",
      ],
    },
    {
      title: "MLOps & Infrastructure",
      items: ["MLflow", "FastAPI", "Docker", "sentence-transformers", "FAISS", "Databricks", "AWS", "Azure"],
    },
    {
      title: "Visualization",
      items: ["Tableau", "Power BI (DAX, Power Query)", "Streamlit"],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      company: "Global Health Impact",
      title: "Data Analyst",
      location: "Binghamton, NY",
      start: "Sep 2025",
      end: "Present",
      bullets: [
        "Engineered a Python + Databricks ETL pipeline to normalize WHO Excel/CSV schemas across 7 programs, cutting dataset preparation time by 55% and enabling year-over-year comparisons.",
        "Automated 200+ field-level validation checks (missingness, range, duplicates) to lift data accuracy from ~87% to 99%+ across 220 records and reclaim 10–20 analyst hours per reporting cycle.",
        "Delivered DALY, coverage, and efficacy tables with a versioned change log, reducing stakeholder clarification follow-ups by 35% and compressing reporting turnaround from 3 days to 2.",
      ],
      tags: ["Python", "Databricks", "ETL", "Data quality", "Reporting"],
    },
    {
      company: "Imentus Technologies Pvt. Ltd",
      title: "Data Scientist",
      location: "Indore, India",
      start: "Feb 2023",
      end: "Dec 2024",
      bullets: [
        "Delivered 50K+ clean feature rows/month by building a production intraday store from 5-minute API feeds with Pandas deduplication and a 15-column schema, replacing a fragile manual spreadsheet process.",
        "Improved short-window outcome prediction by engineering lag and rolling-window features across 2 asset classes and benchmarking regression vs decision-tree baselines, cutting the worst-case error tier by 12% where baseline errors were largest.",
        "Slashed client model-update turnaround from 2 days to 1 by implementing automated batch scoring, retraining triggers, and a self-serve evaluation report, eliminating 50% of manual re-check cycles.",
      ],
      tags: ["Python", "Pandas", "Feature engineering", "Model evaluation", "Automation"],
    },
    {
      company: "Binghamton University School of Computing",
      title: "Graduate Assistant",
      location: "Binghamton, NY",
      start: "Aug 2025",
      end: "Dec 2025",
      bullets: [
        "Rebuilt operational Power BI dashboards using DAX measures and Power Query transforms, cutting weekly manual tracking from 2 hours to 30 minutes (75% reduction).",
        "Standardized and automated participation/inventory trackers in Excel, reducing recurring data mismatches by 25% and improving handoff reliability for staff and student teams.",
      ],
      tags: ["Power BI", "DAX", "Power Query", "Dashboards", "Excel automation"],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      key: "fraud-risk",
      title: "Fraud Risk Detection & Explainability Engine",
      subtitle: "Leakage-safe fraud ranking, fixed-recall thresholding, and SHAP reason codes built for analyst workflows.",
      dateRange: "Apr 2025 – Nov 2025",
      githubUrl: "https://github.com/rjain52208/Fraud-Risk-Detection",
      tags: ["SQL", "PostgreSQL", "Python", "XGBoost", "SHAP", "MLflow", "FastAPI", "Streamlit", "Tableau/Power BI"],
      summaryBullets: [
        "Scaled an end-to-end fraud pipeline to ~1.2M records (simulated from real fraud patterns) with 45+ leakage-safe behavioral features using SQL CTEs, window functions, and time-based splits.",
        "Improved test PR-AUC from 0.343 → 0.495 and cut false positives by 19.4% at a fixed 0.80 recall operating point using tuned XGBoost and deliberate threshold selection.",
        "Reduced investigation time from 3.00 → 2.33 minutes per case by operationalizing SHAP explanations into reviewer-friendly reason codes and dashboard exports.",
      ],
      metrics: [
        { label: "Records", value: "~1.2M" },
        { label: "Features", value: "45+" },
        { label: "PR-AUC (test)", value: "0.343 → 0.495" },
        { label: "False positives", value: "−19.4%", note: "at 0.80 recall target" },
        { label: "Investigation time", value: "3.00 → 2.33 min/case" },
      ],
      caseStudy: [
        {
          title: "Overview",
          body:
            "An end-to-end fraud workflow designed like a real risk team: generate a realistic relational payments dataset, engineer leakage-safe features, train and compare models, tune an operating threshold at a fixed recall target, and publish a reviewer-ready dashboard with SHAP-driven reason codes.",
        },
        {
          title: "Problem",
          body:
            "Fraud is rare and costly to miss, but false positives are operationally expensive—too many alerts overwhelm reviewers. The goal is to improve ranking quality (PR-AUC) and reduce false positives at a fixed recall requirement.",
        },
        {
          title: "Data & Feature Engineering",
          body:
            "Built a relational dataset (customers, accounts, devices, merchants, logins, chargebacks, alerts) and engineered 45+ behavioral features with SQL joins, CTEs, window functions, and pandas feature transforms.",
          bullets: ["Velocity and amount deviation signals", "Novelty, declines, logins, and chargeback patterns", "Leakage-safe time-based train/validation/test splits"],
        },
        {
          title: "Modeling & Evaluation",
          body:
            "Benchmarked a Logistic Regression baseline against a tuned XGBoost model. Used time-based splits to prevent future leakage and optimized decisions around a fixed recall target.",
          bullets: ["PR-AUC chosen due to class imbalance", "Threshold tuned on validation, applied to test at recall=0.80", "Cross-validation and imbalance handling (SMOTE)"],
        },
        {
          title: "Explainability / API Layer",
          body:
            "Converted SHAP values into consistent, reviewer-friendly reason codes. Served per-alert explanations via a FastAPI endpoint designed for low latency and exported dashboard-ready tables.",
          bullets: ["Reason codes per alert", "Reviewer queue exports for dashboards", "FastAPI responses designed for sub-200ms service time"],
        },
        {
          title: "Outcome",
          body:
            "Delivered a workflow that improves detection quality while reducing reviewer burden: higher PR-AUC, fewer false positives at fixed recall, and faster investigation with explanations.",
        },
      ],
      visuals: {
        kind: "repo-assets",
        images: [
          {
            src: "/images/projects/fraud-demo-1.png",
            alt: "Fraud Risk dashboard — trend monitoring",
            caption: "Streamlit dashboard: Fraud trend monitoring (screenshot)",
          },
          {
            src: "/images/projects/fraud-demo-2.png",
            alt: "Fraud Risk dashboard — executive overview",
            caption: "Streamlit dashboard: Executive risk overview KPIs (screenshot)",
          },
        ],
      },
    },
    {
      key: "semantic-resume",
      title: "Semantic Resume–Job Matching Engine",
      subtitle: "Multi-method retrieval (TF-IDF + embeddings + FAISS) with an evaluation harness and API + demo UI.",
      dateRange: "Jan 2025 – Mar 2025",
      githubUrl: "https://github.com/rjain52208/Semantic-Resume",
      tags: ["Python", "sentence-transformers", "FAISS", "scikit-learn", "MLflow", "FastAPI", "Docker", "Streamlit"],
      summaryBullets: [
        "Built a semantic search index for ~8,000 job descriptions using sentence-transformer embeddings stored in FAISS for low-latency retrieval with reusable artifacts.",
        "Developed keyword TF-IDF, semantic retrieval, and a lightweight feature-based reranking pipeline with an offline evaluation harness using Recall@K, MRR, and nDCG@5.",
        "Deployed a FastAPI service with Docker and a Streamlit demo UI; tracked runs, artifacts, and metrics in MLflow and achieved <300ms average query latency on an 8K-document index.",
      ],
      metrics: [
        { label: "Indexed docs", value: "~8,000" },
        { label: "Avg latency", value: "<300ms", note: "8K-document index" },
        { label: "Methods", value: "TF-IDF • FAISS • Rerank" },
        { label: "Eval metrics", value: "Recall@K • MRR • nDCG@5" },
      ],
      caseStudy: [
        {
          title: "Overview",
          body:
            "A modular, demo-friendly job matching system that compares keyword search vs semantic retrieval and adds a practical reranking layer to surface the most relevant jobs for a resume-style query.",
        },
        {
          title: "Search / Embedding Problem",
          body:
            "Keyword search struggles with paraphrases and narrative descriptions. Semantic embeddings help capture meaning (“containerization” vs “Docker”), while reranking introduces relevance signals beyond raw similarity.",
        },
        {
          title: "Retrieval Architecture",
          body:
            "Generated and preprocessed a corpus of ~8,000 job descriptions, built sentence-transformer embeddings, and stored them in a FAISS index with ID mappings and persisted artifacts for reuse.",
          bullets: ["TF-IDF baseline for keyword retrieval", "FAISS ANN retrieval for semantic search", "Reranking over a merged candidate pool using lightweight feature scoring"],
        },
        {
          title: "Evaluation Framework",
          body:
            "Built an offline evaluation harness and iteration tracking to measure ranking behavior across methods using Recall@K, MRR, and nDCG@5, plus latency benchmarking (avg/median/p95).",
        },
        {
          title: "Deployment",
          body:
            "Served retrieval via FastAPI endpoints, packaged the stack with Docker, and used MLflow to log configurations, metrics, and artifacts for reproducible experiments and demos.",
        },
        {
          title: "Outcome",
          body:
            "Delivered a recruiter-friendly, interview-ready system showing end-to-end retrieval engineering: indexing, evaluation, serving, and a UI for fast demos—with <300ms average query latency on an 8K-document index.",
        },
      ],
      visuals: {
        kind: "repo-assets",
        images: [
          {
            src: "/images/projects/semantic-demo-1.png",
            alt: "Semantic Resume demo — query input and settings",
            caption: "Streamlit demo: query + retrieval settings (screenshot)",
          },
          {
            src: "/images/projects/semantic-demo-2.png",
            alt: "Semantic Resume demo — results table and top matches",
            caption: "Streamlit demo: ranked results + top match card (screenshot)",
          },
        ],
      },
    },
  ] satisfies Project[],
  education: [
    {
      school: "Binghamton University, SUNY – Thomas J. Watson College",
      program: "M.S. in Computer Science",
      location: "Binghamton, NY",
      startOrGrad: "Expected Dec 2026",
      details: [
        "GPA: 3.66/4.00",
        "Relevant Coursework: Systems Programming, Natural Language Processing, Design & Analysis of Algorithms, Database Systems",
      ],
    },
    {
      school: "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
      program: "B.Tech in Computer Science and Technology",
      location: "Bhopal, India",
      startOrGrad: "May 2023",
      details: [],
    },
  ] satisfies EducationItem[],
  certifications: [
    {
      title: "Oracle Cloud Infrastructure Certified Data Science Professional",
      issuer: "Oracle",
      note: "Validated expertise in cloud-based data science workflows.",
      image: {
        src: "/images/certifications/oracle-oci-ds.png",
        alt: "Oracle Cloud Infrastructure Certified Data Science Professional certificate",
      },
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      note: "Foundation-level AWS cloud knowledge for modern deployment and infrastructure concepts.",
      image: {
        src: "/images/certifications/aws-ccp.png",
        alt: "AWS Certified Cloud Practitioner certificate",
      },
    },
  ] satisfies Certification[],
  contact: {
    title: "Contact",
    cta:
      "If you’re hiring for data science, ML, or analytics roles, I’d love to connect. The fastest way to reach me is email or LinkedIn.",
  },
  footer: {
    note: "Built with Next.js, Tailwind, shadcn/ui, and Framer Motion.",
  },
} as const;

