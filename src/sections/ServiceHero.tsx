/**
 * Service detail 1 — two-line headline, key facts and a wide picture
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = 'https://www.devflow.co.uk/book-now'
type Content = { name: string; title: string[]; intro: string; facts: string[][]; image: string; position: string }
const SERVICES: Record<string, Content> = {
  'web-design': { name: 'Web Design', title: ['Website design that wins', 'UK businesses more enquiries'], intro: 'Custom website design in Figma, built around how your customers decide to buy. You approve a clickable prototype before anything is built in Webflow.', facts: [['Timeline', '3–6 weeks'], ['Design + build', 'from £3,500'], ['Tools', 'Figma · Webflow'], ['Rating', 'Upwork Top Rated']], image: './images/service-web-design.webp', position: '50% 40%' },
  'webflow-development': { name: 'Webflow Development', title: ['Webflow development that', 'stays fast and easy to edit'], intro: 'Responsive Webflow builds on the Lumos framework, a clean, modular structure that keeps pages fast and easy for any developer to work on. CMS, integrations and animations included.', facts: [['Timeline', '2–4 weeks'], ['Price', 'from £1,500'], ['Tools', 'Webflow · Lumos · GSAP'], ['Rating', 'Upwork Top Rated']], image: './images/service-webflow.webp', position: '50% 55%' },
  'figma-to-webflow': { name: 'Figma to Webflow', title: ['Your Figma design, built in', 'Webflow exactly as approved'], intro: 'Pixel-accurate Figma to Webflow builds for UK businesses and design agencies. Responsive, fast and SEO-ready, with a CMS your team can manage.', facts: [['Timeline', '2–3 weeks'], ['Price', 'from £1,500'], ['Tools', 'Figma · Webflow · GSAP'], ['For agencies', 'White-label available']], image: './images/service-figma.webp', position: '50% 45%' },
  'webflow-migration': { name: 'Webflow Migration', title: ['Move to Webflow without', 'losing your Google rankings'], intro: 'We migrate WordPress, Wix and Squarespace sites to Webflow with every page, post and URL mapped, so your traffic comes with you. No planned downtime.', facts: [['Timeline', '2–4 weeks'], ['Price', 'from £2,500'], ['Tools', 'Webflow · GA4 · Search Console'], ['Downtime', 'None planned']], image: './images/service-migration.webp', position: '50% 50%' },
  'seo-aeo': { name: 'SEO & AEO', title: ['Get found on Google and', 'recommended by AI search'], intro: 'Technical SEO, schema and answer engine optimisation (AEO) for Webflow sites, so you rank on Google and show up when people ask ChatGPT, Perplexity or Google AI Overviews.', facts: [['Set-up', '2–3 weeks'], ['Audit', 'from £750'], ['Tools', 'Search Console · GA4 · Schema'], ['Reporting', 'Monthly']], image: './images/service-seo.webp', position: '50% 50%' },
}

export default function ServiceHero({ slug = 'web-design' }: { slug?: string }) {
  const service = SERVICES[slug] ?? SERVICES['web-design']
  return (
    <Flow id="service" className="bg-[#FCFCFA]">
      <div className="px-[66px] pb-[140px] pt-[150px] max-md:px-[20px] max-md:pb-[64px] max-md:pt-[104px]">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex gap-[8px] text-[17px] text-[#5C5C5C] max-md:text-[15px]">
            <TextLink href="#services">Services</TextLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#0A0A0A]">{service.name}</span>
          </nav>
        </Reveal>
        <h1 key={service.name} className="mt-[36px] text-[106px] font-medium leading-[112px] tracking-[-0.036em] max-md:mt-[20px] max-md:text-[44px] max-md:leading-[46px]">
          <SlideLine>{service.title[0]}</SlideLine>{' '}
          <SlideLine delay={130} className="text-right text-[#8E8E8B] max-md:text-left">{service.title[1]}</SlideLine>
        </h1>
        <div className="mt-[64px] flex items-end justify-between max-md:mt-[24px] max-md:flex-col max-md:items-start max-md:gap-[26px]">
          <Reveal delay={250} className="ml-[368px] w-[620px] max-md:ml-0 max-md:w-full">
            <p className="text-[21px] leading-[32px] tracking-[-0.01em] text-[#5C5C5C] max-md:text-[17px] max-md:leading-[26px]">{service.intro}</p>
          </Reveal>
          <Reveal delay={350}>
            <div className="flex flex-col items-end gap-[10px] max-md:items-start">
              <Button href={BOOK_URL}>Book a free 30-min call</Button>
              <Button href={BOOK_URL} tone="light">
                Get a fixed quote
              </Button>
            </div>
          </Reveal>
        </div>
        <dl className="mt-[72px] grid grid-cols-4 gap-x-[24px] border-t border-[#0A0A0A]/20 pt-[22px] max-md:mt-[40px] max-md:grid-cols-2 max-md:gap-y-[22px]">
          {service.facts.map(([label, value], i) => (
            <Reveal key={label} delay={i * 80}>
              <dt className="text-[16px] text-[#5C5C5C] max-md:text-[14px]">{label}</dt>
              <dd className="mt-[4px] text-[25px] font-medium leading-[32px] tracking-[-0.02em] max-md:text-[18px] max-md:leading-[24px]">{value}</dd>
            </Reveal>
          ))}
        </dl>
        <Curtain className="mt-[64px] h-[720px] max-md:mt-[36px] max-md:h-[260px]">
          <ScrollImage src={service.image} alt="" className="h-[118%] object-cover" />
        </Curtain>
      </div>
    </Flow>
  )
}

/** One headline line that slides up from behind its own edge. */
function SlideLine({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.1)
  const shown = inView || prefersReducedMotion()
  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.14em] mb-[-0.14em] ${className}`}>
      <span className="inline-block" style={{ transform: shown ? 'none' : 'translateY(112%)', transition: `transform 1200ms cubic-bezier(0.16,1,0.3,1) ${shown ? delay : 0}ms` }}>
        {children}
      </span>
    </span>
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

type ButtonTone = 'dark' | 'light' | 'paper' | 'outline'
function Button({
  children,
  href,
  tone = 'dark',
  onClick,
  type = 'button',
}: {
  children: ReactNode
  href?: string
  tone?: ButtonTone
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  const skin = {
    dark: 'bg-[#0A0A0A] text-[#FCFCFA] border-[#0A0A0A]',
    light: 'bg-white text-[#0A0A0A] border-[#E6E6E3]',
    paper: 'bg-[#FCFCFA] text-[#0A0A0A] border-[#FCFCFA]',
    outline: 'bg-[#161616] text-[#FCFCFA] border-[#333333]',
  }[tone]
  const circle = tone === 'dark' || tone === 'outline' ? 'bg-[#FCFCFA] text-[#0A0A0A]' : 'bg-[#0A0A0A] text-[#FCFCFA]'
  const className = `group/btn relative inline-flex h-[50px] items-center gap-[12px] overflow-hidden whitespace-nowrap rounded-full border pl-[6px] pr-[24px] text-[16px] font-medium tracking-[-0.01em] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-12px_rgba(10,10,10,0.45)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0BB365] ${skin}`
  const inner = (
    <>
      <span className="absolute inset-0 origin-left scale-x-0 rounded-full bg-[#0BB365] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-x-100" />
      <span className={`relative grid h-[36px] w-[36px] shrink-0 place-items-center rounded-full ${circle}`}>
        <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:rotate-45">
          <ArrowIcon />
        </span>
      </span>
      <span className="relative block h-[24px] overflow-hidden leading-[24px]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-0 top-full block text-[#0A0A0A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-full"
        >
          {children}
        </span>
      </span>
    </>
  )
  if (!href)
    return (
      <button type={type} onClick={onClick} className={className}>
        {inner}
      </button>
    )
  return (
    <a href={href} className={className} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {inner}
    </a>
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
