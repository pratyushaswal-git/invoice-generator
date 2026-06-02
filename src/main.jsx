import { render } from 'preact'
import { Router } from 'wouter/preact'
import { AuthProvider } from './context/AuthContext.jsx'
import { seedIfNeeded } from './services/seed.js'
import App from './App.jsx'
import './app.css'

seedIfNeeded()

render(
  <AuthProvider>
    <Router>
      <App />
    </Router>
  </AuthProvider>,
  document.getElementById('app')
)

// Dismiss the inline splash once the app has painted.
const splash = document.getElementById('splash')
if (splash) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      splash.classList.add('splash-hide')
      setTimeout(() => splash.remove(), 450)
    })
  )
}
