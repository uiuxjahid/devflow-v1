/**
 * Project detail 2 — challenge, what we did and the result, with pictures that open as they scroll in
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
type Story = {
  name: string
  /** width / height of pictures 1 to 4, so nothing is cropped */
  ratios: [number, number, number, number]
  challenge: [string, string]
  work: string
  steps: [string, string][]
  result: [string, string]
  quote?: { text: string; name: string; role: string; photo?: string }
}
const STORIES: Record<string, Story> = {
  'earth-security': {
    name: 'Earth Security', ratios: [1.136, 0.833, 1.136, 0.828],
    challenge: ['One home for *a decade of research*', 'For over a decade Earth Security has advised on systemic risk and sustainable investment. It needed a digital hub for that intelligence, and a place to show its blueprints for nature-based solutions.'],
    work: 'Complex findings, *made easy to read*',
    steps: [['Research', 'We studied how global leaders read financial and environmental intelligence, then planned the pages around it.'], ['Design', 'Clear layouts, subtle 3D imagery and GSAP animation bring the data to life.'], ['Build', 'A custom multi-language set-up on a client-first structure that can grow with the team.']],
    result: ['A research hub that *also brings investors in*', 'The new site works as a research library and as a call to action for investors. The structure is secure and scalable, so the team can keep adding to it.'],
    quote: { text: 'Responsive, professional, and delivered a high-quality, easy-to-maintain website.', name: 'Simon Cottee', role: 'Director of Operations, Earth Security' },
  },
  rosora: {
    name: 'Rosora', ratios: [0.9375, 1.058, 1.023, 1.057],
    challenge: ['Too many options, *too little clarity*', 'People looking for an assessment often face overwhelming information. Rosora needed adult and child pathways, coaching packages, Access to Work options and funding guidance kept apart, easy to scan and strictly accurate.'],
    work: 'Structure first, *then calm design*',
    steps: [['Structure', 'Category tabs and session toggles separate assessments, coaching and workplace support.'], ['Design', 'A clean, high-readability interface with calm colours and simple navigation.'], ['Pricing', 'Interactive pricing compares single sessions, bundles and instalment plans, next to clear payment terms.']],
    result: ['Visitors can see *the next step*', 'The site gives Rosora an organised foundation across assessments, coaching, employer support and Access to Work. Clear prices and payment terms take friction out of getting started.'],
  },
  actuways: {
    name: 'Actuways', ratios: [1.136, 0.833, 1.136, 0.833],
    challenge: ['Explaining *AI to engineers*', 'Actuways needed a site that matched its ambition and still felt human. It had to make the value clear, bring in leads and build authority in a global manufacturing market.'],
    work: 'Research, a style guide, *then a precise build*',
    steps: [['Research', 'UX research into what machine engineers and manufacturers each need to see.'], ['Style guide', 'A client-first style guide agreed before development, so every page stays on brand.'], ['Build', '3D imagery, GSAP animation and a custom multi-language system on Webflow.']],
    result: ['A platform ready for *a global audience*', 'The finished site presents Actuways as an innovator in its field, in more than one language. The structure is ready for new pages as the company grows.'],
    quote: { text: 'Syed and his team created an amazing design, modern, innovative, minimalistic and conversion oriented.', name: 'Fionn Kientzler', role: 'Founder, Actuways', photo: './images/fionn.webp' },
  },
  tableside: {
    name: 'Tableside', ratios: [0.833, 1.136, 1.136, 0.833],
    challenge: ['Full of video, *still fast*', 'Tableside call themselves hospitality people, building for hospitality venues. The site had to carry high-quality video and photography without slowing down, and feel as human as a good meal out.'],
    work: 'Warm design *on a solid build*',
    steps: [['Design system', 'A Figma system that pairs warm tones with modern typography.'], ['Page structure', 'A results-first layout that leads venues from the work to an enquiry.'], ['Build', 'Dynamic CMS, SEO schema and custom motion design in Webflow.']],
    result: ['The team *runs it themselves*', 'A modular build gives Tableside full control of its content, so changes don’t need a developer. Every page gives venues a clear way to get in touch.'],
  },
  'e-klaz': {
    name: 'E-Klaz', ratios: [0.9375, 1.058, 1.023, 1.057],
    challenge: ['Every country has *its own rules*', 'Admissions, institutions and visa steps change from country to country. The site had to show each route clearly, without clutter or exaggerated claims, and guide students towards a conversation with the team.'],
    work: 'A system that keeps *dense information readable*',
    steps: [['Visual system', 'Deep navy and coral, with Lexend and Urbanist, keep long pages easy to scan.'], ['Pages', 'Country pages, step-by-step breakdowns and FAQs, all built from shared components.'], ['Copy', 'Grounded, accurate wording that sets realistic expectations from the start.']],
    result: ['Easy to use, *easy to update*', 'Students can see what to expect before they book a consultation. The E-Klaz team can update country details and institutions in the Webflow CMS as partnerships change.'],
  },
  realsatisfied: {
    name: 'RealSatisfied', ratios: [1.136, 0.833, 1.136, 0.833],
    challenge: ['An intricate design, *no shortcuts*', 'The site had to look the same as the approved Figma file, including its custom sliders, and still be fast, organised and easy to manage.'],
    work: 'Built to match, *built to last*',
    steps: [['Structure', 'A clean, organised Webflow build on the client-first framework.'], ['Interactions', 'Custom sliders and JavaScript, written for the interactions in the design.'], ['Detail', 'Type, spacing and layout matched to the original Figma file.']],
    result: ['The design, *live*', 'The finished site stays true to the original Figma design, with a structure the team can manage and extend.'],
  },
}

