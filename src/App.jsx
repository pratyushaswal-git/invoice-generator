import { Suspense } from 'preact/compat'
import { lazy } from 'preact/compat'
import { Switch, Route, Redirect } from 'wouter/preact'
import { useAuth } from './context/AuthContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import EditorPage from './pages/EditorPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import Loader from './components/ui/Loader.jsx'

const TermsPage = lazy(() => import('./pages/legal/TermsPage.jsx'))
const PrivacyPage = lazy(() => import('./pages/legal/PrivacyPage.jsx'))
const CookiePage = lazy(() => import('./pages/legal/CookiePage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))

function ProtectedRoute({ component: Component }) {
  const { isLoggedIn, authLoading } = useAuth()
  if (authLoading) return <Loader fullscreen />
  if (!isLoggedIn) return <Redirect to="/login" />
  return <Component />
}

function LazyLegal({ component: Component }) {
  return (
    <Suspense fallback={<Loader fullscreen />}>
      <Component />
    </Suspense>
  )
}

export default function App() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/login" component={LoginPage} />
      <Route path="/terms">{() => <LazyLegal component={TermsPage} />}</Route>
      <Route path="/privacy">{() => <LazyLegal component={PrivacyPage} />}</Route>
      <Route path="/cookies">{() => <LazyLegal component={CookiePage} />}</Route>
      <Route path="/contact">{() => <LazyLegal component={ContactPage} />}</Route>
      <Route path="/dashboard">
        {() => <ProtectedRoute component={DashboardPage} />}
      </Route>
      <Route path="/profile">
        {() => <ProtectedRoute component={ProfilePage} />}
      </Route>
      <Route path="/editor">
        {() => <ProtectedRoute component={EditorPage} />}
      </Route>
      <Route>{() => <Redirect to="/" />}</Route>
    </Switch>
  )
}
