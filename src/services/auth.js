const DEMO_USERS = [
  { id: '1', email: 'demo@example.com', password: 'demo123', name: 'Demo User' },
  { id: '2', email: 'test@example.com', password: 'test123', name: 'Test User' },
]

export function login(email, password) {
  const user = DEMO_USERS.find(
    u => u.email === email.trim().toLowerCase() && u.password === password
  )
  if (!user) return { success: false, error: 'Invalid email or password.' }
  sessionStorage.setItem('session_user_id', user.id)
  return { success: true, userId: user.id }
}

export function logout() {
  sessionStorage.removeItem('session_user_id')
}

export function getSession() {
  const userId = sessionStorage.getItem('session_user_id')
  if (!userId) return null
  return { userId }
}
