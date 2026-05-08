import { lazy } from 'preact/compat'

export const templateComponents = {
  minimal: lazy(() => import('./minimal/Minimal.jsx')),
  fresh:   lazy(() => import('./fresh/Fresh.jsx')),
  premium: lazy(() => import('./premium/Premium.jsx')),
}
