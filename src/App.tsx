import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'
import Navbar from './sections/Navbar/Navbar'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Footer from './components/layout/Footer'

const Skills = lazy(() => import('./sections/Skills/Skills'))
const Projects = lazy(() => import('./sections/Projects/Projects'))
const Experience = lazy(() => import('./sections/Experience/Experience'))
const Contact = lazy(() => import('./sections/Contact/Contact'))

type DeferredSectionProps = {
  id: string
  component: LazyExoticComponent<ComponentType>
  placeholderHeight: number
}

function DeferredSection({ id, component: Section, placeholderHeight }: DeferredSectionProps) {
  const [shouldLoad, setShouldLoad] = useState(false)
  const placeholderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const placeholder = placeholderRef.current

    if (!placeholder || !('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '800px 0px' },
    )

    observer.observe(placeholder)
    return () => observer.disconnect()
  }, [])

  if (shouldLoad) {
    return (
      <Suspense
        fallback={
          <div
            id={id}
            className="deferred-section"
            style={{ minHeight: placeholderHeight }}
            aria-hidden="true"
          />
        }
      >
        <Section />
      </Suspense>
    )
  }

  return (
    <div
      id={id}
      ref={placeholderRef}
      className="deferred-section"
      style={{ minHeight: placeholderHeight }}
      aria-hidden="true"
    />
  )
}

function App() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
        <About />
        <DeferredSection id="skills" component={Skills} placeholderHeight={640} />
        <DeferredSection id="projects" component={Projects} placeholderHeight={760} />
        <DeferredSection id="experience" component={Experience} placeholderHeight={720} />
        <DeferredSection id="contact" component={Contact} placeholderHeight={600} />
        <Footer />
      </main>
    </>
  )
}

export default App
