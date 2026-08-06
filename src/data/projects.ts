import type { Project } from '@/types/content'

/**
 * Projects, described strictly from their source material.
 *
 * Deliberately missing on every entry: `metrics`, `architecture`, and
 * `caseStudy`. Those fields are optional precisely because inventing a latency
 * figure or a system diagram is the easiest way to put a false claim on a
 * portfolio. The components omit their blocks when the data is absent, so
 * filling any of them in is purely additive.
 *
 * TODO: add repository URLs to `links.github` for Botman and the AI
 * Examination Surveillance System — both are on github.com/Atharv3808 but the
 * exact repo slugs were not supplied. The GitHub buttons stay hidden until
 * they are.
 */
export const projects: readonly Project[] = [
  {
    slug: 'botman',
    title: 'Botman',
    tagline: 'A full-stack builder for knowledge-grounded chatbots.',
    category: 'Full-stack · RAG',
    featured: true,
    problem:
      'Businesses need a way to deploy custom, knowledge-grounded chatbots without building AI infrastructure from scratch.',
    solution:
      'A full-stack AI chatbot platform with RAG-based document ingestion. Users upload a knowledge base and deploy a branded chatbot widget — no pipeline of their own required.',
    capabilities: [
      { id: 'auth', label: 'Authentication' },
      { id: 'kb', label: 'Knowledge-base uploads', detail: 'RAG-based document ingestion' },
      { id: 'generate', label: 'AI response generation' },
      { id: 'widget', label: 'Chatbot deployment widgets' },
      { id: 'apis', label: 'Scalable backend APIs' },
      { id: 'multi', label: 'Multi-user chatbot management' },
      { id: 'realtime', label: 'Real-time AI response handling' },
    ],
    tech: ['React', 'Django', 'Firebase', 'RAG'],
    links: {},
  },
  {
    slug: 'ocr-document-processing',
    title: 'AI OCR & Document Processing',
    tagline: 'Structured data out of scanned documents, at speed.',
    category: 'OCR · Document AI',
    featured: true,
    problem:
      'Manual extraction of text and data from scanned documents is slow and error-prone.',
    solution:
      'An OCR pipeline that preprocesses images, recognises text, and extracts structured data from scanned documents — exposed through backend APIs so it slots into an existing workflow.',
    capabilities: [
      { id: 'preprocess', label: 'Image preprocessing' },
      { id: 'recognise', label: 'Text recognition' },
      { id: 'structure', label: 'Structured data extraction' },
      { id: 'upload', label: 'File upload APIs' },
      { id: 'results', label: 'Real-time OCR result generation' },
    ],
    tech: ['Python', 'OpenCV', 'Tesseract'],
    links: {},
  },
  {
    slug: 'exam-surveillance',
    title: 'AI Examination Surveillance',
    tagline: 'Invigilation that scales past what a room full of people can watch.',
    category: 'Computer Vision',
    featured: true,
    problem:
      'Manual exam invigilation does not scale and misses subtle suspicious behaviour.',
    solution:
      'A computer-vision monitoring system that performs facial recognition and detects suspicious behaviour during exams, raising alerts and storing the evidence behind each one.',
    capabilities: [
      { id: 'face', label: 'Facial recognition' },
      { id: 'behaviour', label: 'Suspicious behaviour detection' },
      { id: 'monitor', label: 'Real-time monitoring' },
      { id: 'alerts', label: 'Alert generation' },
      { id: 'evidence', label: 'Evidence storage' },
    ],
    tech: ['Python', 'OpenCV'],
    links: {},
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
