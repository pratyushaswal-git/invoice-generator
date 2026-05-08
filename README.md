# Invoice Generator

A fast, client-side invoice generator for freelancers and small businesses. Fill in your details, pick a template, and save as PDF directly from the browser.

**Live URL:** _(deploy to Hostinger — see below)_  
**Repository:** https://github.com/pratyushaswal-git/invoice-generator

---

## Features

### Editor (Phase 1)
- 4 invoice templates: Clean, Fresh, Dark, Premium
- Business + client details with per-field visibility toggles
- Line items with auto-calculated amounts
- Custom tax / charge rows (percentage or fixed)
- Logo upload (base64 — no server needed)
- PDF export via browser print dialog — zero dependencies
- Fully responsive — works on mobile

### Auth & Dashboard (Phase 2)
- Login / logout (demo credentials, `sessionStorage`)
- Business profile — save once, auto-fills every new invoice
- Dashboard — list, open, and delete saved invoices
- Save button — creates or updates invoices in `localStorage`
- Auto invoice numbering (INV-001, INV-002, …)
- Pre-seeded demo data visible immediately after first login

---

## Demo credentials

| Email | Password | Notes |
|---|---|---|
| demo@example.com | demo123 | Pre-seeded: 2 invoices + business profile |
| test@example.com | test123 | Empty — demonstrates the new-user experience |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Preact](https://preactjs.com/) 10 — 3KB, React-compatible API |
| Build tool | [Vite 5](https://vitejs.dev/) |
| Routing | [wouter](https://github.com/molefrog/wouter) 2 — 1.5KB |
| Styling | Tailwind CSS (app shell) + plain CSS (invoice templates) |
| PDF export | `window.print()` — browser native |
| Storage | `localStorage` (invoices, profile) · `sessionStorage` (session) |
| Runtime deps | `preact` + `wouter` only |

---

## Getting Started

```bash
npm install
npm run dev
```

Open **http://localhost:5173**. Log in with `demo@example.com` / `demo123`.

---

## Building for Production

```bash
npm run build
```

Output goes to `/dist`. Preview locally before deploying:

```bash
npm run preview
```

---

## Deploying to Hostinger

1. Run `npm run build`
2. Open **Hostinger hPanel → File Manager → `public_html/`**
3. Upload the entire contents of `/dist` (`index.html` + `assets/`)

Alternatively, use FTP (FileZilla, Cyberduck).

> No `.htaccess` or server config needed — pure static app.

If hosting at a subdirectory (e.g. `yourdomain.com/invoices/`), set `base` in `vite.config.js`:
```js
base: '/invoices/'
```

---

## Project Structure

```
src/
├── services/               Auth, profile, invoices CRUD, seed data
├── context/                InvoiceContext, AuthContext
├── pages/                  LoginPage, DashboardPage, ProfilePage, EditorPage
├── components/             NavHeader, ActionBar, AppShell, form fields
│   └── form/               FieldRow, LogoUpload, section components
├── templates/              minimal · fresh · dark · premium (lazy chunks)
├── state/                  initialState.js — invoice data shape
└── utils/                  calc.js, formatCurrency.js, shouldShow.js
```

---

## How PDF Export Works

Click **Download PDF**. The browser print dialog opens — select **"Save as PDF"** as the destination.

Each template has a `@media print` stylesheet that hides everything except the invoice, sets A4 page size and margins, and preserves colors. Output is pixel-perfect and text-selectable with zero JS overhead.

---

## Development Notes

- Import hooks from `preact/hooks`, not `react`
- Tailwind is for the app shell only — do not use Tailwind inside template JSX
- All invoice state lives in `InvoiceContext` — read/write via `useInvoice()`
- `shouldShow(field)` must be called before rendering any optional field in a template
- Auth is demo-only: hardcoded credentials, no hashing, `sessionStorage` only
