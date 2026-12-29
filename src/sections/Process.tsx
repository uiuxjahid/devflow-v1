/**
 * How we work — the pinned headline splits open and the four steps scroll through the gap
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const TITLE = 'From first call to live site in four steps'
const INTRO = 'A clear process with a staging link from week one, so you see progress, not promises.'
const STEPS = [
  { title: 'Discovery & strategy', text: 'A free 30-minute call, then a fixed quote and plan within 24 hours.', when: 'Week 0', Art: CalendarArt },
  { title: 'Design & prototype', text: 'Wireframes and a clickable Figma design you approve before we build.', when: 'Week 1–2', Art: DesignArt },
  { title: 'Webflow build', text: 'Responsive pages, CMS and interactions on a staging link you can review.', when: 'Week 2–3', Art: BuildArt },
  { title: 'SEO, AEO & launch', text: 'QA, redirects, schema and Search Console, then launch and a recorded handover.', when: 'Week 3–4', Art: LaunchArt },
]
const CARD_W = 480
const CARD_H = 560
const GAP = 44

export default function Process() {
  return <Responsive id="process" className="bg-[#F3F3F3]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  const scale = useDesignScale()
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  const stack = STEPS.length * CARD_H + (STEPS.length - 1) * GAP
  const start = vh * 0.92
  const height = start + stack * scale + Math.max(vh - CARD_H * scale, 0) / 2 + 60 * scale
  // The headline opens while the first card travels from the bottom edge to the middle of the screen.
  const raw = clamp01((y - vh * 0.1) / (vh * 0.42))
  const open = prefersReducedMotion() ? 1 : 1 - Math.pow(1 - raw, 3)
  const shift = open * 262

  return (
    <div ref={ref} className="relative" style={{ height }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <h2 className="sr-only">{TITLE}</h2>
        <div
          className="absolute left-0 top-1/2 origin-top-left"
          style={{ width: 1600, height: 0, transform: `scale(${scale})` }}
          aria-hidden="true"
        >
          <div className="absolute left-0 w-[1600px] text-center transition-opacity duration-500" style={{ top: -210, opacity: raw > 0.35 ? 0 : 1 }}>
            <Tag>How we work</Tag>
          </div>
          <div
            className="absolute right-[812px] top-[-84px] whitespace-nowrap text-right text-[76px] font-medium leading-[84px] tracking-[-0.03em]"
            style={{ transform: `translateX(${-shift}px)` }}
          >
            From first call
            <br />
            <span className="text-[#8E8E8B]">in four</span>
          </div>
          <div
            className="absolute left-[812px] top-[-84px] whitespace-nowrap text-left text-[76px] font-medium leading-[84px] tracking-[-0.03em]"
            style={{ transform: `translateX(${shift}px)` }}
          >
            to live site
            <br />
            <span className="text-[#8E8E8B]">steps</span>
          </div>
          <p
            className="absolute left-[560px] top-[112px] w-[480px] text-center text-[19px] leading-[28px] text-[#5C5C5C] transition-opacity duration-500"
            style={{ opacity: raw > 0.35 ? 0 : 1 }}
          >
            {INTRO}
          </p>
        </div>
      </div>
      <div
        className="absolute left-0 origin-top-left"
        style={{ top: start, width: 1600, height: stack, transform: `scale(${scale})` }}
      >
        {STEPS.map((step, i) => (
          <div key={step.title} style={at((1600 - CARD_W) / 2, i * (CARD_H + GAP), CARD_W, CARD_H)}>
            <Card index={i} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] pb-[72px]">
      <Reveal>
        <Tag>How we work</Tag>
      </Reveal>
      <Reveal delay={150} className="mt-[18px]">
        <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]">From first call to live site <span className="text-[#8E8E8B]">in four steps</span></h2>
      </Reveal>
      <Reveal delay={250} className="mt-[14px]">
        <p className="text-[17px] leading-[25px] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      <div className="mt-[30px] flex flex-col gap-[14px]">
        {STEPS.map((step, i) => (
          <div key={step.title} className="sticky h-[430px]" style={{ top: 84 + i * 12 }}>
            <Card index={i} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Card({ index }: { index: number }) {
  const { title, text, when, Art } = STEPS[index]
  const [ref, inView] = useInView<HTMLElement>(0.45)
  const on = inView || prefersReducedMotion()
  return (
    <article ref={ref} className="h-full rounded-[22px] bg-white p-[10px] shadow-[0_24px_60px_-40px_rgba(10,10,10,0.35)]">
      <div className="flex h-full flex-col rounded-[14px] border border-[#EDEDEA] p-[24px]">
        <div className="flex items-center justify-between">
          <h3 className="text-[29px] font-medium leading-[34px] tracking-[-0.022em] max-md:text-[24px]">{title}</h3>
          <span className="flex gap-[7px]" aria-label={`Step ${index + 1} of ${STEPS.length}`} role="img">
            {STEPS.map((_, i) => (
              <Spark key={i} on={i <= index} />
            ))}
          </span>
        </div>
        <div className="grid min-h-0 flex-1 place-items-center py-[12px]">
          <Art on={on} />
        </div>
        <p className="text-[18px] leading-[26px] tracking-[-0.01em] text-[#5C5C5C] max-md:text-[16px] max-md:leading-[23px]">{text}</p>
        <p className="mt-[14px] flex items-center gap-[8px] text-[14px] font-medium">
          <span className="h-[7px] w-[7px] rounded-full bg-[#0BB365]" />
          {when}
        </p>
      </div>
    </article>
  )
}

function Spark({ on }: { on: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M9 0c.7 5.600 3.400 8.300 9 9-5.600.7-8.300 3.400-9 9-.7-5.600-3.400-8.300-9-9 5.600-.7 8.300-3.400 9-9z" fill={on ? '#0A0A0A' : '#CFCFCB'} />
    </svg>
  )
}

/* ------------------------------------------------------------- illustrations */

