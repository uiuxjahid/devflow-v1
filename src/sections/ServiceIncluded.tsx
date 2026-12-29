/**
 * Service detail 3 — what is included, a checklist that ticks itself
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const NOTE = 'Fixed quote within 24 hours of our call. No hourly billing.'
type Content = { title: string; items: string[] }
const SERVICES: Record<string, Content> = {
  'web-design': { title: 'From research to *a launch-ready design*', items: ['Discovery workshop & competitor review', 'Sitemap & wireframes', 'Homepage concept, then all pages', 'Mobile-first responsive design', 'Clickable Figma prototype', 'Design system & Webflow build'] },
  'webflow-development': { title: 'Everything a serious *Webflow build needs*', items: ['Responsive build on every breakpoint', 'CMS collections & dynamic filtering', 'Forms & integrations', 'GSAP & Webflow interactions', 'Technical SEO & schema', 'Staging QA & recorded handover'] },
  'figma-to-webflow': { title: 'From Figma file *to live site*', items: ['Asset audit & optimisation', 'Style guide from your design system', 'Responsive build on every breakpoint', 'CMS collections', 'Interactions & animations', 'Cross-browser QA & launch'] },
  'webflow-migration': { title: 'A migration that *protects your SEO*', items: ['SEO benchmark & site audit', 'Content & blog transfer to Webflow CMS', '1:1 301 redirect map', 'On-page SEO clean-up', 'GA4 & Search Console set-up', '30 days of post-launch monitoring'] },
  'seo-aeo': { title: 'From one-off audit *to monthly growth*', items: ['Technical SEO audit & fix list', 'Core Web Vitals & speed tuning', 'Keyword & question research', 'On-page SEO for every key page', 'Schema markup (JSON-LD)', 'Local SEO & Google Business Profile', 'Monthly ranking & enquiry report'] },
}

export default function ServiceIncluded({ slug = 'web-design' }: { slug?: string }) {
  const service = SERVICES[slug] ?? SERVICES['web-design']
  return (
    <Flow className="bg-[#FCFCFA]">
      <div className="flex gap-[60px] px-[66px] pb-[150px] max-md:flex-col max-md:gap-[30px] max-md:px-[20px] max-md:pb-[72px]">
        <div className="w-[580px] shrink-0 max-md:w-auto">
          <Reveal>
            <Tag>What’s included</Tag>
          </Reveal>
          <Reveal delay={150} className="mt-[24px] max-md:mt-[18px]">
            <h2 className="text-balance text-[60px] font-medium leading-[65px] tracking-[-0.03em] max-md:text-[38px] max-md:leading-[41px]"><Focus text={service.title} /></h2>
          </Reveal>
          <Reveal delay={250} className="mt-[24px] max-md:mt-[14px]">
            <p className="max-w-[340px] text-[19px] leading-[29px] text-[#5C5C5C] max-md:text-[17px]">{NOTE}</p>
          </Reveal>
        </div>
        <ul className="flex-1">
          {service.items.map((item) => (
            <Item key={item}>{item}</Item>
          ))}
        </ul>
      </div>
    </Flow>
  )
}

function Item({ children }: { children: ReactNode }) {
  const [ref, inView] = useInView<HTMLLIElement>(0.9)
  const on = inView || prefersReducedMotion()
  const ease = 'cubic-bezier(0.16,1,0.3,1)'
  return (
    <li ref={ref} className="group relative flex items-center gap-[22px] py-[25px] text-[29px] font-medium leading-[36px] tracking-[-0.022em] max-md:gap-[14px] max-md:py-[16px] max-md:text-[19px] max-md:leading-[25px]">
      <span className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#0A0A0A]/20" style={{ transform: `scaleX(${on ? 1 : 0})`, transition: `transform 1200ms ${ease}` }} />
      <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#0BB365] max-md:h-[26px] max-md:w-[26px]" style={{ transform: `scale(${on ? 1 : 0})`, transition: `transform 700ms ${ease} 150ms` }}>
        <svg viewBox="0 0 16 16" className="w-1/2" fill="none" aria-hidden="true">
          <path d="m2.500 8.500 3.500 3.500 7.500-8" stroke="#0A0A0A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: on ? 0 : 1, transition: 'stroke-dashoffset 500ms ease 450ms' }} />
        </svg>
      </span>
      <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[10px]" style={{ opacity: on ? 1 : 0.3 }}>
        {children}
      </span>
    </li>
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

function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex h-[34px] items-center gap-[9px] rounded-full border px-[15px] text-[12px] font-medium uppercase tracking-[0.06em] ${
        dark ? 'border-[#2A2A2A] bg-[#161616] text-[#FCFCFA]' : 'border-[#E6E6E3] bg-white text-[#0A0A0A]'
      }`}
    >
      <span className="h-[7px] w-[7px] rounded-full bg-[#0BB365]" />
      {children}
    </span>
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

/** Heading text; the part between *stars* is the focus words, shown in grey. */
function Focus({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <span key={i} className="text-[#8E8E8B]">{part}</span> : part))}
    </>
  )
}
