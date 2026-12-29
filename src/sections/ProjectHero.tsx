/**
 * Project detail 1 — large picture, then a panel with the name, overview and key facts
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
type Info = { name: string; line: string; image: string; overview: string; services: string[]; time: string; site: string }
const PROJECTS: Record<string, Info> = {
  'earth-security': {
    name: 'Earth Security', line: 'A research platform launched in 5 weeks', image: './images/earth-security.webp', services: ['Web Design', 'Webflow Build', 'SEO'], time: '5 weeks', site: 'www.earthsecurity.org',
    overview: 'Earth Security works where global finance meets planetary health, helping investors see ecological resilience as a source of value. We designed and built a multi-language Webflow platform that explains those ideas clearly to policymakers and financial leaders.',
  },
  rosora: {
    name: 'Rosora', line: 'ADHD and autism support, made easy to navigate', image: './images/rosora.webp', services: ['Migration', 'Rebuild'], time: '8 weeks', site: 'www.rosorahealth.co.uk',
    overview: 'Rosora is a UK neurodiversity practice offering adult and child ADHD, autism and combined assessments, alongside individual, workplace and Access to Work coaching. We built a calm, clear website around how people look for that help.',
  },
  actuways: {
    name: 'Actuways AG', line: 'AI matchmaking for industry, live in 6 weeks', image: './images/actuways.webp', services: ['AI platform', 'Webflow Build', 'AEO'], time: '6 weeks', site: 'www.actuways.com',
    overview: 'Actuways uses AI to connect machine builders with manufacturers. We turned a complex matchmaking service into a clear, multilingual website that speaks directly to engineers.',
  },
  tableside: {
    name: 'Tableside Creatives', line: 'A home for hospitality marketing, live in 5 weeks', image: './images/tableside.webp', services: ['Agency site', 'Design + Build'], time: '5 weeks', site: 'www.tableside.com.au',
    overview: 'Tableside Creatives is a hospitality marketing agency in Melbourne. We turned its bold creative vision into a fast Webflow website that speaks the language of the venues it works with.',
  },
  'e-klaz': {
    name: 'E-Klaz', line: 'Study abroad made clear, live in 10 weeks', image: './images/e-klaz.webp', services: ['Education', 'Webflow Build', 'SEO'], time: '10 weeks', site: 'eklaz.com',
    overview: 'E-Klaz helps students apply to study in countries including the UK, Canada, Ireland, Germany, the UAE, Singapore, China and Malaysia. We designed and built a website that connects them directly with an E-Klaz advisor.',
  },
  realsatisfied: {
    name: 'RealSatisfied', line: 'From Figma design to Webflow in 6 weeks', image: './images/realsatisfied.webp', services: ['Figma to Webflow'], time: '6 weeks', site: 'www.realsatisfied.com',
    overview: 'RealSatisfied came with a finished design from another agency and one request: build it in Webflow without compromise. We turned an intricate Figma file into a fully working website.',
  },
}

export default function ProjectHero({ slug = 'earth-security' }: { slug?: string }) {
  const project = PROJECTS[slug] ?? PROJECTS['earth-security']
  const facts: [string, ReactNode][] = [
    ['Client', project.name],
    ['Timeline', project.time],
    ['Services', project.services.map((service) => <span key={service} className="block">{service}</span>)],
    [
      'Website',
      <TextLink key="site" href={`https://${project.site}`}>
        Visit live site <span className="text-[#07884B] transition-transform duration-500 group-hover/link:rotate-45"><ArrowIcon size={16} /></span>
      </TextLink>,
    ],
  ]
  return (
    <Flow id="project" className="bg-[#FCFCFA]">
      <div className="px-[66px] pt-[104px] max-md:px-[20px] max-md:pt-[84px]">
        <Curtain className="h-[860px] max-md:h-[300px]">
          <ScrollImage src={project.image} alt={`${project.name} website designed and built by Devflow`} className="h-[116%] object-cover" />
        </Curtain>
        <div className="mt-[32px] rounded-[14px] bg-[#F3F3F3] px-[64px] pb-[110px] pt-[72px] max-md:mt-[16px] max-md:px-[20px] max-md:pb-[40px] max-md:pt-[34px]">
          <Reveal>
            <h1 className="text-[92px] font-medium leading-[98px] tracking-[-0.034em] max-md:text-[42px] max-md:leading-[45px]">
              {project.name}
              <span className="block max-w-[1240px] text-balance text-[#8E8E8B]">{project.line}</span>
            </h1>
          </Reveal>
          <div className="mt-[72px] flex gap-[100px] max-md:mt-[36px] max-md:flex-col max-md:gap-[36px]">
            <Reveal delay={150} className="w-[820px] max-md:w-full">
              <p className="text-[17px] text-[#5C5C5C]">Overview</p>
              <p className="mt-[20px] text-[29px] font-medium leading-[38px] tracking-[-0.018em] max-md:mt-[12px] max-md:text-[20px] max-md:leading-[28px]">{project.overview}</p>
            </Reveal>
            <Reveal delay={280} className="flex-1">
              <dl className="grid grid-cols-2 gap-x-[24px] gap-y-[44px] text-[17px] leading-[25px] max-md:gap-y-[26px] max-md:text-[16px]">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[#5C5C5C]">{label}</dt>
                    <dd className="mt-[4px] font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </Flow>
  )
}

/* ------------------------------------------------------------------ */
/* Section-local helpers — kept in this file so the section is 100% self-contained */
/* ------------------------------------------------------------------ */

