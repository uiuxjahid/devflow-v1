/**
 * FAQ — numbered questions on the right, heading and "still have questions" on the left
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = '#404'
const TITLE = 'Questions *before you get in touch*'
const FAQS = [
  { q: 'How much does a Webflow website cost?', a: 'Most projects cost £1,500–£12,000. A 5-page site built from your design starts at £1,500; a custom-designed 10-page site with CMS is usually £3,500–£7,500.' },
  { q: 'How long does it take?', a: 'Most sites launch in 2–4 weeks. Larger CMS builds take 6–8 weeks.' },
  { q: 'Can we edit the site ourselves?', a: 'Yes. You get a simple CMS and a recorded walkthrough for your team.' },
  { q: 'Will we lose Google rankings if we move to Webflow?', a: 'Some short-term movement is normal. We map every URL, set 301 redirects and monitor rankings after launch, so most sites recover and improve.' },
  { q: 'Do you offer ongoing support?', a: 'Yes. Monthly care plans cover updates, new pages, speed and SEO checks.' },
  { q: 'Who will I work with?', a: 'Syed Mahbub, founder and Certified Webflow Partner, leads every project.' },
]

export default function Faq() {
  return (
    <>
      <Responsive id="faq" className="bg-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
    </>
  )
}

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

function Desktop() {
  return (
    <Artboard height={980}>
      <Reveal style={at(66, 140)}>
        <Tag>FAQ</Tag>
      </Reveal>
      <Reveal delay={200} style={at(66, 196, 540)}>
        <h2 className="text-[72px] font-medium leading-[76px] tracking-[-0.03em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Reveal delay={300} style={at(66, 672, 420)}>
        <p className="mb-[26px] text-[32px] font-medium leading-[38px] tracking-[-0.022em] text-[#8E8E8B]">
          Still have questions? <span className="text-[#0A0A0A]">We can help you</span>
        </p>
        <Button href={BOOK_URL}>Ask on a free call</Button>
      </Reveal>
      <Reveal delay={200} style={at(670, 132, 864)}>
        <Accordion items={FAQS} />
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] py-[72px]">
      <Reveal>
        <Tag>FAQ</Tag>
      </Reveal>
      <Reveal delay={150} className="mb-[22px] mt-[18px]">
        <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Accordion items={FAQS} />
      <p className="mb-[18px] mt-[40px] text-[26px] font-medium leading-[31px] tracking-[-0.022em] text-[#8E8E8B]">
        Still have questions? <span className="text-[#0A0A0A]">We can help you</span>
      </p>
      <Button href={BOOK_URL}>Ask on a free call</Button>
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

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="border-b border-[#DEDEDA]">
            <h3>
              <button
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group/faq flex w-full items-center gap-[18px] py-[30px] text-left text-[26px] font-medium leading-[32px] tracking-[-0.02em] max-md:gap-[10px] max-md:py-[20px] max-md:text-[19px] max-md:leading-[25px]"
              >
                <span className="w-[52px] shrink-0 text-[20px] font-normal tracking-[-0.02em] text-[#5C5C5C] max-md:w-[34px] max-md:text-[15px]">(0{i + 1})</span>
                <span className="flex-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/faq:translate-x-[8px]">{item.q}</span>
                <span
                  className={`grid h-[36px] w-[36px] shrink-0 place-items-center rounded-[8px] transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'rotate-45 bg-[#0BB365] text-[#0A0A0A]' : 'bg-[#0A0A0A] text-[#FCFCFA]'}`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 2.500v11M2.500 8h11" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              role="region"
              className="grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
            >
              <div className="overflow-hidden" {...(isOpen ? {} : { inert: '' })}>
                <p className="max-w-[720px] pb-[30px] pl-[70px] text-[19px] leading-[29px] tracking-[-0.01em] text-[#5C5C5C] max-md:pb-[22px] max-md:pl-[44px] max-md:text-[16px] max-md:leading-[24px]">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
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