const EASE = 'cubic-bezier(0.16,1,0.3,1)'
const move = (on: boolean, from: string, delay = 0, origin = 'center'): CSSProperties => ({
  transform: on ? 'none' : from,
  opacity: on ? 1 : 0,
  transition: `transform 900ms ${EASE} ${on ? delay : 0}ms, opacity 500ms ${on ? delay : 0}ms`,
  transformBox: 'fill-box',
  transformOrigin: origin,
})
const ART = 'h-full max-h-[280px] w-full'

function CalendarArt({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 320 260" className={ART} fill="none" stroke="#0A0A0A" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="62" y="38" width="176" height="180" rx="18" fill="#fff" />
      <path d="M62 56a18 18 0 0 1 18-18h140a18 18 0 0 1 18 18v28H62z" fill="#0A0A0A" />
      <path d="M104 26v24M196 26v24" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 84 + (i % 4) * 36
        const yy = 102 + Math.floor(i / 4) * 27
        return i === 6 ? (
          <g key={i} style={move(on, 'scale(0)', 350)}>
            <rect x={x - 5} y={yy - 5} width="34" height="28" rx="8" fill="#0BB365" />
            <path d={`m${x + 4} ${yy + 9} 6 6 10-11`} />
          </g>
        ) : (
          <rect key={i} x={x} y={yy} width="24" height="18" rx="5" stroke="#D9D9D5" strokeWidth="2.500" />
        )
      })}
      <g style={move(on, 'translate(30px,24px) scale(0.6)', 550, 'left bottom')}>
        <path d="M206 128h70a14 14 0 0 1 14 14v38a14 14 0 0 1-14 14h-46l-20 18v-18h-4a14 14 0 0 1-14-14v-38a14 14 0 0 1 14-14z" fill="#0A0A0A" />
        <text x="241" y="170" fill="#FCFCFA" stroke="none" textAnchor="middle" fontSize="24" fontWeight="600" letterSpacing="-1">
          30 min
        </text>
      </g>
    </svg>
  )
}

