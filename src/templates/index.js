import { lazy } from 'preact/compat'

export const templateComponents = {
  minimal: lazy(() => import('./minimal/Minimal.jsx')),
  premium: lazy(() => import('./premium/Premium.jsx')),
}
