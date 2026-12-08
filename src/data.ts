// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Kaveesha Divyanjalee',
  firstName: 'Kaveesha',
  role: 'AI Engineer',
  tagline: 'I build AI agents, RAG systems and machine learning apps that work in the real world, not just in notebooks.',
  location: 'Gampaha, Sri Lanka',
  status: 'Open to AI Engineer, ML Engineer and Data Science Intern roles',
  email: 'kaveeshadivyanjaleej4@gmail.com',
  github: 'https://github.com/kaveeshaDivyanjalee',
  linkedin: 'https://www.linkedin.com/in/kaveesha-divyanjalee-2bb7a2313/',
  education: {
    degree: 'BSc (Hons) in Information Technology, specializing in Data Science',
    school: 'Sri Lanka Institute of Information Technology (SLIIT)',
    note: 'Final year',
  },
}

export const about = [
  'I am a final-year Data Science undergraduate at SLIIT and a former AI Engineer Intern at SLT Digital Lab.',
  'My work sits where machine learning meets software: agent workflows, retrieval pipelines, LLM-powered tools, and the APIs and deployments that put them in front of real users.',
  'I like a strong statistical base under every model. Clean data, honest evaluation, then ship it.',
]

export const experience = [
  {
    role: 'AI Engineer Intern',
    company: 'SLT Digital Lab',
    period: 'Mar 2026 – Sep 2026',
    place: 'Sri Lanka',
    product: 'Worked on Blitz.ai, an AI-powered back-office support automation system for telecom operations.',
    points: [
      'Designed and built AI agent workflows with n8n to automate back-office tasks.',
      'Contributed to a multi-agent application built with React, FastAPI and n8n, integrated with internal services through REST APIs.',
      'Worked with Microsoft Entra ID and MSAL to support Microsoft sign-in in the application.',
      'Supported deployment to a production Linux VM over SSH.',
      'Tested agent APIs with Postman and worked day to day with engineers in an industry team.',
    ],
    stack: ['n8n', 'AI agents', 'LLMs', 'FastAPI', 'React', 'REST APIs', 'Entra ID / MSAL', 'Postman', 'Linux'],
  },
]

export type Category = 'LLMs & Agents' | 'Machine Learning' | 'Statistics'

export type Project = {
  id: 'jobagent' | 'rag' | 'churn' | 'fraud' | 'budget' | 'fifa'
  title: string
  kind: string
  category: Category
  summary: string
  points: string[]
  stack: string[]
  metrics?: { value: string; label: string }[]
  repo: string
  live?: string
}

