import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { DeviceProvider } from '@/context/DeviceProvider'
import { ThemeProvider } from '@/context/ThemeProvider'
import { SoundProvider } from '@/context/SoundProvider'
import { ScrollProvider } from '@/context/ScrollProvider'
import { ScrollRestoration } from '@/components/layout/ScrollRestoration'
import { HomePage } from '@/pages/HomePage'

// Case studies are a secondary journey — keep them out of the initial bundle.
const ProjectPage = lazy(() =>
  import('@/pages/ProjectPage').then((m) => ({ default: m.ProjectPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

export function App() {
  return (
    <ThemeProvider>
      <DeviceProvider>
        <SoundProvider>
          <ScrollProvider>
            <ScrollRestoration />
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects/:slug" element={<ProjectPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ScrollProvider>
        </SoundProvider>
      </DeviceProvider>
    </ThemeProvider>
  )
}

/** Deliberately blank — a spinner for a sub-200ms chunk fetch reads as jank. */
function RouteFallback() {
  return <div className="min-h-screen bg-bg" aria-busy="true" />
}
