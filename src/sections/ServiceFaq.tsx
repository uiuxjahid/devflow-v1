/**
 * Service detail 7 — questions about this service
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
type Content = { name: string; faqs: { q: string; a: string }[] }
const SERVICES: Record<string, Content> = {
  'web-design': { name: 'Web Design', faqs: [{ q: 'How long does website design take?', a: 'Usually 3–6 weeks for design and build, depending on page count and content.' }, { q: 'Do you write the copy?', a: 'We structure every page and write headlines and key sections. We can bring in a copywriter for long-form copy.' }, { q: 'How many revisions do I get?', a: 'Two rounds on the homepage concept and two on inner pages.' }, { q: 'Can you design without building?', a: 'Yes. We can hand over Figma files and a design system for your own developers.' }] },
  'webflow-development': { name: 'Webflow Development', faqs: [{ q: 'What is the Lumos framework?', a: 'A fluid, modular way of structuring Webflow sites. It keeps pages fast and makes it easy for any developer to take over later.' }, { q: 'Can you work on our existing Webflow site?', a: 'Yes. We tidy class structures, fix speed issues and add new pages.' }, { q: 'Can our team edit the site?', a: 'Yes. You get a simple CMS and a recorded walkthrough.' }, { q: 'Which integrations can you set up?', a: 'HubSpot, Zapier, Make, Memberstack, Finsweet attributes and custom webhooks.' }] },
  'figma-to-webflow': { name: 'Figma to Webflow', faqs: [{ q: 'How long does Figma to Webflow take?', a: 'Most builds take 2–3 weeks. Complex animation or large CMS builds take 4–5.' }, { q: 'Will it match my design exactly?', a: 'Yes. Pixel-accurate builds are our priority.' }, { q: 'Do you work with agencies?', a: 'Yes, white-label under your brand and NDA.' }, { q: 'What do you need to start?', a: 'Your Figma file, fonts and brand assets, and a 30-minute call about CMS and functionality.' }] },
  'webflow-migration': { name: 'Webflow Migration', faqs: [{ q: 'Will we lose Google rankings?', a: 'Some short-term movement is normal. With 1:1 redirects and faster pages, most sites recover and improve.' }, { q: 'Can you move all our blog posts?', a: 'Yes, with images, dates and categories, into Webflow CMS.' }, { q: 'Will there be downtime?', a: 'No planned downtime. We build on staging and switch the domain after your approval.' }, { q: 'Do you migrate from Wix or Squarespace?', a: 'Yes, with the same process.' }] },
  'seo-aeo': { name: 'SEO & AEO', faqs: [{ q: 'What is AEO?', a: 'Answer engine optimisation: structuring your content so AI tools like ChatGPT and Google AI Overviews can understand and quote it.' }, { q: 'Can you guarantee first-page rankings?', a: 'No one honestly can. We guarantee a technically sound site and content built around what your customers search.' }, { q: 'How long until we see results?', a: 'Technical fixes are picked up within weeks; ranking gains usually build over 2–6 months.' }, { q: 'Do you do SEO for non-Webflow sites?', a: 'We offer audits for any site, and SEO-safe migrations to Webflow.' }] },
}

export default function ServiceFaq({ slug = 'web-design' }: { slug?: string }) {
  const service = SERVICES[slug] ?? SERVICES['web-design']
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <Flow className="bg-[#FCFCFA]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="flex min-h-[620px] gap-[60px] px-[66px] pb-[120px] max-md:min-h-0 max-md:flex-col max-md:gap-[20px] max-md:px-[20px] max-md:pb-[60px]">
        <div className="w-[544px] shrink-0 max-md:w-auto">
          <Reveal>
            <Tag>FAQ</Tag>
          </Reveal>
          <Reveal delay={150} className="mt-[24px] max-md:mt-[18px]">
            <h2 className="text-[60px] font-medium leading-[65px] tracking-[-0.03em] max-md:text-[38px] max-md:leading-[41px]">
              {service.name}
              <span className="block text-[#8E8E8B]">questions</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={200} className="flex-1">
          <Accordion key={service.name} items={service.faqs} />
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
