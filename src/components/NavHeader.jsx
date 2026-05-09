import { useState } from 'preact/hooks'
import { Link, useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'

export default function NavHeader({ backToDashboard = false }) {
  const { logout } = useAuth()
  const [location] = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path) => location === path

  const handleLogout = () => {
    if (window.confirm('Log out of your account?')) {
      logout()
    }
  }

  const navLink = (href, label) => (
    <Link
      href={href}
      class={`text-sm font-medium transition-colors ${
        isActive(href)
          ? 'text-gray-900 underline underline-offset-4'
          : 'text-gray-500 hover:text-gray-900'
      }`}
    >
      {label}
    </Link>
  )

  return (
    <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div class="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Left: logo / back link */}
        <div class="flex items-center gap-3">
          {backToDashboard ? (
            <Link
              href="/dashboard"
              class="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              <span class="text-base leading-none">←</span>
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link href="/dashboard" class="flex items-center gap-2 group">
              <span class="w-7 h-7 rounded-lg bg-gray-900 flex items-center justify-center text-white text-xs font-bold">
                IV
              </span>
              <span class="font-semibold text-gray-900 text-sm hidden sm:block">
                Invoice Generator
              </span>
            </Link>
          )}
        </div>

        {/* Desktop nav */}
        <nav class="hidden sm:flex items-center gap-6">
          {navLink('/dashboard', 'Dashboard')}
          {navLink('/profile', 'Profile')}
          <button
            onClick={handleLogout}
            class="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            Logout
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          class="sm:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span class="block w-5 h-0.5 bg-gray-700 mb-1" />
          <span class="block w-5 h-0.5 bg-gray-700 mb-1" />
          <span class="block w-5 h-0.5 bg-gray-700" />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div class="sm:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-3">
          <Link
            href="/dashboard"
            onClick={() => setMenuOpen(false)}
            class={`text-sm font-medium ${isActive('/dashboard') ? 'text-gray-900' : 'text-gray-500'}`}
          >
            Dashboard
          </Link>
          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            class={`text-sm font-medium ${isActive('/profile') ? 'text-gray-900' : 'text-gray-500'}`}
          >
            Profile
          </Link>
          <button
            onClick={() => { setMenuOpen(false); handleLogout() }}
            class="text-sm font-medium text-gray-500 text-left"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  )
}
