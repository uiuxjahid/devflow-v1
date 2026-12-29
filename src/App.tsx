import { useEffect, useRef, useState } from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import HeroVisual from './sections/HeroVisual'
import ClientLogos from './sections/ClientLogos'
import Projects from './sections/Projects'
import Services from './sections/Services'
import WhyDevflow from './sections/WhyDevflow'
import Process from './sections/Process'
import Pricing from './sections/Pricing'
import Testimonials from './sections/Testimonials'
import Faq from './sections/Faq'
import CtaFooter from './sections/CtaFooter'
import AboutHero from './sections/AboutHero'
import AboutStudio from './sections/AboutStudio'
import AboutTeam from './sections/AboutTeam'
import AboutStats from './sections/AboutStats'
import AboutCta from './sections/AboutCta'
import ProjectHero from './sections/ProjectHero'
import ProjectStory from './sections/ProjectStory'
import MoreProjects from './sections/MoreProjects'
import ServiceHero from './sections/ServiceHero'
import ServiceWhy from './sections/ServiceWhy'
import ServiceIncluded from './sections/ServiceIncluded'
import ServiceProcess from './sections/ServiceProcess'
import ServiceWork from './sections/ServiceWork'
import ServicePrice from './sections/ServicePrice'
import ServiceFaq from './sections/ServiceFaq'
import ServiceRelated from './sections/ServiceRelated'
import NotFound from './sections/NotFound'

const TITLES: Record<string, string> = {
  home: 'Webflow Agency UK | Certified Webflow Partner | Devflow',
  '404': 'Page not found | Devflow',
  about: 'About Devflow | Webflow Agency in Birmingham',
  'service-web-design': 'Website Design Birmingham & UK | Webflow Design | Devflow',
  'service-webflow-development': 'Webflow Development Agency UK | Fast Builds | Devflow',
  'service-figma-to-webflow': 'Figma to Webflow Agency UK | Pixel-Accurate Builds | Devflow',
  'service-webflow-migration': 'WordPress to Webflow Migration UK (SEO-Safe) | Devflow',
  'service-seo-aeo': 'Webflow SEO & AEO Agency UK | Rank on Google & AI | Devflow',
  'project-earth-security': 'Earth Security: Live in 5 weeks | Webflow Case Study | Devflow',
  'project-rosora': 'Rosora: Live in 8 weeks | Webflow Case Study | Devflow',
  'project-actuways': 'Actuways AG: Live in 6 weeks | Webflow Case Study | Devflow',
  'project-tableside': 'Tableside Creatives: Live in 5 weeks | Webflow Case Study | Devflow',
  'project-e-klaz': 'E-Klaz: Live in 10 weeks | Webflow Case Study | Devflow',
  'project-realsatisfied': 'RealSatisfied: Live in 6 weeks | Webflow Case Study | Devflow',
}

/**
 * Pages without a router package. The part after # picks the page:
 * "#about", "#404", "#service-web-design", "#project-rosora"… Anything else is Home, and "#pricing" and so on scroll to a section.
 */
const pageOf = (hash: string) => (hash.slice(1) !== 'home' && TITLES[hash.slice(1)] ? hash.slice(1) : 'home')

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const page = pageOf(hash)
  const positions = useRef<Record<string, number>>({})
  const clicked = useRef(true)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const onChange = () => setHash(window.location.hash)
    const onScroll = () => {
      positions.current[window.location.hash] = window.scrollY
    }
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a[href^="#"]')
      if (!link) return
      // A link to the page that is already open goes back to its top.
      if (link.getAttribute('href') === window.location.hash && pageOf(window.location.hash) !== 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
      onScroll()
      clicked.current = true
    }
    window.addEventListener('hashchange', onChange)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  // A click opens the page at the top (or at the section asked for); Back returns to where the visitor was.
  const saved = positions.current[hash]
  useEffect(() => {
    document.title = TITLES[page]
    const back = clicked.current ? undefined : saved
    clicked.current = false
    const frame = requestAnimationFrame(() => {
      const target = hash.length > 1 && page === 'home' ? document.getElementById(hash.slice(1)) : null
      if (back !== undefined) window.scrollTo({ top: back, behavior: 'instant' })
      else if (target) target.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, page])

  const slug = page.replace(/^(service|project)-/, '')
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main key={page}>
        {page === '404' ? (
          <NotFound />
        ) : page === 'about' ? (
          <>
            <AboutHero />
            <AboutStudio />
            <AboutTeam />
            <AboutStats />
            <Testimonials />
            <AboutCta />
          </>
        ) : page.startsWith('service-') ? (
          <>
            <ServiceHero slug={slug} />
            <ServiceWhy slug={slug} />
            <ServiceIncluded slug={slug} />
            <ServiceProcess slug={slug} />
            <ServiceWork slug={slug} />
            <ServicePrice slug={slug} />
            <ServiceFaq slug={slug} />
            <ServiceRelated slug={slug} />
          </>
        ) : page.startsWith('project-') ? (
          <>
            <ProjectHero slug={slug} />
            <ProjectStory slug={slug} />
            <MoreProjects slug={slug} />
          </>
        ) : (
          <>
            <Hero />
            <HeroVisual />
            <ClientLogos />
            <Projects />
            <Services />
            <WhyDevflow />
            <Process />
            <Pricing />
            <Testimonials />
            <Faq />
          </>
        )}
      </main>
      <CtaFooter />
    </div>
  )
}
