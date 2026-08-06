import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import type { NavLink, SocialLink } from '@/types/content'

/**
 * Identity and contact details. Everything personal lives in `src/data/` —
 * no component hardcodes a name, URL, or address.
 *
 * The phone number is deliberately absent: it belongs on the resume, not on a
 * public page that scrapers read.
 */
export const site = {
  name: 'Atharv Shinde',
  legalName: 'Atharv Shridhar Shinde',
  role: 'AI Engineer',
  title: 'AI Engineer | Building Production-Ready GenAI & AI Agent Applications',
  url: 'https://atharvshinde.vercel.app',
  email: 'atharvshinde3808@gmail.com',
  location: 'Maharashtra, India',
  availability: 'Open to full-time AI Engineer roles',
  resumeHref: '/resume.pdf',
  tagline: 'Building AI systems that solve real-world problems.',
  intro:
    'AI Engineer building production-ready GenAI and AI agent applications — not demos. I take products from idea to architecture to production.',
} as const

/**
 * Order matters: it must match the order the sections appear in on the page,
 * or the active-link indicator jumps backwards as the visitor scrolls.
 */
export const navLinks: readonly NavLink[] = [
  { label: 'About', target: 'about' },
  { label: 'Experience', target: 'experience' },
  { label: 'Projects', target: 'projects' },
  { label: 'Skills', target: 'skills' },
  { label: 'Contact', target: 'contact' },
]

export const socialLinks: readonly SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/Atharv3808', icon: GithubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/atharv-shinde5', icon: LinkedinIcon },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail },
]
