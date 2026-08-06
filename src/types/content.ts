import type { ComponentType, SVGProps } from 'react'

/**
 * Any icon component the design system accepts — Lucide's set and the
 * hand-drawn brand marks both satisfy it.
 */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>

export interface NavLink {
  label: string
  /** Section id on the home page. */
  target: string
}

export interface SocialLink {
  label: string
  href: string
  icon: IconComponent
}

export interface Metric {
  /** Short, scannable figure — "70%", "20+", "8.0". */
  value: string
  label: string
}

export interface ArchitectureNode {
  id: string
  label: string
  /** Column in the architecture diagram, left to right. */
  stage: number
  detail: string
}

export interface ArchitectureEdge {
  from: string
  to: string
}

/** One capability of a project, as stated in its source material. */
export interface ProjectCapability {
  id: string
  label: string
  /** Only present where the source gives supporting detail. */
  detail?: string
}

export interface CaseStudySection {
  heading: string
  body: string[]
}

export interface Project {
  slug: string
  title: string
  /** One line, shown under the title on the card. */
  tagline: string
  category: string
  featured: boolean
  problem: string
  solution: string
  /** What the system actually does. Always present. */
  capabilities: ProjectCapability[]
  tech: string[]
  links: {
    demo?: string
    github?: string
  }

  /* ---------------------------------------------------------------------
   * Everything below is optional and rendered only when supplied. These are
   * the fields that would be fabricated if they were required, so the
   * components omit their blocks entirely rather than inviting invention.
   * ------------------------------------------------------------------ */

  /** Measured outcomes. Omit unless the numbers are real. */
  metrics?: Metric[]
  /** Powers the staged SVG diagram on the case study page. */
  architecture?: {
    nodes: ArchitectureNode[]
    edges: ArchitectureEdge[]
  }
  /** Long-form write-up. The detail page renders whichever parts exist. */
  caseStudy?: {
    overview?: string
    research?: CaseStudySection
    systemDesign?: CaseStudySection
    challenges?: CaseStudySection
    results?: CaseStudySection
    roadmap?: string[]
  }
}

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  location?: string
  summary: string
  impact: string[]
  tech: string[]
}

export interface Education {
  institution: string
  qualification: string
  period: string
  detail: string
}

export type SkillCategory =
  | 'AI / ML'
  | 'Backend'
  | 'Frontend'
  | 'Databases'
  | 'Cloud & DevOps'
  | 'Data & Automation'
  | 'Core CS'

export interface SkillGroup {
  category: SkillCategory
  description: string
  skills: string[]
}

export interface Certification {
  name: string
  issuer: string
  credentialUrl?: string
}

export interface Achievement {
  title: string
  detail: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readingMinutes: number
  href: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
}

export interface ExpertiseDomain {
  id: string
  label: string
  description: string
  /** Normalised 0–1 position within the node graph. */
  x: number
  y: number
  /** Ids of connected domains — the graph is rendered from these. */
  links: string[]
}

export interface Repository {
  name: string
  description: string
  language: string
  href?: string
  /** Only set from live GitHub data; never hardcoded. */
  stars?: number
  forks?: number
}
