/**
 * Service detail 8 — the other four services
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const SERVICES = [
  { slug: 'web-design', name: 'Web Design', price: 'from £3,500', image: './images/service-web-design.webp' },
  { slug: 'webflow-development', name: 'Webflow Development', price: 'from £1,500', image: './images/service-webflow.webp' },
  { slug: 'figma-to-webflow', name: 'Figma to Webflow', price: 'from £1,500', image: './images/service-figma.webp' },
  { slug: 'webflow-migration', name: 'Webflow Migration', price: 'from £2,500', image: './images/service-migration.webp' },
  { slug: 'seo-aeo', name: 'SEO & AEO', price: 'Audit from £750', image: './images/service-seo.webp' },
]

export default function ServiceRelated({ slug = 'web-design' }: { slug?: string }) {
  return (
    <Flow className="bg-[#FCFCFA]">
      <div className="border-t border-[#DEDEDA] px-[66px] pb-[140px] pt-[90px] max-md:px-[20px] max-md:pb-[72px] max-md:pt-[56px]">
        <Reveal>
          <h2 className="text-[48px] font-medium leading-[54px] tracking-[-0.027em] max-md:text-[34px] max-md:leading-[38px]">Related <span className="text-[#8E8E8B]">services</span></h2>
        </Reveal>
        <div className="mt-[40px] grid grid-cols-4 gap-[20px] max-md:mt-[24px] max-md:grid-cols-1 max-md:gap-[10px]">
          {SERVICES.filter((service) => service.slug !== slug).map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <a
                href={`#service-${service.slug}`}
                className="group relative flex h-[260px] flex-col justify-between overflow-hidden rounded-[14px] border border-[#DEDEDA] bg-white p-[26px] transition-colors duration-500 hover:text-[#FCFCFA] focus-visible:text-[#FCFCFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0BB365] max-md:h-[120px] max-md:p-[20px]"
              >
                <span aria-hidden="true" className="absolute inset-0 bg-[#0A0A0A] transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)]">
                  <img src={service.image} alt="" className="h-full w-full object-cover brightness-[0.42]" />
                </span>
                <span className="relative flex items-start justify-between gap-[12px] text-[27px] font-medium leading-[32px] tracking-[-0.022em] max-md:text-[22px] max-md:leading-[27px]">
                  {service.name}
                  <span className="mt-[4px] transition-transform duration-500 group-hover:rotate-45">
                    <ArrowIcon size={24} />
                  </span>
                </span>
                <span className="relative text-[17px] opacity-70 max-md:text-[15px]">{service.price}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Flow>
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

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M5.6 4.5h5.9v5.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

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