export default function ProjectStory({ slug = 'earth-security' }: { slug?: string }) {
  const key = STORIES[slug] ? slug : 'earth-security'
  const story = STORIES[key]
  const [r1, r2, r3, r4] = story.ratios
  const picture = (n: number) => `./images/${key}-g${n}.webp`
  return (
    <Flow className="bg-[#FCFCFA]">
      <div className="px-[66px] pb-[150px] max-md:px-[20px] max-md:pb-[72px]">
        <TextBlock label="The challenge" title={story.challenge[0]} text={story.challenge[1]} />
        <Pair
          left={{ src: picture(1), ratio: r1, alt: `${story.name} website on a device` }}
          right={{ src: picture(2), ratio: r2, alt: `${story.name} website on a device, second view` }}
        />
        <TextBlock label="What we did" title={story.work}>
          <dl className="mt-[48px] grid grid-cols-3 gap-[32px] max-md:mt-[28px] max-md:grid-cols-1 max-md:gap-[20px]">
            {story.steps.map(([title, text], i) => (
              <Reveal key={title} delay={i * 110} className="border-t border-[#0A0A0A]/20 pt-[18px]">
                <dt className="text-[22px] font-medium tracking-[-0.018em]">{title}</dt>
                <dd className="mt-[8px] text-[17px] leading-[25px] text-[#5C5C5C]">{text}</dd>
              </Reveal>
            ))}
          </dl>
        </TextBlock>
        <Pair
          left={{ src: picture(3), ratio: r3, alt: `${story.name} colour palette` }}
          right={{ src: picture(4), ratio: r4, alt: `${story.name} typography` }}
        />
        <Curtain className="mt-[32px] h-[1000px] max-md:mt-[12px] max-md:h-[400px]">
          <ScrollImage src={picture(5)} alt={`Full ${story.name} home page on desktop and mobile`} />
        </Curtain>
        <TextBlock label="The result" title={story.result[0]} text={story.result[1]} last={!story.quote} />
        {story.quote && (
          <Reveal className="rounded-[14px] bg-[#F3F3F3] px-[64px] py-[64px] max-md:px-[20px] max-md:py-[30px]">
            <figure>
              <Stars size={20} />
              <blockquote className="mt-[24px] max-w-[1180px] text-[50px] font-medium leading-[58px] tracking-[-0.027em] max-md:mt-[16px] max-md:text-[26px] max-md:leading-[32px]">“{story.quote.text}”</blockquote>
              <figcaption className="mt-[36px] flex items-center gap-[14px] text-[17px] leading-[23px] max-md:mt-[22px] max-md:text-[15px]">
                {story.quote.photo && <img src={story.quote.photo} alt="" className="h-[54px] w-[54px] rounded-full object-cover object-[50%_12%]" />}
                <span>
                  <span className="block font-medium">{story.quote.name}</span>
                  <span className="text-[#5C5C5C]">{story.quote.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        )}
      </div>
    </Flow>
  )
}

function TextBlock({ label, title, text, last = false, children }: { label: string; title: string; text?: string; last?: boolean; children?: ReactNode }) {
  return (
    <div className={`flex pt-[130px] max-md:flex-col max-md:pt-[64px] ${last ? '' : 'pb-[110px] max-md:pb-[40px]'}`}>
      <p className="w-[368px] shrink-0 pt-[14px] text-[17px] text-[#5C5C5C] max-md:w-auto max-md:pb-[10px] max-md:pt-0 max-md:text-[15px]">{label}</p>
      <div className="flex-1">
        <h2 className="max-w-[960px] text-balance text-[64px] font-medium leading-[70px] tracking-[-0.03em] max-md:text-[34px] max-md:leading-[38px]">
          <LitText text={title} />
        </h2>
        {text && (
          <Reveal delay={120}>
            <p className="mt-[28px] max-w-[760px] text-[21px] leading-[32px] tracking-[-0.01em] text-[#5C5C5C] max-md:mt-[16px] max-md:text-[17px] max-md:leading-[26px]">{text}</p>
          </Reveal>
        )}
        {children}
      </div>
    </div>
  )
}

type Picture = { src: string; ratio: number; alt: string }
/** Two pictures of the same height; each one gets the width its own shape needs. */
function Pair({ left, right }: { left: Picture; right: Picture }) {
  return (
    <div className="flex gap-[32px] max-md:flex-col max-md:gap-[12px]">
      {[left, right].map((item, i) => (
        <Curtain key={item.src} delay={i * 120} className="min-w-0 max-md:!flex-none" style={{ flex: `${item.ratio} 1 0%`, aspectRatio: item.ratio }}>
          <img src={item.src} alt={item.alt} className="h-full w-full scale-[1.015] object-cover" />
        </Curtain>
      ))}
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

/** Pixels scrolled since the top of the element reached the top of the screen (negative before that). */
function useSectionScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [state, setState] = useState({ y: -9999, vh: 900 })
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      if (ref.current) setState({ y: -ref.current.getBoundingClientRect().top, vh: window.innerHeight })
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  return [ref, state.y, state.vh] as const
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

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

/** The picture opens upwards from its bottom edge and comes out of the dark. */
function Curtain({ children, className = '', style, delay = 0 }: { children: ReactNode; className?: string; style?: CSSProperties; delay?: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.12)
  const shown = inView || prefersReducedMotion()
  const ease = `1400ms cubic-bezier(0.7,0,0.15,1) ${shown ? delay : 0}ms`
  return (
    <div ref={ref} className={className} style={style}>
      <div
        className="relative h-full w-full overflow-hidden bg-[#E9E9E6]"
        style={{ clipPath: shown ? 'inset(0 0 0 0 round 14px)' : 'inset(100% 0 0 0 round 14px)', transition: `clip-path ${ease}` }}
      >
        {children}
        <span className="pointer-events-none absolute inset-0 bg-[#0A0A0A]" style={{ opacity: shown ? 0 : 0.92, transition: `opacity ${ease}` }} />
      </div>
    </div>
  )
}

/** Moves an image that is taller than its box from top to bottom while the box crosses the screen. */
function ScrollImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  const box = ref.current
  const shownHeight = box ? box.getBoundingClientRect().height : 1
  const p = prefersReducedMotion() ? 0 : clamp01((y + vh * 0.85) / (vh * 0.85 + shownHeight * 0.75))
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <img src={src} alt={alt} className={`block w-full will-change-transform ${className}`} style={{ transform: `translateY(calc(${-p * 100}% + ${p * (box?.offsetHeight ?? 0)}px))` }} />
    </div>
  )
}

/** Words fade in to full colour as the text moves up the screen. The part between *stars* ends in grey. */
function LitText({ text }: { text: string }) {
  const [ref, y, vh] = useSectionScroll<HTMLSpanElement>()
  const words = text.split('*').flatMap((part, i) => part.trim().split(/\s+/).filter(Boolean).map((word) => ({ word, grey: i % 2 === 1 })))
  const p = prefersReducedMotion() ? 1 : clamp01((y + vh * 0.9) / (vh * 0.45))
  return (
    <span ref={ref} className="block">
      {words.map(({ word, grey }, i) => (
        <span key={i} className={`transition-opacity duration-300 ${grey ? 'text-[#8E8E8B]' : ''}`} style={{ opacity: 0.28 + 0.72 * clamp01(p * (words.length + 3) - i) }}>
          {word}{' '}
        </span>
      ))}
    </span>
  )
}
