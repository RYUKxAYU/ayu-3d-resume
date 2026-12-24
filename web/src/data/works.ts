// Works portfolio data (English). Pure data-driven — Works.tsx renders this list.

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
  desc?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'en', WorksLang> = {
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Highlights',
    visitLabel: 'Open link',
    detailPlaceholder: 'Project details coming soon.',
    phImageLabel: 'Preview',
    phButtonLabel: 'Link',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'ai-llm',
        no: '01',
        title: 'AI & LLM Systems',
        tagline: 'RAG · Multi-Agent · Ollama',
        items: [
          {
            name: 'Offline Multi-Format RAG Pipeline',
            meta: 'Dec 2025 – Jan 2026',
            tags: ['Python', 'LangChain', 'FAISS', 'Ollama'],
            link: 'https://github.com/RYUKxAYU/Rag-System.git',
            slug: 'offline-rag-pipeline',
            desc: 'Fully offline, privacy-preserving CLI RAG application that ingests PDF, DOCX, TXT, and Markdown documents and answers questions with local Ollama models. Implements three-stage retrieval (metadata pre-filtering, FAISS HNSW vector search, and metadata post-filtering), token-aware context deduplication with source citations, multi-turn chat memory, and optional OpenAI and Anthropic support.',
          },
          {
            name: 'Council Debate Multi-Agent System',
            meta: 'Multi-Agent',
            tags: ['LLMs', 'Orchestration', 'Multi-Agent'],
            link: 'https://github.com/RYUKxAYU/Multi-Agentic-Debate-Council',
            slug: 'council-debate-agents',
            desc: 'Multi-agent architecture where LLM agents take distinct roles in a structured debate format, implementing controlled execution flow, turn management, and consensus evaluation.',
          },
          {
            name: 'CSV AI Agent',
            meta: 'Live Demo',
            tags: ['AI Agent', 'CSV Analytics', 'Web App'],
            link: 'https://csv-ai-agent-orcin.vercel.app/',
            slug: 'csv-ai-agent',
            desc: 'Interactive web application for uploading CSV files and asking natural-language questions about the dataset using AI.',
          },
        ],
        footer: 'Python · LangChain · FAISS · Ollama · Vector DBs · Embeddings · Prompt Engineering',
      },
      {
        id: 'ml-data',
        no: '02',
        title: 'ML & Predictive Systems',
        tagline: 'scikit-learn · XGBoost · Time-Series',
        items: [
          {
            name: 'AI-Based Green Budget Optimizer',
            meta: 'Feb 2026 – May 2026',
            tags: ['Python', 'scikit-learn', 'pandas', 'Random Forest'],
            link: 'https://github.com/RYUKxAYU/AI-based-budget-optimization-.git',
            slug: 'green-budget-optimizer',
            desc: 'Modular ML pipeline forecasting Air Quality Index (AQI) with a Random Forest model using lag, rolling, and seasonal features with time-series cross-validation across 5 Indian cities, paired with a policy simulator and greedy optimizer allocating environmental budgets by predicted AQI improvement per rupee crore.',
          },
          {
            name: 'NCAA Tournament Predictor',
            meta: 'Kaggle · 2025',
            tags: ['XGBoost', 'Feature Eng.', '10-Fold CV'],
            link: 'https://www.kaggle.com/code/ayushsq/improvement-2-3-25?scriptVersionId=225372452',
            slug: 'ncaa-predictor',
            desc: 'XGBoost bracket prediction model for the 2025 NCAA basketball tournament built with Elo ratings, seed differences, team stats, historical performance metrics, and log-loss optimization through 10-fold cross-validation and data clipping.',
          },
          {
            name: 'AI Archaeological Site Discovery',
            meta: 'OpenAI-Z Challenge',
            tags: ['GPT-4', 'Folium', 'Geospatial'],
            slug: 'archaeological-discovery',
            desc: 'Entry for the OpenAI-Z Challenge combining GPT-4 historical text analysis, satellite imagery processing, Folium geospatial visualization, and modular Python scripts with iterative refinement to identify undiscovered archaeological sites.',
          },
        ],
        footer: 'XGBoost · scikit-learn · Pandas · NumPy · Time-Series CV · Anomaly Detection',
      },
      {
        id: 'systems-oss',
        no: '03',
        title: 'Backend & Open Source',
        tagline: 'Go · Kafka · Browser Tools',
        items: [
          {
            name: 'Fleet Management Backend (Trackora)',
            meta: 'Mar 2026 – Aug 2026',
            tags: ['Go', 'Kafka', 'Azure', 'PostgreSQL', 'Grafana'],
            slug: 'trackora-fleet-backend',
            desc: 'Proprietary fleet management backend built from scratch in Go with API gateways and background workers, Apache Kafka pipelines streaming data from an Azure sandbox into containerized services and PostgreSQL, Grafana monitoring dashboards, and dedicated API test cases for every function.',
          },
          {
            name: 'AdBlocker-Hybrid-AI',
            meta: 'Open Source',
            tags: ['Adaptive AI', 'Browser', 'Open Source'],
            link: 'https://github.com/RYUKxAYU/AdBlocker-Hybrid-AI',
            slug: 'adblocker-hybrid-ai',
            desc: 'Free, lightweight open-source adaptive ad blocker that dynamically detects unregistered ads and appends new ad signatures to its blocking script — designed for fast page loads.',
          },
          {
            name: 'AdBlocker-Hybrid-AI · Demo Video',
            meta: 'YouTube Demo',
            tags: ['Demo', 'Open Source'],
            link: 'https://youtu.be/e6dacyBqMiU',
            slug: 'adblocker-demo',
            desc: 'Video walkthrough showcasing dynamic detection of unregistered ads and automatic signature updates in AdBlocker-Hybrid-AI.',
          },
        ],
        footer: 'Go · FastAPI · Apache Kafka · Docker · Azure · GCP · PostgreSQL · Grafana · Prometheus',
      },
      {
        id: 'research-graphics',
        no: '04',
        title: 'Research & Exploration',
        tagline: 'IEEE · ICPC · PyTorch · Graphics',
        items: [
          {
            name: 'IEEE Research — NLP for Indian Languages',
            meta: 'Published',
            tags: ['IEEE', 'NLP', 'Research'],
            slug: 'ieee-nlp-indian-languages',
            desc: 'Peer-reviewed IEEE conference publication focused on Natural Language Processing for Indian languages.',
          },
          {
            name: 'Neural Style Transfer Art Generator',
            meta: 'PyTorch',
            tags: ['PyTorch', 'Deep Learning', 'UI'],
            slug: 'neural-style-transfer',
            desc: 'PyTorch implementation of Neural Style Transfer (NST) featuring an interactive UI with adjustable style intensity sliders, post-processing enhancements, and custom dataset training.',
          },
          {
            name: 'Computer Graphics Toolkit',
            meta: 'From Scratch',
            tags: ['3D Graphics', 'Shaders', 'Bézier'],
            slug: 'computer-graphics-toolkit',
            desc: 'Academic computer graphics toolkit built from scratch covering clipping algorithms, full rendering pipelines, Bézier curves, interactive mouse-event input systems, 3D transformations, and custom shaders.',
          },
        ],
        awards: [
          'ICPC Challenge 2026 · Top 2% Global (Huawei)',
          'Published IEEE Researcher',
          'Kaggle · LeetCode · Codeforces Top 10%',
        ],
      },
    ],
  },
}

// Section cover images (optional). When omitted, Works.tsx renders the numbered gradient fallback.
export const SECTION_COVERS: Record<string, string> = {}

// Count total works in a section (items or groups)
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
