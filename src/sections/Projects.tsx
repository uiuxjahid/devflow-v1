/**
 * Projects — scattered rows of work with a liquid image change on hover
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap'
type Project = {
  name: string
  tags: string[]
  time: string
  image: string
  hover: string
  href: string
  /** left, top, width, image height on the 1600px artboard */
  box: [number, number, number, number]
}

const PROJECTS: Project[] = [
  { name: 'Earth Security', tags: ['Web Design', 'Webflow Build', 'SEO'], time: 'Live in 5 weeks', image: './images/earth-security.webp', hover: './images/earth-security-2.webp', href: '#project-earth-security', box: [677, 500, 857, 580] },
  { name: 'Rosora', tags: ['Migration', 'Rebuild'], time: 'Live in 8 weeks', image: './images/rosora.webp', hover: './images/rosora-2.webp', href: '#project-rosora', box: [66, 762, 437, 437] },
  { name: 'Actuways AG', tags: ['AI platform', 'Webflow Build', 'AEO'], time: 'Live in 6 weeks', image: './images/actuways.webp', hover: './images/actuways-2.webp', href: '#project-actuways', box: [887, 1385, 472, 472] },
  { name: 'Tableside Creatives', tags: ['Agency site', 'Design + Build'], time: 'Live in 5 weeks', image: './images/tableside.webp', hover: './images/tableside-2.webp', href: '#project-tableside', box: [197, 1647, 472, 472] },
  { name: 'E-Klaz', tags: ['Education', 'Webflow Build', 'SEO'], time: 'Live in 10 weeks', image: './images/e-klaz.webp', hover: './images/e-klaz-2.webp', href: '#project-e-klaz', box: [1054, 2175, 480, 480] },
  { name: 'RealSatisfied', tags: ['Figma to Webflow'], time: 'Live in 6 weeks', image: './images/realsatisfied.webp', hover: './images/realsatisfied-2.webp', href: '#project-realsatisfied', box: [66, 2350, 726, 490] },
]
const INTRO = 'Real websites for UK and international clients. Every project has a fixed price, a clear timeline and a result.'

export default function Projects() {
  return <Responsive id="projects" className="bg-[#0A0A0A] text-[#FCFCFA]" desktop={<Desktop />} mobile={<Mobile />} />
}

function Desktop() {
  return (
    <Artboard height={3060} className="text-[#FCFCFA]">
      <Reveal style={at(66, 140)}>
        <Tag dark>Selected work</Tag>
      </Reveal>
      <Reveal delay={200} style={at(434, 122, 1000)}>
        <h2 className="text-[96px] font-medium leading-[100px] tracking-[-0.03em]">Recent <span className="text-[#8E8E8B]">Webflow projects</span></h2>
      </Reveal>
      <Reveal delay={300} style={at(434, 248, 640)}>
        <p className="text-[20px] leading-[30px] tracking-[-0.01em] text-[#A3A3A3]">{INTRO}</p>
      </Reveal>
      {PROJECTS.map((project) => {
        const [left, top, width, height] = project.box
        return (
          <Reveal key={project.name} style={at(left, top, width)}>
            <Card project={project} height={height} />
          </Reveal>
        )
      })}
    </Artboard>
  )
}

