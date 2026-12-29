/**
 * Testimonials — a stack of quote cards on a colour panel, with a hand-drawn ribbon behind
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const REVIEWS = [
  { quote: 'Responsive, professional, and delivered a high-quality, easy-to-maintain website.', name: 'Simon Cottee', role: 'Director of Operations, Earth Security' },
  { quote: 'Syed and his team created an amazing design, modern, innovative, minimalistic and conversion oriented.', name: 'Fionn Kientzler', role: 'Founder, Actuways', photo: './images/fionn.webp', focus: '50% 12%' },
  { quote: 'Professional, creative, and transformed my vision into a stunning, high-performing website.', name: 'Bonny John', role: 'Creative Consultant, Horizon Collective' },
  { quote: 'Their designs are consistently clean, modern, and highly readable: a perfect balance of aesthetics and functionality.', name: 'Simone Cossu', role: 'CEO, Esario', photo: './images/simone.webp', focus: '50% 25%' },
  { quote: 'His dedication, flexibility, and genuine care for the end result have made him an invaluable partner for us.', name: 'Dan Klin', role: 'CEO & Co-Founder, Compound', photo: './images/dan.webp', focus: '50% 12%' },
]
const RIBBON =
  'M-60 420C40 260 190 60 176-40M-60 700c90-10 230-150 236-60 4 60-110 110-236 190M1660 330C1580 420 1430 640 1452 700c26 70 130-40 208-60M1660 40c-90 80-210 70-214 0-2-40 20-60 40-90'

export default function Testimonials() {
  return <Responsive id="reviews" className="bg-[#F3F3F3]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  const [ref, inView] = useInView<HTMLDivElement>(0.12)
  const drawn = inView || prefersReducedMotion()
  return (
    <Artboard height={1180}>
      <div ref={ref} style={at(0, 0, 1600, 1180)}>
        <svg viewBox="0 0 1600 1180" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
          <path
            d={RIBBON}
            stroke="#0BB365"
            strokeWidth="22"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            style={{ strokeDashoffset: drawn ? 0 : 1, transition: 'stroke-dashoffset 2200ms cubic-bezier(0.5,0,0.2,1)' }}
          />
        </svg>
      </div>
      <Reveal style={at(66, 166)}>
        <Tag>Reviews</Tag>
      </Reveal>
      <Reveal delay={200} style={at(250, 124, 1100)}>
        <h2 className="text-center text-[124px] font-semibold leading-[124px] tracking-[-0.036em]">
          What clients <span className="text-[#07884B]">say</span>
        </h2>
      </Reveal>
      <Reveal style={at(66, 300, 1468, 760)}>
        <div className="relative h-full rounded-[52px] bg-[#0BB365]">
          <div className="absolute left-[334px] top-[96px] h-[430px] w-[800px]">
            <Deck />
          </div>
        </div>
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[12px] py-[72px]">
      <Reveal className="px-[8px]">
        <Tag>Reviews</Tag>
      </Reveal>
      <Reveal delay={150} className="mt-[18px] px-[8px]">
        <h2 className="text-[50px] font-semibold leading-[50px] tracking-[-0.036em]">
          What clients <span className="text-[#07884B]">say</span>
        </h2>
      </Reveal>
      <Reveal className="mt-[28px]">
        <div className="rounded-[30px] bg-[#0BB365] px-[16px] pb-[26px] pt-[40px]">
          <div className="relative h-[474px]">
            <Deck small />
          </div>
        </div>
      </Reveal>
    </div>
  )
}

function Deck({ small = false }: { small?: boolean }) {
  const [index, setIndex] = useState(0)
  const card = useRef<HTMLElement>(null)
  const busy = useRef(false)
  const total = REVIEWS.length
  const review = REVIEWS[index]

  const go = (direction: 1 | -1) => {
    if (busy.current) return
    const next = () => setIndex((i) => (i + direction + total) % total)
    if (!card.current || prefersReducedMotion()) return next()
    busy.current = true
    const x = -direction * 120
    const leave = card.current.animate(
      [{ transform: 'none', opacity: 1 }, { transform: `translate(${x}%, -8%) rotate(${-direction * 16}deg)`, opacity: 0 }],
      { duration: 420, easing: 'cubic-bezier(0.5,0,0.75,0)' },
    )
    leave.onfinish = () => {
      next()
      card.current?.animate(
        [{ transform: `rotate(${direction * 5}deg) translateY(-26px) scale(0.95)` }, { transform: 'none' }],
        { duration: 620, easing: 'cubic-bezier(0.16,1,0.3,1)' },
      )
      busy.current = false
    }
  }

  const face = 'absolute inset-x-0 top-0 rounded-[28px] border-2 border-[#0A0A0A] bg-[#FCFCFA]'
  const height = small ? 380 : 430
  return (
    <>
      <div className={face} style={{ height, transform: `rotate(-4.500deg) translateY(${small ? -10 : -22}px)` }} />
      <div className={face} style={{ height, transform: `rotate(3.500deg) translateY(${small ? -8 : -18}px)` }} />
      <figure
        ref={card}
        aria-live="polite"
        className={`${face} flex flex-col justify-between shadow-[0_10px_0_0_#0A0A0A] ${small ? 'p-[24px]' : 'p-[44px]'}`}
        style={{ height }}
      >
        <blockquote className={`font-semibold tracking-[-0.027em] ${small ? 'text-[27px] leading-[32px]' : 'text-[47px] leading-[54px]'}`}>“{review.quote}”</blockquote>
        <figcaption className="flex items-center gap-[16px]">
          <span className="grid h-[60px] w-[60px] shrink-0 place-items-center overflow-hidden rounded-full bg-[#0A0A0A] text-[18px] font-semibold text-[#FCFCFA]">
            {review.photo ? (
              <img src={review.photo} alt={review.name} className="h-full w-full object-cover" style={{ objectPosition: review.focus }} />
            ) : (
              review.name.split(' ').map((part) => part[0]).join('')
            )}
          </span>
          <span>
            <span className="block text-[19px] font-semibold tracking-[-0.02em]">{review.name}</span>
            <span className="block text-[15px] leading-[21px] text-[#5C5C5C]">{review.role}</span>
          </span>
          {!small && <Stars size={20} className="ml-auto" />}
        </figcaption>
      </figure>
      <div className="absolute inset-x-0 flex items-center justify-center gap-[26px]" style={{ top: height + (small ? 38 : 76) }}>
        <ArrowButton label="Previous review" onClick={() => go(-1)} flip />
        <span className="w-[60px] text-center text-[18px] font-semibold tabular-nums text-[#0A0A0A]">
          {index + 1} / {total}
        </span>
        <ArrowButton label="Next review" onClick={() => go(1)} />
      </div>
    </>
  )
}

function ArrowButton({ label, onClick, flip = false }: { label: string; onClick: () => void; flip?: boolean }) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className="group/arrow grid h-[66px] w-[66px] place-items-center rounded-full bg-[#0A0A0A] text-[#FCFCFA] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[3px] active:scale-90 max-md:h-[56px] max-md:w-[56px]"
    >
      <span className={flip ? 'rotate-[225deg]' : 'rotate-45'}>
        <ArrowIcon size={26} />
      </span>
    </button>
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
