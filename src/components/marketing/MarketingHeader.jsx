import { useState, useEffect } from 'preact/hooks'
import { Link } from 'wouter/preact'
import { useAuth } from '../../context/AuthContext.jsx'
import Button from '../ui/Button.jsx'
import { LogoMark } from '../ui/icons.jsx'
import PitchDownloadLink from './PitchDownloadLink.jsx'

export default function MarketingHeader() {
  const { isLoggedIn } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    ['Features', '/#features'],
    ['Templates', '/#templates'],
    ['How it works', '/#how'],
    ['Contact', '/contact'],
  ]

  return (
    <header
      class={`sticky top-0 z-40 transition-colors ${
        scrolled ? 'bg-white/90 backdrop-blur border-b border-gray-200' : 'bg-transparent'
      }`}
    >
      <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" class="flex items-center gap-2.5">
          <LogoMark size={30} />
          <span class="font-bold text-gray-900 tracking-tight">Invoice Generator</span>
        </Link>

        <nav class="hidden lg:flex items-center gap-7">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} class="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <div class="flex items-center gap-2">
          <PitchDownloadLink variant="header" />
          {isLoggedIn ? (
            <Button href="/dashboard" size="sm">Go to dashboard</Button>
          ) : (
            <>
              <Button href="/login" variant="ghost" size="sm" class="hidden lg:inline-flex">Sign in</Button>
              <Button href="/login" size="sm">Get started</Button>
            </>
          )}
          <button
            class="lg:hidden p-2 -mr-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span class="block w-5 h-0.5 bg-gray-700 mb-1 rounded-full" />
            <span class="block w-5 h-0.5 bg-gray-700 mb-1 rounded-full" />
            <span class="block w-5 h-0.5 bg-gray-700 rounded-full" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div class="lg:hidden border-t border-gray-100 bg-white px-5 py-3 flex flex-col gap-1 animate-fade-in">
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              class="text-sm font-medium text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg"
            >
              {label}
            </a>
          ))}
          <PitchDownloadLink variant="mobile" />
        </div>
      )}
    </header>
  )
}