function DesignArt({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 320 260" className={ART} fill="none" stroke="#0A0A0A" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="40" y="36" width="200" height="150" rx="16" fill="#fff" />
      <path d="M40 66h200" />
      <path d="M56 51h.1M70 51h.1M84 51h.1" strokeWidth="7" />
      <g style={move(on, 'translateY(16px)', 150)}>
        <rect x="58" y="82" width="76" height="12" rx="6" fill="#0A0A0A" stroke="none" />
        <rect x="58" y="102" width="56" height="8" rx="4" fill="#D9D9D5" stroke="none" />
        <rect x="58" y="116" width="64" height="8" rx="4" fill="#D9D9D5" stroke="none" />
        <rect x="58" y="142" width="46" height="20" rx="10" fill="#0BB365" stroke="none" />
      </g>
      <g style={move(on, 'scale(0.4)', 300)}>
        <path d="M156 156c4-44 24-62 62-66" stroke="#146EF5" pathLength={1} />
        <rect x="149" y="149" width="14" height="14" fill="#fff" stroke="#146EF5" />
        <rect x="211" y="83" width="14" height="14" fill="#fff" stroke="#146EF5" />
      </g>
      <g style={move(on, 'translate(34px,40px)', 450)}>
        <path d="m206 134 62 24-28 10-11 28z" fill="#0A0A0A" />
        <rect x="236" y="196" width="68" height="28" rx="8" fill="#0A0A0A" stroke="none" />
        <text x="270" y="215.500" fill="#FCFCFA" stroke="none" textAnchor="middle" fontSize="15" fontWeight="500">
          Design
        </text>
      </g>
    </svg>
  )
}

function BuildArt({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 320 260" className={ART} fill="none" stroke="#0A0A0A" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="36" y="34" width="206" height="138" rx="14" fill="#fff" />
      <path d="M36 146h206v12a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14z" fill="#0A0A0A" />
      <path d="M122 172l-7 30h48l-7-30M98 204h82" />
      {[
        [56, 54, 70],
        [70, 72, 96],
        [70, 90, 60],
        [84, 108, 104],
        [56, 126, 44],
      ].map(([x, yy, w], i) => (
        <rect key={yy} x={x} y={yy} width={w} height="8" rx="4" fill={i === 1 ? '#0BB365' : i === 3 ? '#146EF5' : '#D9D9D5'} stroke="none" style={move(on, 'scaleX(0)', 120 + i * 90, 'left')} />
      ))}
      <g style={move(on, 'translateY(46px)', 480)}>
        <rect x="206" y="96" width="78" height="128" rx="14" fill="#fff" />
        <path d="M206 206h78v4a14 14 0 0 1-14 14h-50a14 14 0 0 1-14-14z" fill="#0A0A0A" />
        <path d="m234 142-12 12 12 12M256 142l12 12-12 12M249 136l-8 36" />
      </g>
    </svg>
  )
}

function LaunchArt({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 320 260" className={ART} fill="none" stroke="#0A0A0A" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g style={move(on, 'translate(-90px,90px)', 100)}>
        <path d="M150 150c-6-46 28-98 92-116 4 62-34 112-80 128z" fill="#fff" />
        <path d="M214 46c8 8 17 15 27 18 2-10 2-20 1-30-10 3-19 7-28 12z" fill="#0A0A0A" />
        <circle cx="196" cy="94" r="15" fill="#0BB365" />
        <path d="M152 118c-22-4-42 6-54 28l44 4zM180 154c8 22 0 42-20 56l-8-46z" fill="#0A0A0A" />
        <path d="M134 168c-20 2-32 16-36 44 26-6 40-18 44-36z" fill="#FF5A36" />
      </g>
      {[
        [82, 62, 9],
        [266, 146, 11],
        [58, 122, 6],
        [236, 206, 7],
        [120, 34, 5],
        [290, 96, 5],
      ].map(([x, yy, r], i) => (
        <path
          key={i}
          d={`M${x} ${yy - r}q1 ${r - 1} ${r} ${r}q-${r - 1} 1-${r} ${r}q-1-${r - 1}-${r}-${r}q${r - 1}-1 ${r}-${r}z`}
          fill="#0A0A0A"
          stroke="none"
          style={move(on, 'scale(0) rotate(90deg)', 400 + i * 80)}
        />
      ))}
    </svg>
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
