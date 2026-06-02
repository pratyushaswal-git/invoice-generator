import { useState } from 'preact/hooks'
import { useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/ui/Button.jsx'
import { LogoMark } from '../components/ui/icons.jsx'
import { inputClass } from '../components/ui/ui.js'

export default function LoginPage() {
  const { login } = useAuth()
  const [, navigate] = useLocation()
  const [email, setEmail] = useState('demo@example.com')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = login(email, password)
    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
  }

  const fill = (em, pw) => { setEmail(em); setPassword(pw); setError('') }

  return (
    <div
      class="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style="background:radial-gradient(60rem 40rem at 50% -10%, #e0e7ff 0%, rgba(238,242,255,0) 55%), radial-gradient(50rem 40rem at 110% 110%, #eef2ff 0%, rgba(238,242,255,0) 50%), #f9fafb;"
    >
      <div class="w-full max-w-sm relative">
        {/* Card */}
        <div class="bg-white rounded-2xl shadow-card border border-gray-200/80 p-8">
          {/* Header */}
          <div class="text-center mb-8">
            <div class="inline-flex mx-auto mb-4">
              <LogoMark size={44} />
            </div>
            <h1 class="text-xl font-bold text-gray-900 tracking-tight">Invoice Generator</h1>
            <p class="text-sm text-gray-500 mt-1">Sign in to manage your invoices</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onInput={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                class={inputClass + ' py-2.5'}
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onInput={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                class={inputClass + ' py-2.5'}
              />
            </div>

            {error && (
              <p class="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" class="w-full mt-2">
              Sign in
            </Button>
          </form>
        </div>

        {/* Demo hint */}
        <div class="mt-5 bg-white/70 backdrop-blur-sm border border-gray-200/80 rounded-xl p-3.5 text-xs">
          <p class="font-semibold text-gray-600 mb-2">Demo accounts — click to fill</p>
          <div class="space-y-1.5">
            <button
              type="button"
              onClick={() => fill('demo@example.com', 'demo123')}
              class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-brand-50 border border-gray-200 hover:border-brand-200 transition-colors text-left"
            >
              <span class="font-medium text-gray-700">demo</span>
              <span class="font-mono text-gray-400">demo@example.com / demo123</span>
            </button>
            <button
              type="button"
              onClick={() => fill('test@example.com', 'test123')}
              class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-brand-50 border border-gray-200 hover:border-brand-200 transition-colors text-left"
            >
              <span class="font-medium text-gray-700">test</span>
              <span class="font-mono text-gray-400">test@example.com / test123</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
