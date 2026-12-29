/**
 * Client logos — "Trusted by teams at" marquee
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const LOGOS = [
  { name: 'Earth Security', src: './images/logo-earth-security.webp', height: 30 },
  { name: 'Actuways', src: './images/logo-actuways.webp', height: 46 },
  { name: 'Horizon Collective', src: './images/logo-horizon.webp', height: 42 },
  { name: 'Rapid Retail', src: './images/logo-rapid-retail.webp', height: 62 },
  { name: 'Genflow', src: './images/logo-genflow.webp', height: 25 },
  { name: 'MorningAI', src: './images/logo-morningai.webp', height: 36 },
  { name: 'Pure Growth', src: './images/logo-pure-growth.webp', height: 17 },
  { name: 'ATMGeeks', src: './images/logo-atmgeeks.webp', height: 46 },
  { name: 'The Signal Group', src: './images/logo-signal.webp', height: 34 },
  { name: 'Crux Academy', src: './images/logo-crux.webp', height: 56 },
]

export default function ClientLogos() {
  return (
    <Responsive
      className="bg-[#FCFCFA]"
      desktop={
        <Artboard height={230}>
          <Reveal style={at(0, 44, 1600)}>
            <p className="text-center text-[15px] text-[#5C5C5C]">Trusted by teams at</p>
          </Reveal>
          <div style={at(0, 98, 1600)}>
            <Row />
          </div>
        </Artboard>
      }
      mobile={
        <div className="py-[34px]">
          <p className="mb-[18px] text-center text-[14px] text-[#5C5C5C]">Trusted by teams at</p>
          <Row size={0.7} />
        </div>
      }
    />
  )
}

function Row({ size = 1 }: { size?: number }) {
  return (
    <Marquee seconds={44} copies={3}>
      {LOGOS.map((logo) => (
        <span key={logo.name} className="flex items-center" style={{ height: 70 * size, paddingRight: 84 * size }}>
          <img
            src={logo.src}
            alt={logo.name}
            className="w-auto max-w-none opacity-60 transition-opacity duration-300 hover:opacity-100"
            style={{ height: logo.height * size }}
          />
        </span>
      ))}
    </Marquee>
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

function Marquee({
  children,
  seconds = 36,
  copies = 3,
  className = '',
}: {
  children: ReactNode
  seconds?: number
  copies?: number
  className?: string
}) {
  const track = useRef<HTMLDivElement>(null)
  const animation = useRef<Animation | null>(null)
  useEffect(() => {
    if (!track.current || prefersReducedMotion()) return
    animation.current = track.current.animate(
      [{ transform: 'translateX(0)' }, { transform: `translateX(-${100 / copies}%)` }],
      { duration: seconds * 1000, iterations: Infinity },
    )
    return () => animation.current?.cancel()
  }, [seconds, copies])
  return (
    <div
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => animation.current?.pause()}
      onMouseLeave={() => animation.current?.play()}
    >
      <div ref={track} className="flex w-max">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} className="flex shrink-0" aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </div>
    </div>
  )
}
