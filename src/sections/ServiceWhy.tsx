/**
 * Service detail 2 — why it matters, three cards with a moving dot icon
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
type Content = { tag: string; title: string; intro: string; cards: string[][] }
const SERVICES: Record<string, Content> = {
  'web-design': { tag: 'Why it matters', title: 'A good-looking site *isn’t enough*', intro: 'Most websites look fine but don’t explain what you do in seconds or give visitors a reason to get in touch.', cards: [['Built around your buyers', 'We map what your customers need to see before they enquire, then design every page around it.'], ['See it before it’s built', 'A clickable Figma prototype you can test on your phone before development starts.'], ['A design system, not just pages', 'Colours, type and components set up so new pages stay on brand.']] },
  'webflow-development': { tag: 'Why it matters', title: 'Messy builds *cost you speed and leads*', intro: 'Many Webflow sites end up with tangled classes and slow pages that break when your team edits them.', cards: [['Fast pages', 'Lean code and optimised images for strong Core Web Vitals scores.'], ['A CMS your team can use', 'Collections planned around how you publish, with a recorded walkthrough.'], ['Integrations that work', 'HubSpot, Zapier, Make, Memberstack and Finsweet set up properly.']] },
  'figma-to-webflow': { tag: 'Why us', title: 'Nothing gets lost *between Figma and live*', intro: 'Spacing drifts, animations get dropped and the CMS is an afterthought. We build what you approved.', cards: [['Pixel-accurate', 'Type, spacing and layout matched on desktop, tablet and mobile.'], ['Direct communication', 'You talk to the person building your site, not an account manager.'], ['White-label for agencies', 'We build under your brand, under NDA, in your tools.']] },
  'webflow-migration': { tag: 'Why switch', title: 'Less maintenance, *faster pages*', intro: 'Stop paying for plugin updates, security fixes and a site your team is scared to touch.', cards: [['No plugin updates', 'No fragile plugins to break your layout or leave security holes.'], ['Faster pages', 'A global CDN and clean code improve speed out of the box.'], ['Rankings protected', 'Every URL mapped with 301 redirects and traffic monitored after launch.']] },
  'seo-aeo': { tag: 'Why it matters', title: 'A great site nobody finds *won’t bring leads*', intro: 'More buyers now ask AI tools for recommendations. Your site needs to be the answer they quote.', cards: [['Technical foundations', 'Speed, indexing, sitemaps, canonicals and redirects fixed in Webflow.'], ['Schema & entities', 'JSON-LD for your business, services and FAQs, so search engines understand you.'], ['Answer-ready content', 'Clear questions and answers that AI tools and featured snippets can quote.']] },
}
/** Dots switched on in a 5 × 5 grid: resting shape, then the shape on hover. */
const ICONS = [
  ['0010001110111110111000100', '1000101010001000101010001'],
  ['1111110001101011000111111', '0111010001101011000101110'],
  ['1101111011000001101111011', '1010101010101010101010101'],
]

export default function ServiceWhy({ slug = 'web-design' }: { slug?: string }) {
  const service = SERVICES[slug] ?? SERVICES['web-design']
  return (
    <Flow className="bg-[#FCFCFA]">
      <div className="border-t border-[#DEDEDA] px-[66px] py-[140px] max-md:px-[20px] max-md:py-[64px]">
        <Reveal>
          <Tag>{service.tag}</Tag>
        </Reveal>
        <h2 className="mt-[28px] max-w-[1100px] text-balance text-[80px] font-medium leading-[84px] tracking-[-0.03em] max-md:mt-[18px] max-md:text-[40px] max-md:leading-[43px]">
          <LitText text={service.title} />
        </h2>
        <div className="mt-[84px] flex gap-[20px] max-md:mt-[18px] max-md:flex-col max-md:gap-[12px]">
          <Reveal className="w-[348px] shrink-0 pr-[30px] max-md:mb-[16px] max-md:w-auto max-md:pr-0">
            <p className="text-[19px] leading-[29px] text-[#5C5C5C] max-md:text-[17px] max-md:leading-[26px]">{service.intro}</p>
          </Reveal>
          {service.cards.map(([title, text], i) => (
            <Reveal key={title} delay={i * 110} className="flex-1">
              <Card index={i} title={title} text={text} />
            </Reveal>
          ))}
        </div>
      </div>
    </Flow>
  )
}

function Card({ index, title, text }: { index: number; title: string; text: string }) {
  const [active, setActive] = useState(false)
  const pattern = ICONS[index % ICONS.length][active ? 1 : 0]
  return (
    <article
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      className="flex h-[400px] flex-col rounded-[14px] bg-[#F3F3F3] p-[28px] transition-colors duration-500 hover:bg-[#0A0A0A] hover:text-[#FCFCFA] max-md:h-[280px] max-md:p-[22px]"
    >
      <span className="self-end text-[15px] opacity-60">0{index + 1}</span>
      <span className="mt-auto grid w-[46px] grid-cols-5 gap-[4px]" aria-hidden="true">
        {[...pattern].map((on, dot) => (
          <span
            key={dot}
            className={`h-[6px] w-[6px] rounded-full transition-[background-color,transform] duration-500 ${active ? 'bg-[#0BB365]' : 'bg-[#0A0A0A]'}`}
            style={{ transform: on === '1' ? 'none' : 'scale(0.25)', transitionDelay: `${(dot % 5) * 40 + Math.floor(dot / 5) * 30}ms` }}
          />
        ))}
      </span>
      <h3 className="mt-[28px] text-[27px] font-medium leading-[32px] tracking-[-0.02em] max-md:text-[24px] max-md:leading-[29px]">{title}</h3>
      <p className="mt-[10px] min-h-[75px] text-[17px] leading-[25px] opacity-70 max-md:min-h-0 max-md:text-[16px]">{text}</p>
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

/** Words fade in to full colour as the text moves up the screen. The part between *stars* ends in grey. */
function LitText({ text }: { text: string }) {
  const [ref, y, vh] = useSectionScroll<HTMLSpanElement>()
  const words = text.split('*').flatMap((part, i) => part.trim().split(/\s+/).filter(Boolean).map((word) => ({ word, grey: i % 2 === 1 })))
  const p = prefersReducedMotion() ? 1 : clamp01((y + vh * 0.9) / (vh * 0.45))
  return (
    <span ref={ref} className="block">
      {words.map(({ word, grey }, i) => (
        <span key={i} className={`transition-opacity duration-300 ${grey ? 'text-[#8E8E8B]' : ''}`} style={{ opacity: 0.28 + 0.72 * clamp01(p * (words.length + 3) - i) }}>
          {word}{' '}
        </span>
      ))}
    </span>
  )
}
