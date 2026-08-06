import type { Achievement, Education, ExperienceEntry, Metric } from '@/types/content'

/**
 * Roles as listed on the LinkedIn profile, which is the source of truth where
 * it and the resume disagree on dates or titles.
 *
 * The two Next Innovations entries record a progression rather than two
 * separate jobs, and the Markytics dates overlap with the current role — both
 * are reproduced exactly as supplied.
 */
export const experience: readonly ExperienceEntry[] = [
  {
    company: 'Next Innovations Pvt. Ltd.',
    role: 'Artificial Intelligence Engineer',
    period: 'December 2025 — Present',
    summary:
      'Progressed from AI Developer Intern into an engineering role owning the product lifecycle end to end.',
    impact: [
      'Leads end-to-end product development, from problem definition through architecture to production',
      'Drives technical strategy, architecture decisions, and scalable system design',
      'Manages and mentors cross-functional teams, aligning technical execution with business goals',
    ],
    tech: [
      'Python',
      'Flask',
      'OpenCV',
      'Deep Learning',
      'Prompt Engineering',
      'Cloud Deployment',
    ],
  },
  {
    company: 'Next Innovations Pvt. Ltd.',
    role: 'AI Developer Intern',
    period: 'January 2025 — December 2025',
    summary:
      'Built an AI-powered Telegram bot for text-to-video generation and took it to production.',
    impact: [
      'Developed an AI-powered Telegram bot for text-to-video generation',
      'Integrated models through Flask APIs and deployed to cloud infrastructure for real-time performance',
      'Implemented database-driven logic for dynamic responses',
      'Optimised the experience through prompt engineering and bot interaction design',
    ],
    tech: ['Python', 'Flask API', 'OpenCV', 'Deep Learning'],
  },
  {
    company: 'Markytics AI',
    role: 'AI Developer Intern',
    period: 'December 2025 — June 2026',
    location: 'Pune District',
    summary:
      'Built AI-driven backend systems that automate workflow processing and business operations.',
    impact: [
      'Developed AI-driven backend systems in Python and Django to automate workflow processing',
      'Implemented speech-to-text and NLP-based calling solutions for automated AI interactions',
      'Engineered backend APIs for AI model integration, optimising real-time execution',
      'Orchestrated cloud-based deployments',
    ],
    tech: ['Python', 'Django', 'NLP', 'Speech-to-Text', 'REST APIs', 'Cloud Deployment'],
  },
]

export const education: Education = {
  institution: 'Sanjay Ghodawat University',
  qualification: 'B.Tech, Computer Science Engineering',
  period: 'June 2022 — July 2026',
  detail: 'CGPA 8.0 / 10',
}

/** Figures that are stated outright in the source material — nothing derived. */
export const highlightMetrics: readonly Metric[] = [
  { value: '70%', label: 'Processing time cut through intelligent automation' },
  { value: '20+', label: 'APIs integrated into production applications' },
  { value: '1st', label: 'Place, Shark Hunt 2.0 hackathon' },
  { value: '8.0', label: 'CGPA, B.Tech Computer Science Engineering' },
]

export const achievements: readonly Achievement[] = [
  {
    title: 'Winner, Shark Hunt 2.0',
    detail: 'First place for AI application development.',
  },
  {
    title: 'Hackathon organiser, GDSC / GDG',
    detail:
      'Organised college-level hackathons under Google Developer Group initiatives, leading cross-functional teams.',
  },
]
