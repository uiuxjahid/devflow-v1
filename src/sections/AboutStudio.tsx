/**
 * The studio — statement that lights up word by word, wide photo, and values
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const STATEMENT =
  'The idea is simple: small and growing businesses deserve the same quality website as big brands, without agency overheads, long timelines or a site they’re afraid to edit.'
const STORY = [
  'Syed started building websites after a business degree, then trained in front-end development and UX at the University of Birmingham. After working as a web developer at a Birmingham marketing agency, he set up Devflow in 2025.',
  'Every Devflow site is built to be fast, easy to update and found on Google and AI search.',
]
const PHOTO = './images/service-web-design.webp'
const VALUES = [
  { title: 'One point of contact', text: 'You talk to the person building your site, every time.' },
  { title: 'Honest timelines', text: 'Dates we can keep. If anything changes, you hear first.' },
  { title: 'Built to hand over', text: 'Clean structure, documented CMS and a recorded walkthrough.' },
  { title: 'Fixed price, agreed upfront', text: 'You get a clear quote within 24 hours of our call. No hourly billing, no surprise invoices.' },
]

export default function AboutStudio() {
  return <Responsive id="studio" className="bg-[#0A0A0A]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={2270} className="text-[#FCFCFA]">
      <p className="text-[15px] font-medium uppercase tracking-[0.02em] text-[#A3A3A3]" style={at(66, 150)}>
        Why Devflow exists
      </p>
      <div style={at(434, 134, 1040)}>
        <Statement className="text-[58px] leading-[66px] tracking-[-0.027em]" />
      </div>
      {STORY.map((text, i) => (
        <Reveal key={text} delay={i * 120} style={at(434 + i * 566, 574, 500)}>
          <p className="text-[18px] leading-[27px] tracking-[-0.01em] text-[#C9C9C6]">{text}</p>
        </Reveal>
      ))}
      <Reveal style={at(66, 800, 1468, 720)}>
        <Photo />
      </Reveal>
      <p className="text-[15px] font-medium uppercase tracking-[0.02em] text-[#A3A3A3]" style={at(66, 1626)}>
        How we work
      </p>
      {VALUES.map((value, i) => (
        <Reveal key={value.title} delay={(i % 2) * 120} style={at(434 + (i % 2) * 558, 1620 + Math.floor(i / 2) * 258, 542, 242)}>
          <ValueCard index={i} />
        </Reveal>
      ))}
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] py-[72px] text-[#FCFCFA]">
      <p className="mb-[18px] text-[14px] font-medium uppercase tracking-[0.02em] text-[#A3A3A3]">Why Devflow exists</p>
      <Statement className="text-[31px] leading-[37px] tracking-[-0.022em]" />
      {STORY.map((text) => (
        <Reveal key={text} className="mt-[22px]">
          <p className="text-[17px] leading-[26px] text-[#C9C9C6]">{text}</p>
        </Reveal>
      ))}
      <Reveal className="mt-[40px] h-[240px]">
        <Photo />
      </Reveal>
      <p className="mb-[18px] mt-[56px] text-[14px] font-medium uppercase tracking-[0.02em] text-[#A3A3A3]">How we work</p>
      <div className="flex flex-col gap-[12px]">
        {VALUES.map((value, i) => (
          <Reveal key={value.title}>
            <ValueCard index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Statement({ className }: { className: string }) {
  const [ref, y, vh] = useSectionScroll<HTMLParagraphElement>()
  const words = STATEMENT.split(' ')
  // Starts when the paragraph is 85% down the screen, ends when its top reaches 25%.
  const progress = prefersReducedMotion() ? 1 : clamp01((y + vh * 0.85) / (vh * 0.6))
  return (
    <p ref={ref} className={`font-medium ${className}`}>
      {words.map((word, i) => (
        <span key={i} style={{ opacity: 0.32 + 0.68 * clamp01(progress * words.length * 1.1 - i), transition: 'opacity 250ms' }}>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

function Photo() {
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  const shift = prefersReducedMotion() ? 0 : Math.max(-1, Math.min(1, y / vh)) * 7
  return (
    <div ref={ref} className="h-full w-full overflow-hidden rounded-[14px]">
      <img src={PHOTO} alt="A Devflow website open on a laptop and a phone" className="h-full w-full object-cover" style={{ transform: `translateY(${shift}%) scale(1.16)` }} />
    </div>
  )
}

function ValueCard({ index }: { index: number }) {
  const { title, text } = VALUES[index]
  return (
    <article className="group/value relative flex h-full min-h-[190px] flex-col justify-between gap-[28px] overflow-hidden rounded-[14px] border border-[#2A2A2A] p-[26px] transition-colors duration-500 hover:border-[#0BB365]">
      <div className="flex items-start justify-between">
        <h3 className="text-[31px] font-medium leading-[36px] tracking-[-0.022em] max-md:text-[25px] max-md:leading-[30px]">{title}</h3>
        <span className="flex gap-[4px] pt-[10px]" aria-hidden="true">
          {VALUES.map((_, i) => (
            <span
              key={i}
              className={`h-[6px] w-[6px] rounded-full transition-transform duration-500 group-hover/value:-translate-y-[4px] ${i <= index ? 'bg-[#0BB365]' : 'bg-[#3A3A3A]'}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </span>
      </div>
      <p className="max-w-[400px] text-[17px] leading-[25px] text-[#C9C9C6]">{text}</p>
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

const at = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
})

function Artboard({ height, className = '', children }: { height: number; className?: string; children: ReactNode }) {
  const scale = useDesignScale()
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ height: height * scale }}>
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: 1600, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

function Responsive({
  id,
  className = '',
  desktop,
  mobile,
}: {
  id?: string
  className?: string
  desktop: ReactNode
  mobile: ReactNode
}) {
  useGoogleFonts()
  const isDesktop = useIsDesktop()
  return (
    <section id={id} className={`font-['Inter_Tight',Inter,sans-serif] text-[#0A0A0A] antialiased ${className}`}>
      {isDesktop ? desktop : mobile}
    </section>
  )
}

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
