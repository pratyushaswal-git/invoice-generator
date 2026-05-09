import { useState } from 'preact/hooks'
import { useLocation } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'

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

  return (
    <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div class="w-full max-w-sm">
        {/* Card */}
        <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {/* Header */}
          <div class="text-center mb-8">
            <div class="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center text-white text-sm font-bold mx-auto mb-4">
              IV
            </div>
            <h1 class="text-xl font-semibold text-gray-900">Invoice Generator</h1>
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
                class="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow"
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
                class="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow"
              />
            </div>

            {error && (
              <p class="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              class="w-full py-2.5 px-4 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-black transition-colors mt-2"
            >
              Login
            </button>
          </form>
        </div>

        {/* Demo hint */}
        <div class="mt-5 bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs text-gray-600">
          <p class="font-semibold text-gray-700 mb-1.5">Demo credentials</p>
          <div class="space-y-1 font-mono">
            <p><span class="text-gray-400">demo:</span> demo@example.com / demo123</p>
            <p><span class="text-gray-400">test:</span> test@example.com / test123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
