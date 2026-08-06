import type { BlogPost, Testimonial } from '@/types/content'

/**
 * Blog posts.
 *
 * Empty on purpose. The Blog section renders nothing while this array is
 * empty, so the page has no hollow "coming soon" panel — add a post here and
 * the section appears, wired up and styled.
 *
 * TODO: replace with real posts.
 */
export const posts: readonly BlogPost[] = []

/**
 * Testimonials.
 *
 * Empty on purpose, and it must stay that way until the quotes are real.
 * Invented praise attributed to a named person at a named company is the one
 * thing on a portfolio that is genuinely dishonest rather than merely
 * unfinished. The section self-hides while this array is empty.
 *
 * TODO: replace with real testimonials — quote, name, role, company.
 */
export const testimonials: readonly Testimonial[] = []
