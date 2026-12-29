/**
 * Service detail 6 — price card next to a client review
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = 'https://www.devflow.co.uk/book-now'
const REVIEWS = {
  simon: { quote: 'Responsive, professional, and delivered a high-quality, easy-to-maintain website.', name: 'Simon Cottee', role: 'Director of Operations, Earth Security' },
  bonny: { quote: 'Professional, creative, and transformed my vision into a stunning, high-performing website.', name: 'Bonny John', role: 'Creative Consultant, Horizon Collective' },
}
type Content = { name: string; price: string; text: string; review: keyof typeof REVIEWS }
const SERVICES: Record<string, Content> = {
  'web-design': { name: 'Web Design', price: 'from £3,500', text: 'Custom design and Webflow build, up to 10 pages with CMS and blog.', review: 'bonny' },
  'webflow-development': { name: 'Webflow Development', price: 'from £1,500', text: 'Up to 5 pages from your design. Larger builds quoted on a call.', review: 'simon' },
  'figma-to-webflow': { name: 'Figma to Webflow', price: 'from £1,500', text: 'Up to 5 pages. Agency partner rates available on request.', review: 'bonny' },
  'webflow-migration': { name: 'Webflow Migration', price: 'from £2,500', text: 'Includes redirect map, CMS migration and 30 days of monitoring.', review: 'simon' },
  'seo-aeo': { name: 'SEO & AEO', price: 'Audit from £750', text: 'One-off audit with a prioritised fix list, or a monthly plan quoted on a call.', review: 'simon' },
}

export default function ServicePrice({ slug = 'web-design' }: { slug?: string }) {
  const service = SERVICES[slug] ?? SERVICES['web-design']
  const review = REVIEWS[service.review]
  return (
    <Flow className="bg-[#FCFCFA]">
      <div className="grid grid-cols-2 gap-[32px] px-[66px] py-[140px] max-md:grid-cols-1 max-md:gap-[14px] max-md:px-[20px] max-md:py-[64px]">
        <Reveal>
          <div className="flex h-[520px] flex-col rounded-[18px] bg-[#0A0A0A] p-[48px] text-[#FCFCFA] max-md:h-auto max-md:p-[24px]">
            <h2 className="text-[20px] text-[#A3A3A3]">{service.name} pricing</h2>
            <p className="mt-[14px] text-[84px] font-medium leading-[92px] tracking-[-0.036em] max-md:text-[42px] max-md:leading-[48px]">{service.price}</p>
            <p className="mt-auto max-w-[520px] text-[21px] leading-[31px] tracking-[-0.01em] text-[#C9C9C6] max-md:mt-[14px] max-md:text-[17px] max-md:leading-[25px]">{service.text}</p>
            <div className="mt-[30px] flex flex-wrap gap-[10px]">
              <Button href={BOOK_URL} tone="paper">
                Get a fixed quote
              </Button>
              <Button href="#pricing" tone="outline">
                See all pricing
              </Button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={130}>
          <figure className="flex h-[520px] flex-col rounded-[18px] border border-[#DEDEDA] bg-white p-[48px] max-md:h-auto max-md:p-[24px]">
            <Stars size={20} />
            <blockquote className="mt-[28px] text-[44px] font-medium leading-[52px] tracking-[-0.027em] max-md:mt-[16px] max-md:text-[25px] max-md:leading-[31px]">“{review.quote}”</blockquote>
            <figcaption className="mt-auto text-[18px] leading-[26px] max-md:mt-[24px] max-md:text-[16px]">
              <span className="block font-medium">{review.name}</span>
              <span className="text-[#5C5C5C]">{review.role}</span>
            </figcaption>
          </figure>
        </Reveal>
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
