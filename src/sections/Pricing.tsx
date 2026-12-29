/**
 * Pricing — three stacked wide packages, the most chosen one sits on an image
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = '#404'
const TITLE = 'Clear prices *before we start*'
const INTRO = 'Starting prices for our most common projects. Every project gets a fixed quote within 24 hours of a free call.'
const FEATURED_IMAGE = './images/service-web-design.webp'
const PLANS = [
  {
    name: 'Launch',
    price: '£1,500',
    text: 'For a small business that needs a fast, professional site.',
    items: ['Up to 5 pages', 'Built from your design or a refined template', 'Responsive & CMS-ready', 'On-page SEO & schema', '2–3 weeks', '30 days of fixes'],
  },
  {
    name: 'Growth',
    price: '£3,500',
    text: 'Custom design and build for growing businesses.',
    items: ['Up to 10 pages', 'Custom Figma design + prototype', 'CMS & blog', 'Copy structure & SEO plan', 'Interactions', '3–6 weeks', 'Recorded handover'],
    featured: true,
  },
  {
    name: 'Scale',
    price: '£7,500',
    text: 'For larger sites, migrations and complex CMS.',
    items: ['10+ pages', 'Advanced CMS & filtering', 'Integrations (HubSpot, Memberstack…)', 'Migration with redirect map', 'GSAP animation', '6–8 weeks'],
  },
]
const CARE = {
  title: 'Care plan · from £150/month',
  text: 'Updates, new pages, speed and SEO checks, backups and priority support. Cancel any time.',
}

export default function Pricing() {
  return <Responsive id="pricing" className="bg-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={1880}>
      <Reveal style={at(0, 140, 1600)}>
        <div className="text-center">
          <Tag>Pricing</Tag>
        </div>
      </Reveal>
      <Reveal delay={200} style={at(200, 194, 1200)}>
        <h2 className="text-center text-[96px] font-medium leading-[100px] tracking-[-0.03em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Reveal delay={300} style={at(520, 318, 560)}>
        <p className="text-center text-[20px] leading-[30px] tracking-[-0.01em] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      {PLANS.map((plan, i) => (
        <Reveal key={plan.name} style={at(280, 440 + i * 388, 1040, 370)}>
          <PlanCard plan={plan} />
        </Reveal>
      ))}
      <Reveal style={at(280, 1604, 1040, 132)}>
        <div className="flex h-full items-center justify-between rounded-[14px] bg-[#F3F3F3] px-[44px]">
          <div>
            <h3 className="text-[27px] font-medium tracking-[-0.02em]">{CARE.title}</h3>
            <p className="mt-[6px] w-[560px] text-[16px] leading-[24px] text-[#5C5C5C]">{CARE.text}</p>
          </div>
          <Button href={BOOK_URL} tone="light">
            Ask about care plans
          </Button>
        </div>
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] py-[72px]">
      <Reveal>
        <Tag>Pricing</Tag>
      </Reveal>
      <Reveal delay={150} className="mt-[18px]">
        <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Reveal delay={250} className="mt-[14px]">
        <p className="text-[17px] leading-[25px] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      <div className="mt-[30px] flex flex-col gap-[14px]">
        {PLANS.map((plan) => (
          <Reveal key={plan.name}>
            <PlanCard plan={plan} />
          </Reveal>
        ))}
        <Reveal>
          <div className="rounded-[14px] bg-[#F3F3F3] p-[24px]">
            <h3 className="text-[23px] font-medium leading-[28px] tracking-[-0.018em]">{CARE.title}</h3>
            <p className="mb-[18px] mt-[8px] text-[16px] leading-[24px] text-[#5C5C5C]">{CARE.text}</p>
            <Button href={BOOK_URL} tone="light">
              Ask about care plans
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

function PlanCard({ plan }: { plan: (typeof PLANS)[number] }) {
  const { featured } = plan
  return (
    <article
      className={`group relative h-full overflow-hidden transition-[border-radius] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        featured
          ? 'rounded-bl-[14px] rounded-br-[110px] rounded-tl-[110px] rounded-tr-[14px] bg-[#0A0A0A] text-[#FCFCFA] max-md:rounded-br-[64px] max-md:rounded-tl-[64px]'
          : 'rounded-[14px] border border-[#E6E6E3] bg-white hover:rounded-br-[90px] hover:rounded-tl-[90px] max-md:hover:rounded-[14px]'
      }`}
    >
      {featured && (
        <img
          src={FEATURED_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30 blur-[2px] transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
      )}
      <div className="relative grid h-full grid-cols-[1fr_390px] gap-[40px] px-[44px] py-[40px] max-md:grid-cols-1 max-md:gap-[26px] max-md:px-[24px] max-md:py-[28px]">
        <div className={`flex flex-col items-start ${featured ? 'pl-[24px] max-md:pl-[14px] max-md:pt-[10px]' : ''}`}>
          <div className="flex items-center gap-[12px]">
            <h3 className="text-[26px] font-medium tracking-[-0.018em]">{plan.name}</h3>
            {featured && <span className="rounded-full bg-[#0BB365] px-[12px] text-[13px] font-semibold leading-[26px] text-[#0A0A0A]">Most chosen</span>}
          </div>
          <p className="mt-[14px] flex items-baseline gap-[10px]">
            <span className={`text-[17px] ${featured ? 'text-[#C9C9C6]' : 'text-[#5C5C5C]'}`}>from</span>
            <span className="text-[92px] font-medium leading-[92px] tracking-[-0.036em] max-md:text-[64px] max-md:leading-[66px]">{plan.price}</span>
          </p>
          <p className={`mt-[14px] max-w-[330px] text-[18px] leading-[26px] tracking-[-0.01em] ${featured ? 'text-[#C9C9C6]' : 'text-[#5C5C5C]'}`}>{plan.text}</p>
          <div className="mt-auto pt-[22px]">
            <Button href={BOOK_URL} tone={featured ? 'paper' : 'dark'}>
              Get a fixed quote
            </Button>
          </div>
        </div>
        <div>
          <h4 className="text-[18px] font-semibold tracking-[-0.02em]">What’s included</h4>
          <ul className="mt-[16px] flex flex-col gap-[9px] text-[17px] leading-[25px] tracking-[-0.01em]">
            {plan.items.map((item) => (
              <li key={item} className="flex gap-[11px]">
                <span className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-[2px] bg-[#0BB365]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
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

/** Heading text; the part between *stars* is the focus words, shown in grey. */
function Focus({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <span key={i} className="text-[#8E8E8B]">{part}</span> : part))}
    </>
  )
}
