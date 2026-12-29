/**
 * About hero — full-screen photo, headline letters come into focus one by one
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const IMAGE = './images/about-hero.webp'
const TITLE = ['A small Birmingham', 'Webflow studio, led', 'by its founder']
const INTRO =
  'Devflow was founded by Syed Mahbub, a Certified Webflow Partner with 8+ years building websites. You work directly with Syed on every project, with a small team of specialists when your project needs one.'
const FACES = [
  { src: './images/fionn.webp', focus: '50% 12%' },
  { src: './images/simone.webp', focus: '50% 25%' },
  { src: './images/dan.webp', focus: '50% 12%' },
]

export default function AboutHero() {
  return <Responsive id="top" className="bg-[#0A0A0A]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={960} className="text-[#FCFCFA]">
      <Photo />
      <div style={at(62, 440, 1300)}>
        <Title className="text-[116px] leading-[112px] tracking-[-0.036em]" />
      </div>
      <Reveal delay={900} style={at(66, 816, 720)}>
        <p className="text-[19px] leading-[28px] tracking-[-0.01em] text-[#D9D9D5]">{INTRO}</p>
      </Reveal>
      <Reveal delay={1000} style={at(934, 832, 600)}>
        <Trust />
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-[20px] pb-[32px] pt-[120px] text-[#FCFCFA]">
      <Photo />
      <div className="relative">
        <Title className="text-[47px] leading-[47px] tracking-[-0.036em]" wrap />
        <Reveal delay={600} className="mt-[20px]">
          <p className="text-[17px] leading-[25px] text-[#D9D9D5]">{INTRO}</p>
        </Reveal>
        <div className="mt-[26px]">
          <Trust />
        </div>
      </div>
    </div>
  )
}

function Photo() {
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  const drift = prefersReducedMotion() ? 0 : Math.max(0, Math.min(1, y / vh)) * 14
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <img src={IMAGE} alt="" className="h-full w-full object-cover object-top grayscale" style={{ transform: `translateY(${drift}%)` }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(252,252,250,0.94)_0%,rgba(252,252,250,0.7)_9%,rgba(120,120,118,0.2)_20%,rgba(10,10,10,0.25)_30%,rgba(10,10,10,0.5)_50%,#0A0A0A_100%)]" />
    </div>
  )
}

function Title({ className, wrap = false }: { className: string; wrap?: boolean }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setOn(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  const shown = on || prefersReducedMotion()
  let count = 0
  return (
    <h1 aria-label={TITLE.join(' ')} className={`font-medium ${className}`}>
      {TITLE.map((line, row) => (
        <span key={line} aria-hidden="true" className={`${wrap ? 'inline' : 'block whitespace-nowrap'} ${row === 2 ? 'text-[#A9A9A5]' : ''}`}>
          {line.split(' ').map((word) => (
            <span key={word} className="inline-block whitespace-nowrap">
              {[...word].map((letter, i) => (
                <span
                  key={i}
                  className="inline-block"
                  style={{
                    opacity: shown ? 1 : 0,
                    filter: shown ? 'none' : 'blur(14px)',
                    transform: shown ? 'none' : 'translateX(18px)',
                    transition: `opacity 800ms, filter 900ms, transform 900ms cubic-bezier(0.16,1,0.3,1)`,
                    transitionDelay: `${200 + count++ * 18}ms`,
                  }}
                >
                  {letter}
                </span>
              ))}
              <span className="inline-block w-[0.22em]" />
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

function Trust() {
  return (
    <div className="flex items-center justify-end gap-[18px] max-md:justify-start">
      <span className="flex">
        {FACES.map((face) => (
          <img key={face.src} src={face.src} alt="" className="-ml-[12px] h-[46px] w-[46px] rounded-full border-2 border-[#0A0A0A] object-cover first:ml-0" style={{ objectPosition: face.focus }} />
        ))}
      </span>
      <span>
        <Stars />
        <span className="block whitespace-nowrap text-[14px] leading-[20px] text-[#D9D9D5]">100% Upwork Job Success</span>
      </span>
      <span className="max-md:hidden">
        <PartnerBadge />
      </span>
    </div>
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

function Stars({ size = 15, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-[3px] ${className}`} role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2 3 6.6 7.1.8-5.3 4.8 1.5 7.1L12 17.7l-6.3 3.6 1.5-7.1L1.900 9.400 9 8.600z" />
        </svg>
      ))}
    </span>
  )
}

function PartnerBadge() {
  return (
    <span className="inline-flex h-[54px] items-center gap-[10px] rounded-[10px] border border-[#E6E6E3] bg-white py-[8px] pl-[10px] pr-[16px] text-[#0A0A0A]">
      <span className="grid h-[32px] w-[32px] place-items-center rounded-[7px] bg-[#146EF5]">
        <svg width="20" height="13" viewBox="0 0 1080 674" fill="#fff" aria-hidden="true">
          <path d="M1080 0 735.400 673.700H411.700l144.200-279.200h-6.500C430.500 548.900 253 650.600 0 673.700V398.300s161.900-9.500 257-109.600H0V0h288.900v237.700l6.500-.1L413.400 0h218.500v236.100l6.500-.1L760.900 0z" />
        </svg>
      </span>
      <span className="flex flex-col text-left leading-none">
        <span className="text-[11px] text-[#5C5C5C]">Webflow</span>
        <span className="mt-[5px] text-[14px] font-semibold tracking-[-0.01em]">Certified Partner</span>
      </span>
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
