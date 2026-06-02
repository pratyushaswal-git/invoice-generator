import { useState } from 'preact/hooks'
import { Link, useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import { LogoMark, ArrowLeftIcon } from './ui/icons.jsx'
import ConfirmDialog from './ui/ConfirmDialog.jsx'

export default function NavHeader({ backToDashboard = false }) {
  const { logout } = useAuth()
  const [location] = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)

  const isActive = (path) => location === path

  const handleLogout = () => setConfirmLogout(true)

  const navLink = (href, label) => (
    <Link
      href={href}
      class={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
        isActive(href)
          ? 'text-brand-700 bg-brand-50'
          : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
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
              class="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              <ArrowLeftIcon size={16} />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link href="/dashboard" class="flex items-center gap-2.5 group">
              <LogoMark size={30} class="shrink-0" />
              <span class="font-semibold text-gray-900 text-sm tracking-tight hidden sm:block">
                Invoice Generator
              </span>
            </Link>
          )}
        </div>

        {/* Desktop nav */}
        <nav class="hidden sm:flex items-center gap-1">
          {navLink('/dashboard', 'Dashboard')}
          {navLink('/profile', 'Profile')}
          <div class="w-px h-5 bg-gray-200 mx-2" />
          <button
            onClick={handleLogout}
            class="text-sm font-medium text-gray-500 hover:text-gray-900 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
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
          <span class="block w-5 h-0.5 bg-gray-700 mb-1 rounded-full" />
          <span class="block w-5 h-0.5 bg-gray-700 mb-1 rounded-full" />
          <span class="block w-5 h-0.5 bg-gray-700 rounded-full" />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div class="sm:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1 animate-fade-in">
          <Link
            href="/dashboard"
            onClick={() => setMenuOpen(false)}
            class={`text-sm font-medium px-3 py-2 rounded-lg ${isActive('/dashboard') ? 'text-brand-700 bg-brand-50' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Dashboard
          </Link>
          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            class={`text-sm font-medium px-3 py-2 rounded-lg ${isActive('/profile') ? 'text-brand-700 bg-brand-50' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Profile
          </Link>
          <button
            onClick={() => { setMenuOpen(false); handleLogout() }}
            class="text-sm font-medium text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg text-left"
          >
            Logout
          </button>
        </div>
      )}

      <ConfirmDialog
        open={confirmLogout}
        title="Log out?"
        message="You'll need to sign in again to access your invoices."
        confirmLabel="Log out"
        onConfirm={() => { setConfirmLogout(false); logout() }}
        onCancel={() => setConfirmLogout(false)}
      />
    </header>
  )
}
