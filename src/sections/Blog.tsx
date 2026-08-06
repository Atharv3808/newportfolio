import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { posts } from '@/data/writing'
import { staggerChild, staggerParent, viewportOnce } from '@/lib/motion'

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function Blog() {
  // No posts yet. Rendering an empty section — or a "coming soon" panel —
  // would cost the page a screenful and say nothing, so it self-hides until
  // `posts` has content.
  if (posts.length === 0) return null

  return (
    <Section
      id="blog"
      eyebrow="Writing"
      title="Notes from the build."
      description="Mostly things I wish someone had written down before I spent a week finding them out."
    >
      <motion.ul
        variants={staggerParent(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="border-t border-hairline"
      >
        {posts.map((post) => (
          <motion.li key={post.slug} variants={staggerChild}>
            <a
              href={post.href}
              className="group grid items-baseline gap-4 border-b border-hairline py-10 transition-colors duration-300 hover:bg-bg-subtle md:grid-cols-12 md:gap-8 md:px-6 md:py-12"
            >
              <div className="flex items-center gap-4 md:col-span-3 md:block">
                <time
                  dateTime={post.date}
                  className="font-mono text-caption tabular-nums text-text-tertiary"
                >
                  {dateFormatter.format(new Date(post.date))}
                </time>
                <p className="mt-0 text-caption text-text-tertiary md:mt-3">
                  {post.category} · {post.readingMinutes} min read
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="text-title font-medium tracking-tight text-text">{post.title}</h3>
                <p className="mt-3 max-w-2xl text-base text-text-secondary">{post.excerpt}</p>
              </div>

              <div className="hidden justify-end md:col-span-1 md:flex">
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-text-tertiary transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
