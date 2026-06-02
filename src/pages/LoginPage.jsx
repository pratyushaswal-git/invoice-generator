import { useState } from 'preact/hooks'
import { useLocation, Redirect } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import { ensureDemoAccount } from '../services/auth.js'
import Button from '../components/ui/Button.jsx'
import { Spinner } from '../components/ui/Loader.jsx'
import { LogoMark } from '../components/ui/icons.jsx'
import { inputClass } from '../components/ui/ui.js'

export default function LoginPage() {
  const { login, signup, isLoggedIn, authLoading } = useAuth()
  const [, navigate] = useLocation()
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [email, setEmail] = useState('demo@example.com')
  const [password, setPassword] = useState('demo123')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  // Already authenticated → skip the login screen.
  if (!authLoading && isLoggedIn) return <Redirect to="/dashboard" />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setPending(true)
    const fn = mode === 'signup' ? signup : login
    const result = await fn(email, password)
    setPending(false)
    if (result.success) navigate('/dashboard')
    else setError(result.error)
  }

  const handleDemo = async (em, pw) => {
    setEmail(em); setPassword(pw); setError(''); setPending(true)
    const result = await ensureDemoAccount(em, pw)
    setPending(false)
    if (result.success) navigate('/dashboard')
    else setError(result.error)
  }

  const switchMode = () => {
    setMode((m) => (m === 'signin' ? 'signup' : 'signin'))
    setError('')
  }

  const isSignup = mode === 'signup'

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
            <h1 class="text-xl font-bold text-gray-900 tracking-tight">
              {isSignup ? 'Create your account' : 'Invoice Generator'}
            </h1>
            <p class="text-sm text-gray-500 mt-1">
              {isSignup ? 'Start creating invoices in seconds' : 'Sign in to manage your invoices'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onInput={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                class={inputClass + ' py-2.5'}
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onInput={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                class={inputClass + ' py-2.5'}
              />
              {isSignup && (
                <p class="text-xs text-gray-400 mt-1">At least 6 characters.</p>
              )}
            </div>

            {error && (
              <p class="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" class="w-full mt-2" disabled={pending}>
              {pending
                ? <Spinner size={18} class="text-white" />
                : isSignup ? 'Create account' : 'Sign in'}
            </Button>
          </form>

          {/* Mode toggle */}
          <p class="text-center text-sm text-gray-500 mt-5">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={switchMode}
              class="font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              {isSignup ? 'Sign in' : 'Create one'}
            </button>
          </p>
        </div>

        {/* Demo hint */}
        <div class="mt-5 bg-white/70 backdrop-blur-sm border border-gray-200/80 rounded-xl p-3.5 text-xs">
          <p class="font-semibold text-gray-600 mb-2">Demo accounts — click to sign in</p>
          <div class="space-y-1.5">
            <button
              type="button"
              disabled={pending}
              onClick={() => handleDemo('demo@example.com', 'demo123')}
              class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-brand-50 border border-gray-200 hover:border-brand-200 transition-colors text-left disabled:opacity-50"
            >
              <span class="font-medium text-gray-700">demo</span>
              <span class="font-mono text-gray-400">demo@example.com / demo123</span>
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => handleDemo('test@example.com', 'test123')}
              class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-brand-50 border border-gray-200 hover:border-brand-200 transition-colors text-left disabled:opacity-50"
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
