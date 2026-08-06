import { useEffect } from 'react'

interface DocumentMeta {
  title: string
  description: string
  /** Absolute canonical URL. Defaults to the current location. */
  canonical?: string
  noIndex?: boolean
  /** JSON-LD object injected for the duration of the page. */
  structuredData?: Record<string, unknown>
}

function setMetaTag(selector: string, attribute: string, key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

/**
 * Per-route head management.
 *
 * The static tags in index.html cover the homepage, which is what social
 * crawlers and search engines fetch first. This keeps the title, description,
 * canonical, and structured data correct for client-side routes — case study
 * pages in particular, which get shared as direct links.
 *
 * Deliberately hand-rolled rather than pulling in a head library: the app has
 * three routes and this is twenty lines.
 */
export function useDocumentMeta({
  title,
  description,
  canonical,
  noIndex = false,
  structuredData,
}: DocumentMeta) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const url = canonical ?? window.location.href

    setMetaTag('meta[name="description"]', 'name', 'description', description)
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description)
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', url)
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description)

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url

    let robots: HTMLMetaElement | null = null
    if (noIndex) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex'
      document.head.appendChild(robots)
    }

    let script: HTMLScriptElement | null = null
    if (structuredData) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(structuredData)
      document.head.appendChild(script)
    }

    return () => {
      document.title = previousTitle
      robots?.remove()
      script?.remove()
    }
  }, [title, description, canonical, noIndex, structuredData])
}
