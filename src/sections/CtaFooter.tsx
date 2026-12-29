/**
 * CTA and footer — one dark block, closing line on top and the wordmark at full width below
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = 'https://www.devflow.co.uk/book-now'
const WHATSAPP_URL = 'https://wa.me/447731705315'
const SITE = 'https://www.devflow.co.uk'
const CTA_TEXT = 'Book a free 30-minute call with Syed. You’ll get a fixed price and timeline within 24 hours, with no obligation.'
const COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Web Design', href: '#service-web-design' },
      { label: 'Webflow Development', href: '#service-webflow-development' },
      { label: 'Figma to Webflow', href: '#service-figma-to-webflow' },
      { label: 'Webflow Migration', href: '#service-webflow-migration' },
      { label: 'SEO & AEO', href: '#service-seo-aeo' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Projects', href: '#projects' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'About', href: '#about' },
      { label: 'Blog', href: `${SITE}/blog` },
      { label: 'Contact', href: `${SITE}/contact` },
    ],
  },
  {
    title: 'Get in touch',
    links: [
      { label: 'info@devflow.co.uk', href: 'mailto:info@devflow.co.uk' },
      { label: '+44 7731 705315', href: 'tel:+447731705315' },
      { label: 'WhatsApp', href: WHATSAPP_URL },
      { label: 'Book a free call', href: BOOK_URL },
    ],
  },
]
const ADDRESS = ['311 Middlemore Road', 'Handsworth, Birmingham', 'B21 0AL']
const SOCIALS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/devflow-agency', path: 'M7 10v7M7 7v.01M11 17v-7M11 13a3 3 0 0 1 6 0v4' },
  { name: 'Instagram', href: 'https://www.instagram.com/devflow.agency/', path: 'M9 5h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zM12 9.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600zM16.200 7.800v.01' },
  { name: 'Facebook', href: 'https://www.facebook.com/people/Devflow/61560700714218/', path: 'M13 20v-8.500M10 12h5.500M16 5.200c-2-.5-3 .6-3 2.300V12' },
  { name: 'Dribbble', href: 'https://dribbble.com/devflow-agency', path: 'M12 4.500a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM5 10.500c5 .2 9-1 11.500-4M9 5.200c3 3.500 5 8 5.800 13.500M7 17.500c2-4.500 6.500-6.500 12.400-5' },
]
const LEGAL = [
  { label: 'Terms', href: `${SITE}/legal/terms-and-conditions` },
  { label: 'Privacy', href: `${SITE}/legal/privacy-policy` },
  { label: 'Cookies', href: `${SITE}/legal/cookie-policy` },
  { label: 'Accessibility', href: `${SITE}/legal/accessibility-statements` },
]
const COMPANY = `© ${new Date().getFullYear()} Devflow Ltd · Company No. 16455327 · Registered in England & Wales`

export default function CtaFooter() {
  return (
    <footer>
      <Responsive id="contact" className="bg-[#0A0A0A]" desktop={<Desktop />} mobile={<Mobile />} />
    </footer>
  )
}

function Desktop() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3)
  const drawn = inView || prefersReducedMotion()
  return (
    <Artboard height={1530} className="text-[#FCFCFA]">
      <Reveal style={at(66, 130)}>
        <Tag dark>Book a free call</Tag>
      </Reveal>
      <Reveal delay={150} style={at(62, 186, 1476)}>
        <h2 className="text-[150px] font-medium leading-[146px] tracking-[-0.036em]">
          <span className="text-[#7A7A7A]">Have a project?</span>
          <br />
          Let’s talk.
        </h2>
      </Reveal>
      <div ref={ref} className="flex items-center gap-[30px]" style={at(730, 380, 804)}>
        <svg viewBox="0 0 560 60" className="h-[60px] flex-1" fill="none" stroke="#5C5C5C" strokeWidth="2" aria-hidden="true">
          <path d="M0 30h556M524 4l32 26-32 26" pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: drawn ? 0 : 1, transition: 'stroke-dashoffset 1600ms cubic-bezier(0.5,0,0.2,1) 300ms' }} />
        </svg>
        <Socials />
      </div>
      <Reveal delay={250} style={at(66, 530, 560)}>
        <p className="text-[20px] leading-[30px] tracking-[-0.01em] text-[#A3A3A3]">{CTA_TEXT}</p>
      </Reveal>
      <Reveal delay={350} style={at(730, 534, 804)}>
        <div className="flex gap-[10px]">
          <Button href={BOOK_URL} tone="paper">
            Book a free 30-min call
          </Button>
          <Button href={WHATSAPP_URL} tone="outline">
            WhatsApp us
          </Button>
        </div>
      </Reveal>
      <div className="grid grid-cols-4" style={at(66, 710, 1468)}>
        {COLUMNS.map((column) => (
          <Column key={column.title} {...column} />
        ))}
        <Office />
      </div>
      <div className="flex justify-between text-[14px] text-[#8E8E8B]" style={at(66, 990, 1468)}>
        <span>{COMPANY}</span>
        <Legal />
      </div>
      <div className="border-x border-t border-[#5C5C5C]" style={at(66, 1032, 1468, 18)} />
      <div style={at(66, 1064, 1468, 440)}>
        <Wordmark />
      </div>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] pb-[20px] pt-[72px] text-[#FCFCFA]">
      <Reveal>
        <Tag dark>Book a free call</Tag>
      </Reveal>
      <Reveal delay={150} className="mt-[18px]">
        <h2 className="text-[56px] font-medium leading-[56px] tracking-[-0.036em]">
          <span className="text-[#7A7A7A]">Have a project?</span> Let’s talk.
        </h2>
      </Reveal>
      <p className="mb-[24px] mt-[18px] text-[17px] leading-[25px] text-[#A3A3A3]">{CTA_TEXT}</p>
      <div className="flex flex-col items-start gap-[10px]">
        <Button href={BOOK_URL} tone="paper">
          Book a free 30-min call
        </Button>
        <Button href={WHATSAPP_URL} tone="outline">
          WhatsApp us
        </Button>
      </div>
      <div className="mt-[52px] grid grid-cols-2 gap-x-[16px] gap-y-[36px] border-t border-[#2A2A2A] pt-[32px]">
        {COLUMNS.map((column) => (
          <Column key={column.title} {...column} />
        ))}
        <Office />
      </div>
      <div className="mt-[36px]">
        <Socials />
      </div>
      <div className="mt-[28px] flex flex-col gap-[12px] text-[13px] leading-[19px] text-[#8E8E8B]">
        <Legal />
        <span>{COMPANY}</span>
      </div>
      <div className="mt-[22px] h-[10px] border-x border-t border-[#5C5C5C]" />
      <div className="mt-[8px]">
        <Wordmark />
      </div>
    </div>
  )
}

function Column({ title, links }: (typeof COLUMNS)[number]) {
  return (
    <div>
      <h3 className="text-[18px] font-medium tracking-[-0.02em]">{title}</h3>
      <ul className="mt-[18px] flex flex-col items-start gap-[11px] text-[16px] leading-[24px] text-[#A3A3A3] max-md:text-[15px]">
        {links.map((link) => (
          <li key={link.label}>
            <TextLink href={link.href} className="hover:text-[#FCFCFA]">
              {link.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Office() {
  return (
    <div>
      <h3 className="text-[18px] font-medium tracking-[-0.02em]">Office</h3>
      <address className="mt-[18px] text-[16px] not-italic leading-[35px] text-[#A3A3A3] max-md:text-[15px] max-md:leading-[26px]">
        {ADDRESS.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
    </div>
  )
}

function Socials() {
  return (
    <ul className="flex gap-[10px]">
      {SOCIALS.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Devflow on ${social.name}`}
            className="grid h-[44px] w-[44px] place-items-center rounded-[12px] border border-[#5C5C5C] text-[#C9C9C6] transition-[transform,background-color,color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] hover:border-[#0BB365] hover:bg-[#0BB365] hover:text-[#0A0A0A]"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={social.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

function Legal() {
  return (
    <span className="flex flex-wrap gap-x-[22px] gap-y-[6px]">
      {LEGAL.map((link) => (
        <TextLink key={link.label} href={link.href}>
          {link.label}
        </TextLink>
      ))}
    </span>
  )
}

/** Empty space (in em) that the font leaves before the D and after the w. */
const SIDE_BEARING = 0.035

