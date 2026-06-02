import { Switch, Route, Redirect } from 'wouter/preact'
import { useAuth } from './context/AuthContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import EditorPage from './pages/EditorPage.jsx'
import Loader from './components/ui/Loader.jsx'

function ProtectedRoute({ component: Component }) {
  const { isLoggedIn, authLoading } = useAuth()
  if (authLoading) return <Loader fullscreen />
  if (!isLoggedIn) return <Redirect to="/login" />
  return <Component />
}

export default function App() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      <Route path="/dashboard">
        {() => <ProtectedRoute component={DashboardPage} />}
      </Route>
      <Route path="/profile">
        {() => <ProtectedRoute component={ProfilePage} />}
      </Route>
      <Route path="/editor">
        {() => <ProtectedRoute component={EditorPage} />}
      </Route>
      <Route path="/">
        {() => <Redirect to="/dashboard" />}
      </Route>
    </Switch>
  )
}
