/**
 * Service detail 4 — four pinned cards, each one tips back as the next arrives
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const NOTE = 'You get a staging link early and review real pages, not screenshots.'
type Content = { title: string; steps: string[][] }
const SERVICES: Record<string, Content> = {
  'web-design': { title: 'A clear path *from idea to launch*', steps: [['Discover', 'Goals, customers and competitors in one workshop.', 'Week 1', './images/tableside-g1.webp'], ['Wireframe', 'Page structure and messaging agreed first.', 'Week 1–2', './images/earth-security-g2.webp'], ['Design', 'Visual design with 2 rounds of revisions.', 'Week 2–4', './images/earth-security-g5.webp'], ['Build & launch', 'Webflow build, QA and recorded handover.', 'Week 4–6', './images/earth-security-g1.webp']] },
  'webflow-development': { title: 'From brief to launch *in 2–4 weeks*', steps: [['Plan', 'Sitemap, CMS structure and integrations agreed.', 'Days 1–3', './images/actuways-g5.webp'], ['Build', 'Pages, CMS and interactions on a staging link.', 'Week 1–3', './images/actuways-g1.webp'], ['Test', 'Browsers, devices, speed, SEO and forms checked.', 'Final week', './images/e-klaz-g2.webp'], ['Launch', 'Domain, redirects and a recorded handover.', 'Launch day', './images/e-klaz-g1.webp']] },
  'figma-to-webflow': { title: 'Four clear steps *to launch*', steps: [['Audit', 'Figma reviewed, assets optimised, questions answered.', 'Day 1–2', './images/realsatisfied-g5.webp'], ['Style guide', 'Type, colours and spacing set up in Webflow.', 'Day 2–3', './images/rosora-g4.webp'], ['Build', 'Responsive pages and CMS on staging.', 'Week 1–2', './images/realsatisfied-g1.webp'], ['QA & launch', 'Testing, speed tuning and handover.', 'Week 2–3', './images/realsatisfied-g2.webp']] },
  'webflow-migration': { title: 'Our SEO-safe *migration framework*', steps: [['Benchmark', 'Rankings, URLs and backlinks recorded.', 'Week 1', './images/earth-security-g1.webp'], ['Rebuild', 'New Webflow site on staging, design refresh optional.', 'Week 1–3', './images/rosora-g1.webp'], ['Migrate', 'Content imported, redirects mapped.', 'Week 3', './images/rosora-g5.webp'], ['Launch & monitor', 'Domain switched after approval, rankings watched for 30 days.', 'Week 4+', './images/rosora-g2.webp']] },
  'seo-aeo': { title: 'Find the gaps, fix them, *track results*', steps: [['Audit & benchmark', 'Rankings, traffic and Core Web Vitals recorded.', 'Week 1', './images/actuways-g5.webp'], ['Research', 'What customers search on Google and ask AI tools.', 'Week 1', './images/earth-security-g2.webp'], ['Fix & structure', 'Technical fixes, schema, headings and internal links.', 'Week 2–3', './images/actuways-g1.webp'], ['Track & report', 'Search Console and GA4 report with next steps.', 'Monthly', './images/actuways-g2.webp']] },
}
const CARD_H = 600
const GAP = 90

export default function ServiceProcess({ slug = 'web-design' }: { slug?: string }) {
  const service = SERVICES[slug] ?? SERVICES['web-design']
  const isDesktop = useIsDesktop()
  const designScale = useDesignScale()
  const scale = isDesktop ? designScale : 1
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  const still = prefersReducedMotion()
  const cardHeight = (isDesktop ? CARD_H : 480) * scale
  const gap = (isDesktop ? GAP : 40) * scale
  const pin = Math.max((vh - cardHeight) / 2 + (isDesktop ? 30 : 24), 0)
  return (
    <div className="bg-[#F3F3F3]">
      <Flow>
        <div className="flex items-end justify-between px-[66px] pb-[72px] pt-[140px] max-md:block max-md:px-[20px] max-md:pb-[30px] max-md:pt-[72px]">
          <div>
            <Reveal>
              <Tag>Process</Tag>
            </Reveal>
            <Reveal delay={150} className="mt-[24px] max-md:mt-[18px]">
              <h2 className="max-w-[960px] text-balance text-[80px] font-medium leading-[84px] tracking-[-0.03em] max-md:text-[40px] max-md:leading-[43px]"><Focus text={service.title} /></h2>
            </Reveal>
          </div>
          <Reveal delay={250} className="w-[352px] max-md:mt-[14px] max-md:w-auto">
            <p className="text-[19px] leading-[29px] text-[#5C5C5C] max-md:text-[17px] max-md:leading-[25px]">{NOTE}</p>
          </Reveal>
        </div>
      </Flow>
      <div ref={ref} className="font-['Inter_Tight',Inter,sans-serif] antialiased" style={{ padding: `0 ${isDesktop ? 66 * scale : 20}px ${(isDesktop ? 150 : 72) * scale}px` }}>
        {service.steps.map((step, i) => {
          const start = i * (cardHeight + gap)
          const last = i === service.steps.length - 1
          const t = still || last ? 0 : clamp01((y + pin - start) / (cardHeight + gap))
          return (
            <div key={step[0]} className="sticky" style={{ top: pin, height: cardHeight, marginBottom: last ? 0 : gap, position: still ? 'static' : undefined }}>
              <div style={{ transform: `perspective(1600px) translateY(${-t * 4}%) rotate(${-t * 7}deg) scale(${1 - t * 0.14})`, opacity: 1 - t * t, height: '100%' }}>
                <div className="origin-top-left" style={isDesktop ? { width: 1468, height: CARD_H, transform: `scale(${scale})` } : { height: '100%' }}>
                  <Card step={step} index={i} total={service.steps.length} />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Card({ step, index, total }: { step: string[]; index: number; total: number }) {
  const [title, text, when, image] = step
  return (
    <article className="relative h-full overflow-hidden rounded-[18px] bg-[#0A0A0A] text-[#FCFCFA]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-[50px]" />
      <span className="absolute inset-0 bg-[#0A0A0A]/45" />
      <div className="relative grid h-full grid-cols-[1fr_480px_1fr] gap-[56px] p-[56px] max-md:flex max-md:flex-col max-md:gap-[18px] max-md:p-[22px]">
        <div className="flex flex-col justify-between max-md:gap-[10px]">
          <span className="text-[19px] max-md:text-[15px]">
            0{index + 1}/0{total}
          </span>
          <h3 className="text-[60px] font-medium leading-[64px] tracking-[-0.03em] max-md:text-[34px] max-md:leading-[38px]">{title}</h3>
        </div>
        <div className="overflow-hidden rounded-[12px] max-md:order-last max-md:min-h-0 max-md:flex-1">
          <img src={image} alt="" className="h-full w-full scale-[1.015] object-cover" style={{ objectPosition: /-g5/.test(image) ? '50% 0%' : '50% 50%' }} />
        </div>
        <div className="flex flex-col justify-between max-md:gap-[10px]">
          <div className="max-md:order-last">
            <p className="text-[17px] text-[#C9C9C6] max-md:hidden">When</p>
            <p className="mt-[6px] text-[34px] font-medium leading-[40px] tracking-[-0.022em] max-md:mt-0 max-md:text-[17px] max-md:leading-[22px] max-md:text-[#4FD596]">{when}</p>
          </div>
          <p className="text-[22px] leading-[32px] tracking-[-0.01em] text-[#E6E6E3] max-md:text-[17px] max-md:leading-[24px]">{text}</p>
        </div>
      </div>
    </article>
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
