import { Loader } from '@/components/layout/Loader'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Experience } from '@/sections/Experience'
import { Projects } from '@/sections/Projects'
import { Expertise } from '@/sections/Expertise'
import { Skills } from '@/sections/Skills'
import { Certifications } from '@/sections/Certifications'
import { GithubActivity } from '@/sections/GithubActivity'
import { Blog } from '@/sections/Blog'
import { Testimonials } from '@/sections/Testimonials'
import { Contact } from '@/sections/Contact'

/**
 * Section order is the narrative order: who I am, where I have worked, what I
 * built, how I build it, and then the proof and the invitation. Every section
 * is server-renderable plain DOM — nothing essential lives in a canvas.
 */
export function HomePage() {
  return (
    <>
      <Loader />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Expertise />
        <Skills />
        <Certifications />
        <GithubActivity />
        <Blog />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
