/**
 * Hero — headline whose last word is edited live by cursors (select, highlight, circle, team)
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const BOOK_URL = 'https://www.devflow.co.uk/book-now'
const HEADLINE = 'Webflow websites that turn visitors into enquiries'
const INTRO =
  'We design and build fast, easy-to-edit Webflow websites for UK service businesses and startups. Fixed price, live in 2–4 weeks, and you work directly with the founder.'
const CHIP_IMAGES = [
  './images/banner-tableside.webp',
  './images/banner-architecture.webp',
  './images/banner-eklaz.webp',
  './images/banner-residential.webp',
  './images/banner-education.webp',
]
const SERVICE_LINKS = [
  { label: 'Web Design', href: '#services' },
  { label: 'Webflow Development', href: '#services' },
  { label: 'SEO & AEO', href: '#services' },
]

/** Each word plays its own little scene, then hands over to the next one. */
const SCENES = [
  { word: 'enquiries', Scene: SelectScene, ms: 4600 },
  { word: 'bookings', Scene: HighlightScene, ms: 4200 },
  { word: 'customers', Scene: CircleScene, ms: 3600 },
  { word: 'sales', Scene: TeamScene, ms: 3200 },
]

export default function Hero() {
  return <Responsive id="top" className="bg-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={1000}>
      <div style={at(0, 178, 1600)}>
        <Headline size={130} ui={1} />
      </div>
      <Reveal delay={500} style={at(430, 722, 740)}>
        <p className="text-center text-[20px] leading-[30px] tracking-[-0.02em] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      <Reveal delay={620} style={at(0, 830, 1600)}>
        <div className="flex justify-center gap-[10px]">
          <Button href={BOOK_URL}>Book a free 30-min call</Button>
          <Button href="#pricing" tone="light">
            See pricing
          </Button>
        </div>
      </Reveal>
      <Reveal delay={740} style={at(66, 930, 1468)}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center text-[15px] tracking-[-0.01em]">
          <span className="flex items-center gap-[10px] font-medium">
            <Stars />
            100% Job Success on Upwork
          </span>
          <span className="flex gap-[54px]">
            {SERVICE_LINKS.map((link) => (
              <TextLink key={link.label} href={link.href}>
                {link.label}
                <ArrowIcon size={14} />
              </TextLink>
            ))}
          </span>
          <span className="text-right text-[#5C5C5C]">200+ websites launched · From £1,500</span>
        </div>
      </Reveal>
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="flex min-h-[100svh] flex-col px-[20px] pb-[28px] pt-[112px]">
      <Headline size={45} ui={0.72} />
      <Reveal delay={400} className="mt-[74px]">
        <p className="text-center text-[17px] leading-[25px] tracking-[-0.02em] text-[#5C5C5C]">{INTRO}</p>
      </Reveal>
      <Reveal delay={500} className="mt-[26px]">
        <div className="flex flex-col items-center gap-[10px]">
          <Button href={BOOK_URL}>Book a free 30-min call</Button>
          <Button href="#pricing" tone="light">
            See pricing
          </Button>
        </div>
      </Reveal>
      <Reveal delay={600} className="mt-auto pt-[36px]">
        <div className="flex flex-col items-center gap-[8px] text-center text-[14px]">
          <span className="flex items-center gap-[8px] font-medium">
            <Stars size={13} />
            100% Job Success on Upwork
          </span>
          <span className="text-[#5C5C5C]">200+ websites launched · From £1,500</span>
        </div>
      </Reveal>
    </div>
  )
}

/* ---------------------------------------------------------------- headline */

function Headline({ size, ui }: { size: number; ui: number }) {
  const small = size < 80
  return (
    <h1
      aria-label={HEADLINE}
      className="text-center font-medium tracking-[-0.036em]"
      style={{ fontSize: size, lineHeight: small ? 1.12 : 1.04 }}
    >
      <span aria-hidden="true">
        <Reveal>
          <span className="text-[#8E8E8B]">Webflow</span> websites
        </Reveal>
        <Reveal delay={120}>
          <span className="whitespace-nowrap">
            <span className="text-[#B9B9B5]">that</span> turn <ImageChip />
            {small ? <br /> : ' '}
            visitors{small && ' into'}
          </span>
        </Reveal>
        <Reveal delay={240}>
          <span className="inline-flex justify-center whitespace-nowrap">
            {!small && <span className="mr-[0.2em]">into</span>}
            <LiveWord size={size} ui={ui} />
          </span>
        </Reveal>
      </span>
    </h1>
  )
}

