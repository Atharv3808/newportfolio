import { useEffect } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Button } from '@/components/ui/Button'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page not found — Atharv Shinde',
    description: 'The page you were looking for does not exist.',
    noIndex: true,
  })

  // A 404 rendered client-side still needs to tell crawlers not to keep it.
  useEffect(() => {
    document.documentElement.setAttribute('data-status', '404')
    return () => document.documentElement.removeAttribute('data-status')
  }, [])

  return (
    <>
      <Navbar />
      <main id="main" className="grid min-h-[100svh] place-items-center px-6 py-32">
        <div className="text-center">
          <p className="text-eyebrow uppercase text-text-tertiary">Error 404</p>
          <h1 className="mt-6 text-display font-medium tracking-tight text-text">
            This page does not exist.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lead text-text-secondary">
            The link may be out of date, or the page may have moved. Everything worth
            reading is one step back.
          </p>
          <div className="mt-12 flex justify-center">
            <Button as="link" to="/" size="lg">
              Back to the homepage
            </Button>
          </div>
        </div>
      </main>
    </>
  )
}
