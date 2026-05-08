import { lazy } from 'preact/compat'

export const templateComponents = {
  premium: lazy(() => import('./premium/Premium.jsx')),
}