function ImageChip() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % CHIP_IMAGES.length), 1500)
    return () => clearInterval(timer)
  }, [])
  return (
    <span className="relative mx-[0.04em] inline-block h-[0.74em] w-[1.28em] overflow-hidden rounded-[0.17em] bg-[#0A0A0A] align-[-0.06em]">
      {CHIP_IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ opacity: i === index ? 1 : 0, transform: i === index ? 'none' : 'scale(1.25)' }}
        />
      ))}
    </span>
  )
}

function LiveWord({ size, ui }: { size: number; ui: number }) {
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [width, setWidth] = useState<number>()
  const measure = useRef<HTMLSpanElement>(null)
  const { word, Scene, ms } = SCENES[index]

  useLayoutEffect(() => {
    const read = () => measure.current && setWidth(measure.current.offsetWidth)
    read()
    document.fonts?.ready.then(read)
    const observer = new ResizeObserver(read)
    if (measure.current) observer.observe(measure.current)
    return () => observer.disconnect()
  }, [word, size])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const out = setTimeout(() => setLeaving(true), ms)
    const next = setTimeout(() => {
      setLeaving(false)
      setIndex((i) => (i + 1) % SCENES.length)
    }, ms + 320)
    return () => {
      clearTimeout(out)
      clearTimeout(next)
    }
  }, [index, ms])

  return (
    <span
      className="relative inline-block text-left transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ width }}
    >
      <span ref={measure} className="invisible inline-block">
        {word}
      </span>
      <Flip key={word} leaving={leaving}>
        {prefersReducedMotion() ? word : <Scene word={word} ui={ui} />}
      </Flip>
    </span>
  )
}

