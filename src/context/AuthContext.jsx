import { createContext } from 'preact'
import { useContext, useState, useEffect, useCallback } from 'preact/hooks'
import {
  login as authLogin,
  signup as authSignup,
  loginWithGoogle as authLoginWithGoogle,
  logout as authLogout,
  onAuthChange,
} from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  // Subscribe to Firebase auth state. Fires once on load (resolving authLoading)
  // and again on every login/logout.
  useEffect(() => {
    const unsub = onAuthChange((s) => {
      setSession(s)
      setAuthLoading(false)
    })
    return unsub
  }, [])

  // login/signup return { success, userId, error }. The onAuthChange listener
  // updates `session`, so we don't set it here.
  const login = useCallback((email, password) => authLogin(email, password), [])
  const signup = useCallback((email, password) => authSignup(email, password), [])
  const loginWithGoogle = useCallback(() => authLoginWithGoogle(), [])
  const logout = useCallback(() => authLogout(), [])

  return (
    <AuthContext.Provider
      value={{ session, login, signup, loginWithGoogle, logout, isLoggedIn: !!session, authLoading }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