function Mobile() {
  return (
    <div className="px-[20px] py-[72px] text-[#FCFCFA]">
      <Reveal>
        <Tag dark>Selected work</Tag>
      </Reveal>
      <Reveal delay={150} className="mt-[18px]">
        <h2 className="text-[42px] font-medium leading-[45px] tracking-[-0.027em]">Recent <span className="text-[#8E8E8B]">Webflow projects</span></h2>
      </Reveal>
      <Reveal delay={250} className="mt-[14px]">
        <p className="text-[17px] leading-[25px] text-[#A3A3A3]">{INTRO}</p>
      </Reveal>
      <div className="mt-[36px] flex flex-col gap-[44px]">
        {PROJECTS.map((project) => (
          <Reveal key={project.name}>
            <Card project={project} height={250} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Card({ project, height }: { project: Project; height: number }) {
  const [active, setActive] = useState(false)
  return (
    <a
      href={project.href}
      className="block rounded-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#0BB365]"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div className="relative overflow-hidden rounded-[14px] bg-[#1E1E1E]" style={{ height }}>
        <LiquidImage from={project.image} to={project.hover} alt={`${project.name} website designed and built by Devflow`} active={active} />
        <span className="absolute inset-0 bg-[#0A0A0A] transition-opacity duration-700" style={{ opacity: active ? 0.2 : 0 }} />
        <CursorArrow active={active} />
      </div>
      <div className="mt-[18px] flex items-baseline justify-between gap-[16px]">
        <h3 className="text-[32px] font-medium leading-[38px] tracking-[-0.022em] max-md:text-[25px] max-md:leading-[30px]">{project.name}</h3>
        <span className="flex shrink-0 items-center gap-[8px] text-[14px] text-[#A3A3A3]">
          <span className="h-[7px] w-[7px] rounded-full bg-[#0BB365]" />
          {project.time}
        </span>
      </div>
      <div className="mt-[10px] flex flex-wrap gap-[6px]">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-[8px] border border-[#3A3A3A] px-[10px] text-[14px] leading-[27px] text-[#C9C9C6]">
            {tag}
          </span>
        ))}
      </div>
    </a>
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

const VERTEX = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`

const FRAGMENT = `precision highp float;
varying vec2 v; uniform sampler2D a; uniform sampler2D b; uniform float k; uniform float t; uniform vec4 ca; uniform vec4 cb;
vec2 wave(vec2 u){ return vec2(sin(u.y*9. + t*2.1 + sin(u.x*6. + t)*1.7), cos(u.x*7. - t*1.6 + sin(u.y*11. + t*1.3)*1.5)); }
vec4 take(sampler2D s, vec2 u, vec4 c){ return texture2D(s, clamp(u, .002, .998) * c.xy + c.zw); }
void main(){
  float bend = sin(k * 3.14159);
  vec2 w = wave(v) + .55 * wave(v * 2.4 + 3.1);
  vec2 d = w * bend * vec2(.075, .1);
  float m = smoothstep(.2, .8, k + (w.x + w.y) * .06 * bend);
  gl_FragColor = mix(take(a, v + d, ca), take(b, v - d * .7, cb), m);
}`

function LiquidImage({ from, to, alt, active }: { from: string; to: string; alt: string; active: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const first = useRef<HTMLImageElement>(null)
  const second = useRef<HTMLImageElement>(null)
  const run = useRef<((on: boolean) => void) | null>(null)
  const [plain, setPlain] = useState(false)

  useEffect(() => {
    if (!active && !run.current) return
    let cancelled = false
    const start = async () => {
      if (!run.current) {
        const [a, b] = [first.current, second.current]
        if (!canvas.current || !a || !b) return
        await Promise.all([a.decode(), b.decode()]).catch(() => undefined)
        if (cancelled) return
        run.current = prefersReducedMotion() ? null : createLiquid(canvas.current, a, b)
      }
      if (run.current) run.current(active)
      else setPlain(true)
    }
    void start()
    return () => {
      cancelled = true
    }
  }, [active])

  return (
    <div className="absolute inset-0">
      <img ref={first} src={from} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <img
        ref={second}
        src={to}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500"
        style={{ opacity: plain && active ? 1 : 0 }}
      />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  )
}

/** Returns a function that plays the change forwards (true) or backwards (false), or null without WebGL. */
function createLiquid(canvas: HTMLCanvasElement, from: HTMLImageElement, to: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false })
  if (!gl) return null
  const program = gl.createProgram()!
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  ;[from, to].forEach((image, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.uniform1i(uniform(unit ? 'b' : 'a'), unit)
  })
  const visible = { value: 0 }
  let target = 0
  let last = 0
  let frame = 0

  /** Same crop as CSS object-fit: cover (focus 0.5 = centre, 1 = top). */
  const cover = (image: HTMLImageElement, focus: number) => {
    const boxRatio = canvas.width / canvas.height
    const ratio = image.naturalWidth / image.naturalHeight
    const sx = Math.min(1, boxRatio / ratio)
    const sy = Math.min(1, ratio / boxRatio)
    return [sx, sy, (1 - sx) / 2, (1 - sy) * focus] as const
  }
  const draw = (now: number) => {
    const dt = Math.min(48, now - (last || now))
    last = now
    const step = dt / 950
    visible.value = target > visible.value ? Math.min(target, visible.value + step) : Math.max(target, visible.value - step)
    const x = visible.value
    gl.uniform1f(uniform('k'), x * x * (3 - 2 * x))
    gl.uniform1f(uniform('t'), now / 1000)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    frame = x === target ? 0 : requestAnimationFrame(draw)
  }
  return (on: boolean) => {
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const { width, height } = canvas.getBoundingClientRect()
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform4f(uniform('ca'), ...cover(from, 0.5))
    gl.uniform4f(uniform('cb'), ...cover(to, 1))
    target = on ? 1 : 0
    cancelAnimationFrame(frame)
    last = 0
    draw(performance.now())
  }
}

const ARROW = { size: 84, far: 104, near: 58 }
/** Round arrow button that trails the pointer: it keeps its distance while the pointer moves and comes close when it stops. */
function CursorArrow({ active }: { active: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const node = ref.current
    const box = node?.parentElement
    if (!active || !node || !box) return
    const { offsetWidth: w, offsetHeight: h } = box
    const edge = ARROW.size / 2 + 10
    const mouse = { x: w / 2, y: h / 2, seen: false }
    const spot = { x: w / 2, y: h / 2 }
    const side = { x: 0.707, y: 0.707 } // where the button sits, seen from the pointer
    const aim = { ...side }
    let gap = 0
    let movedAt = 0
    let last = performance.now()
    let frame = 0
    const place = () => {
      node.style.left = `${spot.x}px`
      node.style.top = `${spot.y}px`
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      // The card can be scaled, so screen pixels are turned into the card's own pixels.
      const rect = box.getBoundingClientRect()
      const x = ((event.clientX - rect.left) * w) / rect.width
      const y = ((event.clientY - rect.top) * h) / rect.height
      const length = Math.hypot(x - mouse.x, y - mouse.y)
      if (mouse.seen && length > 1.5) {
        // Always behind the movement.
        aim.x = (mouse.x - x) / length
        aim.y = (mouse.y - y) / length
      }
      mouse.x = x
      mouse.y = y
      movedAt = performance.now()
      if (!mouse.seen) {
        mouse.seen = true
        gap = ARROW.near
        spot.x = Math.min(w - edge, Math.max(edge, mouse.x))
        spot.y = Math.min(h - edge, Math.max(edge, mouse.y))
      }
    }
    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 1000
      last = now
      if (mouse.seen) {
        const moving = now - movedAt < 110
        gap += ((moving ? ARROW.far : ARROW.near) - gap) * (1 - Math.exp(-dt * (moving ? 9 : 5)))
        const turn = 1 - Math.exp(-dt * 8)
        side.x += (aim.x - side.x) * turn
        side.y += (aim.y - side.y) * turn
        const length = Math.hypot(side.x, side.y) || 1
        const dx = (side.x / length) * gap
        const dy = (side.y / length) * gap
        // Near an edge it changes side, so it never covers the pointer.
        const x = mouse.x + (mouse.x + dx > w - edge || mouse.x + dx < edge ? -dx : dx)
        const y = mouse.y + (mouse.y + dy > h - edge || mouse.y + dy < edge ? -dy : dy)
        const pull = prefersReducedMotion() ? 1 : 1 - Math.exp(-dt * 11)
        spot.x += (Math.min(w - edge, Math.max(edge, x)) - spot.x) * pull
        spot.y += (Math.min(h - edge, Math.max(edge, y)) - spot.y) * pull
      }
      place()
      frame = requestAnimationFrame(tick)
    }
    place()
    window.addEventListener('pointermove', onMove)
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [active])
  return (
    <span ref={ref} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10">
      <span
        className="grid place-items-center rounded-full bg-[#FCFCFA] text-[#0A0A0A] shadow-[0_16px_40px_-12px_rgba(10,10,10,0.55)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ width: ARROW.size, height: ARROW.size, margin: -ARROW.size / 2, transform: active ? 'none' : 'scale(0.2)', opacity: active ? 1 : 0 }}
      >
        <ArrowIcon size={34} />
      </span>
    </span>
  )
}