/** The word drops in with a squash and a slant, and folds flat when it leaves. */
function Flip({ leaving, children }: { leaving: boolean; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    ref.current?.animate(
      [
        { opacity: 0, transform: 'scaleY(0.05) skewX(-24deg)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'scaleY(0.8) skewX(-12deg)', filter: 'blur(0)', offset: 0.45 },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ],
      { duration: 620, easing: 'cubic-bezier(0.16,1,0.3,1)' },
    )
  }, [])
  return (
    <span
      ref={ref}
      className="absolute left-0 top-0 whitespace-nowrap transition-[opacity,transform,filter] duration-300 ease-in"
      style={leaving ? { opacity: 0, transform: 'scaleY(0.05) skewX(18deg)', filter: 'blur(6px)' } : undefined}
    >
      {children}
    </span>
  )
}

/** Counts up through a list of times (ms), so each scene can be written as "from step 3 on, do this". */
function useSteps(times: number[]) {
  const [step, setStep] = useState(0)
  const key = times.join()
  useEffect(() => {
    if (prefersReducedMotion()) return
    const timers = key.split(',').map((time, i) => setTimeout(() => setStep(i + 1), Number(time)))
    return () => timers.forEach(clearTimeout)
  }, [key])
  return step
}

type SceneProps = { word: string; ui: number }

function Cursor({ x, y, color, label, ui, flip = false, ms = 650, visible = true }: { x: number; y: number; color: string; label: string; ui: number; flip?: boolean; ms?: number; visible?: boolean }) {
  return (
    <span
      className="pointer-events-none absolute z-20"
      style={{ left: `${x}%`, top: `${y}%`, opacity: visible ? 1 : 0, transition: `left ${ms}ms cubic-bezier(0.45,0,0.15,1), top ${ms}ms cubic-bezier(0.45,0,0.15,1), opacity 250ms` }}
    >
      <span className="block origin-top-left" style={{ transform: `scale(${ui})` }}>
        <svg width="22" height="22" viewBox="0 0 22 22" className="block" style={{ transform: flip ? 'scaleX(-1) translateX(22px)' : undefined }}>
          <path d="M2 2 20 8.500 11.500 11.500 8.500 20z" fill={color} stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" />
        </svg>
        <span
          className="absolute top-[20px] rounded-[7px] px-[10px] text-[14px] font-medium leading-[26px] tracking-[-0.01em] text-white"
          style={{ background: color, ...(flip ? { right: 'calc(100% - 4px)' } : { left: 18 }) }}
        >
          {label}
        </span>
      </span>
    </span>
  )
}

/** 1. A frame is dragged over the word, its corners are rounded, then it gets a colour from the picker. */
function SelectScene({ word, ui }: SceneProps) {
  const step = useSteps([450, 1000, 1750, 2150, 2800, 3300])
  const cursor = [
    { x: 38, y: 135 },
    { x: -5, y: 98 },
    { x: 101, y: 0 },
    { x: 97, y: 12 },
    { x: 56, y: 132 },
    { x: 55, y: 152 },
    { x: 55, y: 152 },
  ][step]
  const drawn = step >= 2
  const box = step >= 6 ? '#0BB365' : '#0A0A0A'
  return (
    <span className="relative inline-block">
      {word}
      <span
        className="absolute -inset-x-[0.1em] bottom-[-0.07em] top-[-0.01em] overflow-hidden"
        style={{
          clipPath: drawn ? 'inset(0 0 0 0)' : 'inset(100% 100% 0 0)',
          borderRadius: step >= 3 ? '0.17em' : 0,
          background: box,
          color: step >= 6 ? '#0A0A0A' : '#FCFCFA',
          transition: 'clip-path 700ms cubic-bezier(0.45,0,0.15,1), border-radius 400ms, background 350ms, color 350ms',
        }}
      >
        <span className="absolute left-[0.1em] top-[0.01em]">{word}</span>
      </span>
      {drawn &&
        step < 4 &&
        ['left-[-0.1em] top-[-0.01em]', 'right-[-0.1em] top-[-0.01em]', 'left-[-0.1em] bottom-[-0.07em]', 'right-[-0.1em] bottom-[-0.07em]'].map((corner) => (
          <span key={corner} className={`absolute z-10 h-[10px] w-[10px] border-2 border-[#146EF5] bg-white ${corner}`} style={{ margin: -5, transform: `scale(${ui})` }} />
        ))}
      <Panel show={step >= 4} ui={ui} width={232}>
        <span className="flex justify-between text-[12px] leading-[14px] text-[#A3A3A3]">
          Fill colour <span>×</span>
        </span>
        <span className="mt-[11px] flex justify-between">
          {['#FFFFFF', '#146EF5', '#FF5A36', '#0BB365', '#F5D328', '#8B5CF6'].map((swatch) => (
            <span
              key={swatch}
              className="h-[24px] w-[24px] rounded-full transition-shadow duration-300"
              style={{ background: swatch, boxShadow: step >= 5 && swatch === '#0BB365' ? '0 0 0 3px #161616, 0 0 0 5px #fff' : 'none' }}
            />
          ))}
        </span>
      </Panel>
      <Cursor {...cursor} color="#6D4AFF" label="Design" ui={ui} />
    </span>
  )
}

/** 2. The text is highlighted from left to right and made bold from a small toolbar. */
function HighlightScene({ word, ui }: SceneProps) {
  const step = useSteps([450, 900, 1750, 2300, 2900])
  const cursor = [
    { x: -14, y: 118 },
    { x: 0, y: 104 },
    { x: 100, y: 104 },
    { x: 72, y: 128 },
    { x: 26, y: 146 },
    { x: 26, y: 146 },
  ][step]
  return (
    <span className="relative inline-block text-[#146EF5]">
      <span
        className="absolute -inset-x-[0.04em] bottom-[-0.05em] top-0 origin-left bg-[#146EF5]/15"
        style={{ transform: step >= 2 ? 'none' : 'scaleX(0)', transition: 'transform 800ms cubic-bezier(0.45,0,0.15,1)' }}
      />
      <span className="relative" style={{ WebkitTextStroke: step >= 5 ? '0.022em currentColor' : '0' }}>
        {word}
      </span>
      <Panel show={step >= 3} ui={ui} width={250}>
        <span className="flex items-center justify-between text-[15px] leading-[24px]">
          {['B', 'I', 'U', 'S', 'H1', '↗'].map((tool, i) => (
            <span
              key={tool}
              className={`grid h-[28px] w-[30px] place-items-center rounded-[6px] transition-colors duration-300 ${i === 0 ? 'font-semibold' : i === 1 ? 'italic' : i === 2 ? 'underline' : i === 3 ? 'line-through' : ''}`}
              style={{ background: i === 0 && step >= 5 ? '#146EF5' : 'transparent' }}
            >
              {tool}
            </span>
          ))}
        </span>
      </Panel>
      <Cursor {...cursor} color="#E5407A" label="Build" ui={ui} ms={step === 2 ? 800 : 500} flip />
    </span>
  )
}

/** 3. A marker circles the word while the cursor follows the stroke. */
function CircleScene({ word, ui }: SceneProps) {
  const path = useRef<SVGPathElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const options: KeyframeAnimationOptions = { duration: 1300, delay: 650, easing: 'cubic-bezier(0.5,0,0.2,1)', fill: 'both' }
    const stroke = path.current?.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], options)
    const points = Array.from({ length: 25 }, (_, i) => {
      const angle = -1.75 + (i / 24) * 6.6
      return { left: `${50 + 57 * Math.cos(angle)}%`, top: `${54 + 58 * Math.sin(angle)}%` }
    })
    const move = cursor.current?.animate(points, options)
    return () => {
      stroke?.cancel()
      move?.cancel()
    }
  }, [])
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{word}</span>
      <svg viewBox="0 0 400 130" preserveAspectRatio="none" className="absolute left-[-9%] top-[-8%] h-[124%] w-[118%] overflow-visible" fill="none">
        <path
          ref={path}
          d="M165 9C300-4 396 22 393 66c-3 42-96 60-200 58C84 122 4 103 7 64 10 26 104 4 232 11"
          pathLength={1}
          strokeDasharray="1 1"
          stroke="#F5D328"
          strokeWidth={6}
          strokeLinecap="round"
        />
      </svg>
      <span ref={cursor} className="pointer-events-none absolute z-20" style={{ left: '40%', top: '-4%' }}>
        <Cursor x={0} y={0} color="#E08A1B" label="SEO" ui={ui} />
      </span>
    </span>
  )
}