export const projects: Project[] = [
  {
    id: 'jobagent',
    title: 'Job Application Agent',
    kind: 'AI agent with human approval',
    category: 'LLMs & Agents',
    summary:
      'Paste a job advert and choose a CV. The agent scores the skill match, finds free courses for the gaps, writes a cover letter and fact-checks every claim against the CV. Nothing is saved until a person approves it.',
    points: [
      'LangGraph agent with conditional routing and a human-in-the-loop step: approve, revise with feedback, or reject.',
      'Two custom MCP servers: one reads the CV, matches skills and saves files; one searches the web for free courses.',
      'Grounding check: a second LLM call flags claims the CV does not support, marked right inside the letter.',
      'FastAPI backend streams each step live to a Next.js app, with PDF downloads, Langfuse tracing and 19 offline tests.',
      'Deployed: agent backend on Microsoft Azure App Service, website on Vercel, CI/CD with GitHub Actions.',
    ],
    stack: ['LangGraph', 'LangChain', 'MCP', 'Gemini', 'Ollama', 'Pydantic', 'FastAPI', 'Next.js', 'TypeScript', 'Langfuse', 'Azure', 'Vercel', 'SQLite'],
    metrics: [
      { value: '11', label: 'agent steps' },
      { value: '2', label: 'custom MCP servers' },
      { value: '19', label: 'offline tests' },
    ],
    repo: 'https://github.com/kaveeshaDivyanjalee/job-application-agent',
    live: 'https://job-application-agent-delta.vercel.app',
  },
  {
    id: 'rag',
    title: 'RAG GitHub Repository Error Analyzer',
    kind: 'AI code review tool',
    category: 'LLMs & Agents',
    summary:
      'Paste any GitHub URL. The app clones the repo, finds the code that matters, and returns a report of bugs, security issues and quality problems with suggested fixes.',
    points: [
      'Retrieval-augmented pipeline in LangChain: only the relevant code chunks reach the model, not the whole codebase.',
      'all-MiniLM-L6-v2 embeddings run locally and are stored in a FAISS index for fast similarity search.',
      'LLaMA 3.3 70B on Groq analyses the retrieved code for bugs, missing imports and best-practice violations.',
      'GitPython clones and reads repositories automatically; keys stay in environment variables.',
    ],
    stack: ['Python', 'LangChain', 'FAISS', 'Hugging Face', 'Groq', 'LLaMA 3.3 70B', 'Streamlit'],
    repo: 'https://github.com/kaveeshaDivyanjalee/rag-github-analyzer',
    live: 'https://rag-app-analyzer-app.streamlit.app/',
  },
  {
    id: 'churn',
    title: 'Customer Churn Prediction System',
    kind: 'End-to-end ML application',
    category: 'Machine Learning',
    summary:
      'Finds telecom customers who are likely to leave, explains why, and suggests how to keep them. Trained on 15,000+ real customer records.',
    points: [
      'Random Forest tuned with GridSearchCV, with class-imbalance handling and cross-validation.',
      '29+ engineered features: tenure groups, charge ratios, risk indicators and engagement scores.',
      'Streamlit app for single-customer prediction and batch CSV scoring with downloadable results.',
      'Business layer: feature importance, Low / Medium / High risk segments and retention advice.',
    ],
    stack: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
    metrics: [
      { value: '93.48%', label: 'accuracy' },
      { value: '0.963', label: 'ROC-AUC' },
      { value: '29+', label: 'engineered features' },
    ],
    repo: 'https://github.com/kaveeshaDivyanjalee/customer-churn-prediction',
    live: 'https://customer-churn-prediction-bczicccnktkymsfewgwurk.streamlit.app/',
  },
  {
    id: 'fraud',
    title: 'SecureBank AI',
    kind: 'Credit card fraud detection',
    category: 'Machine Learning',
    summary:
      'Flags suspicious card transactions in real time by combining an unsupervised anomaly detector with supervised classifiers.',
    points: [
      'Isolation Forest for anomaly detection, alongside Random Forest and Logistic Regression.',
      'Careful preprocessing and feature engineering for heavily imbalanced transaction data.',
      'One pipeline covers training, evaluation and visualisation.',
      'Interactive app to submit a transaction and see the fraud decision.',
    ],
    stack: ['Python', 'scikit-learn', 'Isolation Forest', 'Matplotlib', 'Streamlit'],
    repo: 'https://github.com/kaveeshaDivyanjalee/SecureBank-AI-ML-powered-Credit-Card-Fraud-Detection-System',
    live: 'https://y3s1-credit-card-fraud-detection-4e9nd3bjgpdx5ggezynnbm.streamlit.app/Make_Transaction',
  },
  {
    id: 'budget',
    title: 'SmartBudget',
    kind: 'Multi-agent finance platform',
    category: 'LLMs & Agents',
    summary:
      'A household finance app where three specialised agents share the work: one collects data, one draws the charts, one writes the advice.',
    points: [
      'Data Collector Agent organises income and expense records.',
      'Chart Agent builds spending and savings visualisations on demand.',
      'Insight Generator Agent turns the numbers into practical recommendations.',
      'Flask front end over a modular backend, so new agents can be added cleanly.',
    ],
    stack: ['Python', 'Flask', 'Multi-agent design', 'Data visualisation'],
    repo: 'https://github.com/kaveeshaDivyanjalee/Smart-Budget-A-multi-agent-household-finance-management-platform',
  },
  {
    id: 'fifa',
    title: 'Does Preprocessing Really Matter?',
    kind: 'FIFA 21 statistical study',
    category: 'Statistics',
    summary:
      'A group study that tested, with statistics rather than opinion, whether cleaning data improves model accuracy. I led the predictive analytics.',
    points: [
      '18,979 player records and 77 messy features: currency strings, mixed units, star symbols, missing values.',
      '10-fold cross-validation and a paired t-test on R²: t = 29.88, p = 2.57 × 10⁻¹⁰, Hedges g = 9.84.',
      'Four models trained on raw and clean data. Every one improved after preprocessing.',
      'Built in R with caret, randomForest, gbm and ggplot2.',
    ],
    stack: ['R', 'caret', 'randomForest', 'gbm', 'ggplot2'],
    metrics: [
      { value: '0.986', label: 'best R² (Random Forest)' },
      { value: '30–43%', label: 'RMSE reduction' },
      { value: '4 / 4', label: 'models improved' },
    ],
    repo: 'https://github.com/kaveeshaDivyanjalee/TPSM_Project',
  },
]

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'AI engineering',
    items: ['LangGraph', 'LangChain', 'MCP servers', 'Human-in-the-loop agents', 'Langfuse', 'Gemini', 'Ollama', 'RAG pipelines', 'FAISS', 'Hugging Face', 'Groq / LLaMA', 'n8n AI agents', 'Multi-agent systems'],
  },
  {
    group: 'Machine learning & data science',
    items: ['scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Feature engineering', 'Model evaluation', 'Jupyter', 'Google Colab'],
  },
  { group: 'Statistics', items: ['R', 'RStudio', 'caret', 'Hypothesis testing', 'Cross-validation'] },
  { group: 'Apps & APIs', items: ['FastAPI', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Streamlit', 'Flask', 'Spring Boot', 'REST APIs', 'Postman'] },
  {
    group: 'Data & ops',
    items: ['Microsoft Azure', 'Vercel', 'SQLite', 'pytest', 'SQL Server', 'MongoDB', 'Power BI', 'ETL', 'Git', 'GitHub Actions', 'Linux / SSH'],
  },
  { group: 'Languages', items: ['Python', 'R', 'Java', 'JavaScript', 'SQL', 'HTML / CSS'] },
]

export const exploring = [
  { area: 'Agentic AI', detail: 'multi-agent orchestration, agent evaluation' },
  { area: 'LLMs & RAG', detail: 'advanced retrieval, LLM evaluation, fine-tuning' },
  { area: 'LLMOps / MLOps', detail: 'Docker, FastAPI services, CI/CD for AI apps' },
  { area: 'Cloud', detail: 'deploying AI apps to managed cloud platforms' },
  { area: 'Deep learning', detail: 'neural networks, transformers' },
]
