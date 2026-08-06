import type { Certification, ExpertiseDomain, SkillGroup } from '@/types/content'

export const skillGroups: readonly SkillGroup[] = [
  {
    category: 'AI / ML',
    description: 'Where most of the work happens',
    skills: [
      'Generative AI',
      'AI Agents',
      'LLM Applications',
      'RAG',
      'Prompt Engineering',
      'LangChain',
      'LangGraph',
      'MCP',
      'CrewAI',
      'OCR',
      'Computer Vision',
      'NLP',
      'Deep Learning',
      'TensorFlow',
    ],
  },
  {
    category: 'Backend',
    description: 'Services behind the models',
    skills: ['Python', 'Django', 'FastAPI', 'Flask', 'REST APIs', 'JWT Authentication'],
  },
  {
    category: 'Frontend',
    description: 'Interfaces for AI products',
    skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Next.js'],
  },
  {
    category: 'Databases',
    description: 'Storage and state',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'Firebase'],
  },
  {
    category: 'Cloud & DevOps',
    description: 'Getting it deployed',
    skills: ['AWS', 'Docker', 'Git', 'Linux'],
  },
  {
    category: 'Data & Automation',
    description: 'Moving and shaping data',
    skills: ['Pandas', 'NumPy', 'Data Warehousing', 'N8N'],
  },
  {
    category: 'Core CS',
    description: 'The foundations underneath',
    skills: [
      'Data Structures',
      'Algorithms',
      'OOP',
      'DBMS',
      'API Integration',
      'Real-Time Systems',
    ],
  },
]

/**
 * Node graph for the AI Expertise section.
 *
 * Positions are normalised 0–1 and hand-placed rather than force-directed — a
 * deterministic layout reads as designed, and a simulation would settle
 * differently on every load. Descriptions state what each capability is, not
 * what any particular project achieved with it.
 */
export const expertiseDomains: readonly ExpertiseDomain[] = [
  {
    id: 'genai',
    label: 'Generative AI',
    description:
      'The centre of the stack: production applications built on generative models rather than demos built around them.',
    x: 0.5,
    y: 0.5,
    links: ['llm', 'agents', 'rag', 'prompt'],
  },
  {
    id: 'llm',
    label: 'LLM Applications',
    description:
      'End-to-end products where a language model does real work — chat, extraction, generation — behind an interface people actually use.',
    x: 0.5,
    y: 0.13,
    links: ['prompt', 'nlp', 'genai'],
  },
  {
    id: 'agents',
    label: 'AI Agents',
    description:
      'Tool-using systems built with LangGraph, CrewAI, and MCP, where the model plans and acts rather than only answering.',
    x: 0.84,
    y: 0.27,
    links: ['langchain', 'llm', 'genai'],
  },
  {
    id: 'langchain',
    label: 'LangChain',
    description:
      'The orchestration layer wiring models, tools, retrievers, and memory into something that can be deployed and debugged.',
    x: 0.92,
    y: 0.6,
    links: ['agents', 'rag'],
  },
  {
    id: 'prompt',
    label: 'Prompt Engineering',
    description:
      'Treated as interface design against real inputs, not as incantation — the layer where behaviour is actually specified.',
    x: 0.16,
    y: 0.19,
    links: ['llm', 'genai'],
  },
  {
    id: 'rag',
    label: 'RAG',
    description:
      'Retrieval-augmented generation: document ingestion, knowledge bases, and grounding answers in sources rather than in the model.',
    x: 0.1,
    y: 0.52,
    links: ['langchain', 'ocr', 'genai'],
  },
  {
    id: 'ocr',
    label: 'OCR',
    description:
      'Turning scanned documents into structured data — preprocessing, recognition, and extraction that survives real paperwork.',
    x: 0.2,
    y: 0.85,
    links: ['cv', 'rag'],
  },
  {
    id: 'cv',
    label: 'Computer Vision',
    description:
      'Recognition and monitoring systems built on OpenCV and deep learning, running against live video rather than a test set.',
    x: 0.54,
    y: 0.9,
    links: ['ocr', 'nlp'],
  },
  {
    id: 'nlp',
    label: 'NLP',
    description:
      'Speech-to-text, language understanding, and the automated calling and workflow systems built on top of them.',
    x: 0.86,
    y: 0.86,
    links: ['cv', 'llm'],
  },
]

export const certifications: readonly Certification[] = [
  { name: 'Azure AI Fundamentals', issuer: 'Microsoft Certified' },
  { name: 'Data Science Foundations', issuer: 'Certification' },
  {
    name: 'Data Analytics & Visualization Job Simulation',
    issuer: 'Accenture North America',
  },
  { name: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia' },
  { name: 'Python for Beginners', issuer: 'Certification' },
]