/** 4. Everyone meets under the finished word. */
function TeamScene({ word, ui }: SceneProps) {
  const step = useSteps([350, 520, 690])
  const spread = ui < 1 ? 1.2 : 1
  return (
    <span className="relative inline-block text-[#FF5A36]">
      {word}
      <Cursor x={step >= 1 ? 50 - 72 * spread : 30} y={step >= 1 ? 116 : 190} visible={step >= 1} color="#6D4AFF" label="Design" ui={ui} />
      <Cursor x={step >= 2 ? 44 : 50} y={step >= 2 ? 126 : 200} visible={step >= 2} color="#E5407A" label="Build" ui={ui} flip />
      <Cursor x={step >= 3 ? 50 + 34 * spread : 70} y={step >= 3 ? 114 : 190} visible={step >= 3} color="#E08A1B" label="SEO" ui={ui} />
    </span>
  )
}

function Panel({ show, ui, width, children }: { show: boolean; ui: number; width: number; children: ReactNode }) {
  return (
    <span
      className="absolute left-1/2 top-[118%] z-10 block origin-top rounded-[12px] bg-[#161616] px-[14px] py-[11px] font-normal tracking-normal text-white shadow-[0_18px_40px_-16px_rgba(10,10,10,0.6)]"
      style={{
        width,
        marginLeft: -width / 2,
        opacity: show ? 1 : 0,
        transform: `scale(${show ? ui : ui * 0.85}) translateY(${show ? 0 : -10}px)`,
        transition: 'opacity 300ms, transform 400ms cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {children}
    </span>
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
