/**
 * Navbar — logo, centre "Menu" pill and call button
 * 100% self-contained. Needs: only React 18 + Tailwind CSS.
 * Fonts load from Google Fonts (no npm package). Images live in public/images.
 */
import { useEffect, useState, type ReactNode } from 'react'

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Inter:wght@400;600&display=swap'
/** The bar hides while the visitor scrolls towards the top. Change to 'down' to hide it on the way down instead. */
const HIDE_WHILE_SCROLLING: 'up' | 'down' = 'up'

const BOOK_URL = 'https://www.devflow.co.uk/book-now'
const LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: 'https://www.devflow.co.uk/blog' },
]

export default function Navbar() {
  useGoogleFonts()
  const width = useViewportWidth()
  const scale = width >= 768 ? width / 1600 : 1
  const { hidden, atTop } = useNavState()
  const [open, setOpen] = useState(false)
  const isHidden = hidden && !open

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 font-['Inter_Tight',Inter,sans-serif] text-[#0A0A0A] antialiased transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ transform: isHidden ? 'translateY(-110%)' : 'none' }}
      {...(isHidden ? { inert: '' } : {})}
    >
      {open && <button aria-label="Close menu" className="fixed inset-0 h-screen w-full cursor-default" onClick={() => setOpen(false)} />}
      <div
        className={`absolute inset-x-0 top-0 bg-[#FCFCFA]/85 backdrop-blur-[14px] transition-opacity duration-300 ${atTop ? 'opacity-0' : 'opacity-100'}`}
        style={{ height: width >= 768 ? 88 * scale : 68 }}
      />
      {width >= 768 ? (
        <div className="relative h-[88px] w-[1600px] origin-top-left" style={{ transform: `scale(${scale})` }}>
          <div className="absolute left-[66px] top-[21px]">
            <Logo />
          </div>
          <div className="absolute left-1/2 top-[20px] -translate-x-1/2">
            <MenuPill open={open} setOpen={setOpen} />
          </div>
          <div className="absolute right-[66px] top-[19px] flex items-center gap-[22px]">
            <TextLink href="tel:+447731705315" className="text-[15px] text-[#5C5C5C]">
              +44 7731 705315
            </TextLink>
            <Button href={BOOK_URL}>Book a free call</Button>
          </div>
        </div>
      ) : (
        <div className="relative flex h-[68px] items-center justify-between px-[20px]">
          <Logo />
          <MenuPill open={open} setOpen={setOpen} mobile />
        </div>
      )}
    </header>
  )
}

function useNavState() {
  const [state, setState] = useState({ hidden: false, atTop: true })
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const atTop = y < 40
      const moved = y - last
      if (Math.abs(moved) < 6 && !atTop) return
      const direction = moved < 0 ? 'up' : 'down'
      last = y
      setState({ hidden: !atTop && direction === HIDE_WHILE_SCROLLING, atTop })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return state
}

function MenuPill({ open, setOpen, mobile = false }: { open: boolean; setOpen: (open: boolean) => void; mobile?: boolean }) {
  const width = open ? (mobile ? 300 : 340) : 132
  return (
    <nav
      aria-label="Main"
      className={`overflow-hidden rounded-[26px] bg-[#0A0A0A] text-[#FCFCFA] transition-[width,height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobile ? 'absolute right-[20px] top-[11px]' : ''}`}
      style={{ width, height: open ? 372 : 46 }}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex h-[46px] w-full items-center justify-between px-[20px] text-[15px] font-medium tracking-[-0.01em]"
      >
        {open ? 'Close' : 'Menu'}
        <span className="relative h-[12px] w-[18px]" aria-hidden="true">
          <span className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-[2px]'}`} />
          <span className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[8px]'}`} />
        </span>
      </button>
      <ul className="px-[20px] pt-[6px]" {...(open ? {} : { inert: '' })}>
        {LINKS.map((link, i) => (
          <li key={link.label} className="border-b border-[#2A2A2A]">
            <a
              href={link.href}
              onClick={() => setOpen(false)}
              className="group/item flex items-center justify-between py-[9px] text-[26px] font-medium leading-[30px] tracking-[-0.018em] transition-[opacity,transform,color] duration-500 hover:text-[#0BB365]"
              style={{ opacity: open ? 1 : 0, transform: open ? 'none' : 'translateY(16px)', transitionDelay: open ? `${120 + i * 45}ms` : '0ms' }}
            >
              {link.label}
              <span className="transition-transform duration-500 group-hover/item:rotate-45">
                <ArrowIcon />
              </span>
            </a>
          </li>
        ))}
        <li>
          <a href={BOOK_URL} target="_blank" rel="noreferrer" className="mt-[14px] grid h-[44px] place-items-center rounded-full bg-[#0BB365] text-[15px] font-semibold text-[#0A0A0A]">
            Book a free call
          </a>
        </li>
      </ul>
    </nav>
  )
}

/** Logo: mark, wordmark in Inter Semi Bold and the "Digital Agency" line. */
function Logo() {
  return (
    <a href="#" aria-label="Devflow, home" className="flex items-center gap-[16px] max-md:gap-[12px]">
      <LogoMark size={30} />
      <span className="flex flex-col font-['Inter',sans-serif]">
        <span className="text-[27px] font-semibold leading-[32px] tracking-[-0.03em] max-md:text-[23px] max-md:leading-[27px]">Devflow</span>
        <span className="mt-[1px] text-[11px] leading-[14px] text-[#6F6F6F]">Digital Agency</span>
      </span>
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

function useGoogleFonts() {
  useEffect(() => {
    if (document.head.querySelector(`link[href="${FONT_URL}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_URL
    document.head.appendChild(link)
  }, [])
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

function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 0h9v9H0zM11 0h13v9H11zM0 11h9v13H0zM11 11c7 0 13 6 13 13H11z" />
    </svg>
  )
}
