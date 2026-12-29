/**
 * Team — one ruled row per person: bio, photo, name
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const TITLE = 'The team *behind Devflow*'
const INTRO = 'A founder you talk to directly, and specialists when your project needs one.'
const PEOPLE = [
  {
    name: 'Syed Mahbub',
    role: 'Founder, Certified Webflow Partner',
    bio: 'Syed leads every project, from the first call to launch. He has been building websites for 8+ years and trained in front-end development and UX at the University of Birmingham.',
    photo: './images/syed.webp',
    focus: '50% 22%',
    links: [
      { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~0159805cd194776915' },
      { label: 'Webflow', href: 'https://webflow.com/@devflow-ltd' },
    ],
  },
  {
    name: 'Istiaque Ahmed',
    role: 'Marketing Director',
    bio: 'Istiaque writes many of Devflow’s guides, covering Webflow SEO, choosing a platform and hiring the right agency.',
    photo: './images/istiaque.webp',
    focus: '50% 30%',
    links: [{ label: 'Read the guides', href: '#404' }],
  },
]

export default function AboutTeam() {
  return <Responsive id="team" className="bg-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={1300}>
      <Reveal style={at(434, 130, 1100)}>
        <h2 className="text-[84px] font-medium leading-[88px] tracking-[-0.03em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Reveal delay={150} style={at(436, 240, 700)}>
        <p className="text-[20px] leading-[30px] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      {PEOPLE.map((person, i) => (
        <div key={person.name} className="border-t border-[#DEDEDA]" style={at(66, 350 + i * 438, 1468, 438)}>
          <Reveal style={at(0, 130, 380)}>
            <p className="text-[18px] leading-[27px] tracking-[-0.01em] text-[#5C5C5C]">{person.bio}</p>
          </Reveal>
          <Reveal delay={120} style={at(489, 24, 490, 390)}>
            <Portrait index={i} />
          </Reveal>
          <Reveal delay={240} style={at(1100, 130, 368)}>
            <Name index={i} />
          </Reveal>
        </div>
      ))}
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] py-[72px]">
      <Reveal>
        <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]"><Focus text={TITLE} /></h2>
      </Reveal>
      <Reveal delay={150} className="mt-[14px]">
        <p className="text-[17px] leading-[25px] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      {PEOPLE.map((person, i) => (
        <div key={person.name} className="mt-[32px] border-t border-[#DEDEDA] pt-[24px]">
          <Name index={i} />
          <p className="mb-[20px] mt-[18px] text-[16px] leading-[24px] text-[#5C5C5C]">{person.bio}</p>
          <Reveal className="h-[340px]">
            <Portrait index={i} />
          </Reveal>
        </div>
      ))}
    </div>
  )
}

function Portrait({ index }: { index: number }) {
  const person = PEOPLE[index]
  return (
    <div className="group/photo h-full overflow-hidden rounded-[14px] bg-[#0A0A0A]">
      <img
        src={person.photo}
        alt={person.name}
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/photo:scale-[1.06]"
        style={{ objectPosition: person.focus }}
      />
    </div>
  )
}

function Name({ index }: { index: number }) {
  const person = PEOPLE[index]
  return (
    <div>
      <h3 className="text-[38px] font-medium leading-[42px] tracking-[-0.027em] max-md:text-[30px] max-md:leading-[34px]">{person.name}</h3>
      <p className="mt-[8px] text-[16px] text-[#5C5C5C]">{person.role}</p>
      <div className="mt-[20px] flex gap-[22px] text-[16px] font-medium">
        {person.links.map((link) => (
          <TextLink key={link.label} href={link.href}>
            {link.label}
            <ArrowIcon size={14} />
          </TextLink>
        ))}
      </div>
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

/** Heading text; the part between *stars* is the focus words, shown in grey. */
function Focus({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <span key={i} className="text-[#8E8E8B]">{part}</span> : part))}
    </>
  )
}
