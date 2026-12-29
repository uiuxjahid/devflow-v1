/**
 * Hero visual — isometric project collage with slow parallax
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
const COLLAGE = './images/hero-collage.webp'
const COLLAGE_ALT = 'Nine websites designed and built by Devflow, laid out in an isometric grid'

export default function HeroVisual() {
  return (
    <Responsive
      className="bg-[#F3F3F3]"
      desktop={
        <Artboard height={640}>
          <Collage />
        </Artboard>
      }
      mobile={
        <div className="h-[280px] overflow-hidden">
          <Collage />
        </div>
      }
    />
  )
}

function Collage() {
  const [ref, y, vh] = useSectionScroll<HTMLDivElement>()
  // -1 when the block enters from below, +1 when it has left at the top.
  const progress = Math.min(1, Math.max(-1, (y + vh * 0.2) / vh))
  const shift = prefersReducedMotion() ? 0 : progress * 6
  return (
    <div ref={ref} className="h-full w-full overflow-hidden">
      <img
        src={COLLAGE}
        alt={COLLAGE_ALT}
        className="h-full w-full object-cover will-change-transform"
        style={{ transform: `translateY(${shift}%) scale(1.14)` }}
      />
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