/** The letters rise one after another; the font size is measured so the word always fills the full width. */
function Wordmark() {
  const [ref, inView] = useInView<HTMLDivElement>(0.2)
  const word = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState(100)
  const shown = inView || prefersReducedMotion()
  useEffect(() => {
    const fit = () => {
      if (!ref.current || !word.current) return
      setSize((current) => (word.current && ref.current ? (current * ref.current.offsetWidth) / (word.current.offsetWidth - current * SIDE_BEARING) : current))
    }
    fit()
    document.fonts?.ready.then(fit)
    const observer = new ResizeObserver(fit)
    if (ref.current) observer.observe(ref.current)
    if (word.current) observer.observe(word.current)
    return () => observer.disconnect()
  }, [ref])
  return (
    <div ref={ref} role="img" aria-label="Devflow" className="overflow-hidden whitespace-nowrap font-semibold leading-[1.02]" style={{ fontSize: size }}>
      <span ref={word} className="inline-block tracking-[-0.036em]" style={{ transform: 'translateX(-0.06em)' }} aria-hidden="true">
        {[...'Devflow'].map((letter, i) => (
          <span
            key={i}
            className="inline-block"
            style={{ transform: shown ? 'none' : 'translateY(105%)', transition: `transform 1100ms cubic-bezier(0.16,1,0.3,1) ${shown ? i * 70 : 0}ms` }}
          >
            {letter}
          </span>
        ))}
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

function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group/link inline-flex items-center gap-[8px] bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[2px] transition-[background-size] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[length:100%_1px] ${className}`}
    >
      {children}
    </a>
  )
}