function useViewportWidth() {
  const [width, setWidth] = useState(() =>
    typeof document === 'undefined' ? 1600 : document.documentElement.clientWidth,
  )
  useEffect(() => {
    const update = () => setWidth(document.documentElement.clientWidth)
    update()
    window.addEventListener('resize', update)
    const observer = new ResizeObserver(update)
    observer.observe(document.documentElement)
    return () => {
      window.removeEventListener('resize', update)
      observer.disconnect()
    }
  }, [])
  return width
}

const useDesignScale = () => useViewportWidth() / 1600

const useIsDesktop = () => useViewportWidth() >= 768

function useGoogleFonts() {
  useEffect(() => {
    if (document.head.querySelector(`link[href="${FONT_URL}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_URL
    document.head.appendChild(link)
  }, [])
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold })
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

function Reveal({
  children,
  delay = 0,
  className = '',
  style,
}: {
  children: ReactNode
  delay?: number
  className?: string
  style?: CSSProperties
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const shown = inView || prefersReducedMotion()
  const ease = `1100ms cubic-bezier(0.16,1,0.3,1) ${shown ? delay : 0}ms`
  // The outer box is what gets observed, the inner box is what moves.
  return (
    <div ref={ref} style={style} className={className}>
      <div
        className="h-full w-full"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'none' : 'translateY(64px) scale(0.96)',
          filter: shown ? 'none' : 'blur(12px)',
          transition: `opacity ${ease}, transform ${ease}, filter ${ease}`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Pixels scrolled since the top of the element reached the top of the screen (negative before that). */
function useSectionScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [state, setState] = useState({ y: -9999, vh: 900 })
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      if (ref.current) setState({ y: -ref.current.getBoundingClientRect().top, vh: window.innerHeight })
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  return [ref, state.y, state.vh] as const
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group/link inline-flex items-center gap-[8px] bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] ${className}`}
    >
      {children}
    </a>
  )
}

/** Desktop: a 1600px-wide frame scaled to the window, as tall as its content. Mobile: a normal single column. */
function Flow({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  useGoogleFonts()
  const isDesktop = useIsDesktop()
  const scale = useDesignScale()
  const frame = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)
  useLayoutEffect(() => {
    const node = frame.current
    if (!node) return
    const measure = () => setHeight(node.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <section id={id} className={`font-['Inter_Tight',Inter,sans-serif] text-[#0A0A0A] antialiased ${className}`}>
      <div className="overflow-hidden" style={isDesktop ? { height: height * scale } : undefined}>
        <div ref={frame} className="flow-root" style={isDesktop ? { width: 1600, transform: `scale(${scale})`, transformOrigin: '0 0' } : undefined}>
          {children}
        </div>
      </div>
    </section>
  )
}

/** The picture opens upwards from its bottom edge and comes out of the dark. */
function Curtain({ children, className = '', style, delay = 0 }: { children: ReactNode; className?: string; style?: CSSProperties; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.12)
  const shown = inView || prefersReducedMotion()
  const ease = `1400ms cubic-bezier(0.7,0,0.15,1) ${shown ? delay : 0}ms`
  return (
    <div ref={ref} className={className} style={style}>
      <div
        className="relative h-full w-full overflow-hidden bg-[#E9E9E6]"
        style={{ clipPath: shown ? 'inset(0 0 0 0 round 14px)' : 'inset(100% 0 0 0 round 14px)', transition: `clip-path ${ease}` }}
      >
        {children}
        <span className="pointer-events-none absolute inset-0 bg-[#0A0A0A]" style={{ opacity: shown ? 0 : 0.92, transition: `opacity ${ease}` }} />
      </div>
    </div>
  )
}

/** Moves an image that is taller than its box from top to bottom while the box crosses the screen. */
function ScrollImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  const box = ref.current
  const shownHeight = box ? box.getBoundingClientRect().height : 1
  const p = prefersReducedMotion() ? 0 : clamp01((y + vh * 0.85) / (vh * 0.85 + shownHeight * 0.75))
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <img src={src} alt={alt} className={`block w-full will-change-transform ${className}`} style={{ transform: `translateY(calc(${-p * 100}% + ${p * (box?.offsetHeight ?? 0)}px))` }} />
    </div>
  )
}
