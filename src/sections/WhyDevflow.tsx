/**
 * Why Devflow — four reasons, the highlighted card follows the pointer
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const TITLE = 'Why UK businesses *choose Devflow*'
const REASONS = [
  { title: 'Fixed price, agreed upfront', text: 'You get a clear quote within 24 hours of our call. No hourly billing, no surprise invoices.' },
  { title: 'Live in 2–4 weeks', text: 'Most sites launch in 2–4 weeks. Larger CMS builds take 6–8. You get dates you can plan around.' },
  { title: 'Easy for your team to edit', text: 'Clean CMS and a recorded walkthrough, so you can update pages without calling a developer.' },
  { title: 'Found on Google and AI search', text: 'SEO, schema and AEO built in from day one, not bolted on after launch.' },
]

export default function WhyDevflow() {
  return <Responsive id="why" className="bg-[#F3F3F3]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  const [active, setActive] = useState(0)
  return (
    <Artboard height={840}>
      <Reveal style={at(66, 140)}>
        <Tag>Why us</Tag>
      </Reveal>
      <Reveal delay={200} style={at(66, 196, 800)}>
        <h2 className="text-[80px] font-medium leading-[84px] tracking-[-0.03em]"><Focus text={TITLE} /></h2>
      </Reveal>
      {REASONS.map((reason, i) => (
        <Reveal key={reason.title} delay={i * 100} style={at(66 + i * 372, 440, 352, 280)}>
          <Card index={i} active={active === i} onActivate={() => setActive(i)} />
        </Reveal>
      ))}
    </Artboard>
  )
}

function Mobile() {
  const [active, setActive] = useState(0)
  return (
    <div className="px-[20px] py-[72px]">
      <Reveal>
        <Tag>Why us</Tag>
      </Reveal>
      <Reveal delay={150} className="mt-[18px]">
        <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <div className="mt-[30px] flex flex-col gap-[12px]">
        {REASONS.map((reason, i) => (
          <Reveal key={reason.title} className="h-[220px]">
            <Card index={i} active={active === i} onActivate={() => setActive(i)} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Card({ index, active, onActivate }: { index: number; active: boolean; onActivate: () => void }) {
  const { title, text } = REASONS[index]
  return (
    <article
      onPointerEnter={onActivate}
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] bg-white p-[28px] transition-colors duration-500 ${active ? 'text-[#FCFCFA]' : ''}`}
    >
      <span
        className="absolute inset-0 bg-[#0A0A0A] transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ clipPath: active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
      />
      <div className="relative flex items-start justify-between gap-[16px]">
        <h3 className="max-w-[230px] text-[27px] font-medium leading-[32px] tracking-[-0.02em]">{title}</h3>
        <span className={`text-[14px] ${active ? 'text-[#A3A3A3]' : 'text-[#5C5C5C]'}`}>/0{index + 1}</span>
      </div>
      <p className={`relative text-[16px] leading-[24px] transition-colors duration-500 ${active ? 'text-[#C9C9C6]' : 'text-[#5C5C5C]'}`}>{text}</p>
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

/** Heading text; the part between *stars* is the focus words, shown in grey. */
function Focus({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <span key={i} className="text-[#8E8E8B]">{part}</span> : part))}
    </>
  )
}
