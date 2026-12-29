/**
 * About closing — two halves of one line slide together over Syed's portrait
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = 'https://www.devflow.co.uk/book-now'
const PHOTO = './images/syed.webp'
const CORNERS = ['Since 2025', 'Certified Webflow Partner', '200+ websites launched', 'Based in Birmingham']

export default function AboutCta() {
  return <Responsive id="book" className="bg-[#0A0A0A]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  const corner = 'text-[15px] uppercase tracking-[0.02em] text-[#A3A3A3]'
  return (
    <Artboard height={1010} className="text-[#FCFCFA]">
      <span className={corner} style={at(66, 60)}>{CORNERS[0]}</span>
      <span className={`text-right ${corner}`} style={at(1034, 60, 500)}>{CORNERS[1]}</span>
      <div style={at(0, 170, 1600, 560)}>
        <Closing size={184} photo={440} gap={-0.04} />
      </div>
      <Reveal style={at(0, 780, 1600)}>
        <div className="text-center">
          <Button href={BOOK_URL} tone="paper">
            Book a free 30-min call
          </Button>
        </div>
      </Reveal>
      <span className={corner} style={at(66, 926)}>{CORNERS[2]}</span>
      <span className={`text-right ${corner}`} style={at(1034, 926, 500)}>{CORNERS[3]}</span>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] py-[56px] text-[#FCFCFA]">
      <div className="h-[340px]">
        <Closing size={60} photo={250} gap={0} />
      </div>
      <div className="mt-[28px] text-center">
        <Button href={BOOK_URL} tone="paper">
          Book a free 30-min call
        </Button>
      </div>
      <div className="mt-[44px] grid grid-cols-2 gap-[10px] text-[12px] uppercase text-[#A3A3A3]">
        {CORNERS.map((text, i) => (
          <span key={text} className={i % 2 ? 'text-right' : ''}>{text}</span>
        ))}
      </div>
    </div>
  )
}

function Closing({ size, photo, gap }: { size: number; photo: number; gap: number }) {
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  // 0 while the block is entering at the bottom, 1 once it is centred.
  const raw = prefersReducedMotion() ? 1 : clamp01((y + vh * 0.95) / (vh * 0.75))
  const t = 1 - Math.pow(1 - raw, 3)
  return (
    <div ref={ref} className="relative grid h-full place-items-center overflow-hidden">
      <div className="absolute left-1/2 top-1/2 overflow-hidden rounded-[14px]" style={{ width: photo, height: photo * 1.25, transform: `translate(-50%,-50%) scale(${0.55 + 0.45 * t})` }}>
        <img src={PHOTO} alt="Syed Mahbub, founder of Devflow" className="h-full w-full object-cover" style={{ transform: `scale(${1.35 - 0.35 * t})` }} />
      </div>
      <h2 className="relative w-full self-end whitespace-nowrap font-medium tracking-[-0.036em]" style={{ fontSize: size, lineHeight: 1, paddingBottom: '0.12em' }}>
        <span className="block text-left" style={{ paddingLeft: '0.35em', transform: `translateX(${(1 - t) * -45}%)`, opacity: t }}>
          Book a call
        </span>
        <span className="block pr-[0.35em] text-right" style={{ marginTop: `${gap}em`, transform: `translateX(${(1 - t) * 45}%)`, opacity: t }}>
          with Syed
        </span>
      </h2>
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
