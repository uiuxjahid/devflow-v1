/**
 * Services — full-width rows, a dark image panel wipes up over the hovered row
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const TITLE = 'Everything you need to *launch on Webflow*'
const INTRO = 'One team for design, build, migration and SEO, so nothing gets lost between suppliers.'
const SERVICES = [
  { name: 'Web Design', href: '#service-web-design', text: 'Custom website design in Figma, built around how your customers buy.', image: './images/service-web-design.webp', position: '50% 40%' },
  { name: 'Webflow Development', href: '#service-webflow-development', text: 'Fast, responsive Webflow builds with a CMS your team can edit.', image: './images/service-webflow.webp', position: '50% 55%' },
  { name: 'Figma to Webflow', href: '#service-figma-to-webflow', text: 'Your approved Figma design, built pixel-perfect in Webflow.', image: './images/service-figma.webp', position: '50% 45%' },
  { name: 'Webflow Migration', href: '#service-webflow-migration', text: 'Move from WordPress, Wix or Squarespace without losing rankings.', image: './images/service-migration.webp', position: '50% 50%' },
  { name: 'SEO & AEO', href: '#service-seo-aeo', text: 'Get found on Google and recommended by AI search tools.', image: './images/service-seo.webp', position: '50% 50%' },
]

export default function Services() {
  return <Responsive id="services" className="bg-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  const [active, setActive] = useState<number | null>(null)
  return (
    <Artboard height={1540}>
      <Reveal style={at(66, 140)}>
        <Tag>Services</Tag>
      </Reveal>
      <Reveal delay={200} style={at(66, 196, 960)}>
        <h2 className="text-[96px] font-medium leading-[100px] tracking-[-0.03em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Reveal delay={300} style={at(1120, 336, 414)}>
        <p className="text-[20px] leading-[30px] tracking-[-0.01em] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      <div style={at(0, 480, 1600)} onPointerLeave={() => setActive(null)}>
        {SERVICES.map((service, i) => (
          <Row key={service.name} index={i} active={active === i} onActivate={() => setActive(i)} />
        ))}
        <div className="h-px bg-[#0A0A0A]/20" />
      </div>
    </Artboard>
  )
}

function Row({ index, active, onActivate }: { index: number; active: boolean; onActivate: () => void }) {
  const service = SERVICES[index]
  const words = (
    <>
      <span className="absolute left-[66px] top-[52px] flex items-start gap-[14px] text-[56px] font-medium leading-[64px] tracking-[-0.027em]">
        {service.name}
        <span className="mt-[8px] text-[14px] font-normal leading-none tracking-normal opacity-60">0{index + 1}</span>
      </span>
      <span className="absolute left-[1120px] top-[60px] w-[414px] text-[19px] leading-[28px] tracking-[-0.01em]">{service.text}</span>
    </>
  )
  return (
    <a
      href={service.href}
      aria-label={`${service.name}: ${service.text}`}
      onPointerEnter={onActivate}
      onFocus={onActivate}
      className="relative block border-t border-[#0A0A0A]/20 outline-none transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ height: active ? 296 : 170 }}
    >
      {words}
      {/* The same words in white sit inside the panel, so they change colour exactly where the panel edge passes. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden bg-[#0A0A0A] text-[#FCFCFA] transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ clipPath: active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
      >
        <img
          src={service.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover brightness-[0.38] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ objectPosition: service.position, transform: active ? 'scale(1.02)' : 'translateY(24%) scale(1.15)' }}
        />
        {words}
        <span className="absolute bottom-[34px] right-[66px] flex h-[62px] items-center gap-[16px] overflow-hidden text-[54px] font-medium leading-[62px] tracking-[-0.027em]">
          <span
            className="flex items-center gap-[16px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: active ? 'none' : 'translateY(110%)', transitionDelay: active ? '120ms' : '0ms' }}
          >
            View service
            <span className="text-[#0BB365]">
              <ArrowIcon size={44} />
            </span>
          </span>
        </span>
      </span>
    </a>
  )
}

function Mobile() {
  return (
    <div className="pt-[72px]">
      <div className="px-[20px]">
        <Reveal>
          <Tag>Services</Tag>
        </Reveal>
        <Reveal delay={150} className="mt-[18px]">
          <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]"><Focus text={TITLE} /></h2>
        </Reveal>
        <Reveal delay={250} className="mt-[14px]">
          <p className="text-[17px] leading-[25px] text-[#5C5C5C]">{INTRO}</p>
        </Reveal>
      </div>
      <div className="mt-[36px]">
        {SERVICES.map((service, i) => (
          <MobileRow key={service.name} index={i} />
        ))}
      </div>
    </div>
  )
}

/** Phones have no hover, so the image opens as the row scrolls into view. */
function MobileRow({ index }: { index: number }) {
  const service = SERVICES[index]
  const [ref, inView] = useInView<HTMLAnchorElement>(0.35)
  return (
    <a ref={ref} href={service.href} className="block border-t border-[#0A0A0A]/20">
      <div className="px-[20px] pb-[18px] pt-[24px]">
        <h3 className="flex items-start gap-[8px] text-[30px] font-medium leading-[34px] tracking-[-0.022em]">
          {service.name}
          <span className="mt-[4px] text-[12px] font-normal leading-none tracking-normal text-[#5C5C5C]">0{index + 1}</span>
        </h3>
        <p className="mt-[8px] text-[16px] leading-[23px] text-[#5C5C5C]">{service.text}</p>
      </div>
      <div
        className="relative h-[170px] overflow-hidden bg-[#0A0A0A] transition-[clip-path] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ clipPath: inView ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }}
      >
        <img src={service.image} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[0.5]" style={{ objectPosition: service.position }} />
        <span className="absolute bottom-[16px] right-[20px] flex items-center gap-[8px] text-[26px] font-medium tracking-[-0.022em] text-[#FCFCFA]">
          View service <ArrowIcon size={22} />
        </span>
      </div>
    </a>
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

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
