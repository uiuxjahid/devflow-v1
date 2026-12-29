/**
 * About proof — client logo tiles, numbers that count up, and industries
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const LOGOS = [
  { name: 'Earth Security', src: './images/logo-earth-security.webp', height: 27 },
  { name: 'Actuways', src: './images/logo-actuways.webp', height: 44 },
  { name: 'Horizon Collective', src: './images/logo-horizon.webp', height: 38 },
  { name: 'Rapid Retail', src: './images/logo-rapid-retail.webp', height: 58 },
  { name: 'Genflow', src: './images/logo-genflow.webp', height: 22 },
  { name: 'MorningAI', src: './images/logo-morningai.webp', height: 32 },
  { name: 'ATMGeeks', src: './images/logo-atmgeeks.webp', height: 40 },
  { name: 'The Signal Group', src: './images/logo-signal.webp', height: 30 },
  { name: 'Crux Academy', src: './images/logo-crux.webp', height: 54 },
]
const STATS = [
  { value: 200, suffix: '+', label: 'Websites launched' },
  { value: 8, suffix: '+ yrs', label: 'On Webflow' },
  { value: 100, suffix: '%', label: 'Upwork Job Success' },
  { value: 2025, suffix: '', label: 'Devflow Ltd founded' },
]
const INDUSTRIES = ['Hospitality', 'Real estate', 'Construction', 'Fintech', 'SaaS', 'Healthcare & clinics', 'Legal & professional services', 'Education']

export default function AboutStats() {
  return <Responsive id="numbers" className="bg-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={960}>
      <div style={at(0, 30, 1600)}>
        <Tiles size={196} />
      </div>
      <div className="grid grid-cols-4" style={at(66, 330, 1468)}>
        {STATS.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </div>
      <Reveal style={at(66, 620, 380)}>
        <h2 className="text-[48px] font-medium leading-[52px] tracking-[-0.027em]">Industries <span className="text-[#8E8E8B]">we know well</span></h2>
      </Reveal>
      <Reveal delay={150} style={at(533, 622, 1001)}>
        <Industries />
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="pb-[72px]">
      <Tiles size={136} />
      <div className="mt-[48px] grid grid-cols-2 gap-x-[16px] gap-y-[34px] px-[20px]">
        {STATS.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </div>
      <div className="mt-[56px] px-[20px]">
        <h2 className="mb-[20px] text-[34px] font-medium leading-[38px] tracking-[-0.027em]">Industries <span className="text-[#8E8E8B]">we know well</span></h2>
        <Industries />
      </div>
    </div>
  )
}

function Tiles({ size }: { size: number }) {
  return (
    <Marquee seconds={48} copies={3}>
      {LOGOS.map((logo) => (
        <span key={logo.name} className="mr-[16px] grid place-items-center rounded-[14px] bg-[#F3F3F3]" style={{ width: size, height: size }}>
          <img src={logo.src} alt={logo.name} style={{ height: (logo.height * size) / 230, maxWidth: size * 0.72 }} className="w-auto object-contain" />
        </span>
      ))}
    </Marquee>
  )
}

function Stat({ value, suffix, label }: (typeof STATS)[number]) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  const [shown, setShown] = useState(prefersReducedMotion() ? value : 0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!inView) return setShown(0)
    let frame = 0
    const begin = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - begin) / 1500)
      setShown(Math.round(value * (1 - Math.pow(1 - t, 4))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])
  return (
    <div ref={ref} className="border-t border-[#0A0A0A] pt-[20px] md:mr-[24px]">
      <p className="text-[96px] font-medium leading-[96px] tracking-[-0.036em] tabular-nums max-md:text-[54px] max-md:leading-[56px]" aria-label={`${value}${suffix}`}>
        {shown}
        <span className={suffix.length > 2 ? 'text-[56px] leading-[0] tracking-[-0.03em] max-md:text-[30px]' : ''}>{suffix}</span>
      </p>
      <p className="mt-[8px] text-[17px] text-[#5C5C5C] max-md:text-[15px]">{label}</p>
    </div>
  )
}

function Industries() {
  return (
    <ul className="flex flex-wrap gap-[10px]">
      {INDUSTRIES.map((industry) => (
        <li
          key={industry}
          className="rounded-full border border-[#DEDEDA] px-[26px] text-[24px] font-medium leading-[58px] tracking-[-0.018em] transition-colors duration-300 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FCFCFA] max-md:px-[16px] max-md:text-[16px] max-md:leading-[40px] max-md:tracking-[-0.01em]"
        >
          {industry}
        </li>
      ))}
    </ul>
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
