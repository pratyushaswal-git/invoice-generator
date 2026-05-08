import { createContext } from 'preact'
import { useContext, useState, useCallback } from 'preact/hooks'
import { login as authLogin, logout as authLogout, getSession } from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getSession())

  const login = useCallback((email, password) => {
    const result = authLogin(email, password)
    if (result.success) setSession({ userId: result.userId })
    return result
  }, [])

  const logout = useCallback(() => {
    authLogout()
    setSession(null)
  }, [])

  return (
    <AuthContext.Provider value={{ session, login, logout, isLoggedIn: !!session }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
