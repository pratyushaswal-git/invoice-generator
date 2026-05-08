# Invoice Generator

A fast, client-side invoice generator for business owners and solopreneurs. Fill in your details, pick a template, and save as PDF directly from the browser — no login, no backend, no data stored anywhere.

**Live URL:** _(deploy to Hostinger — see below)_  
**Repository:** https://github.com/pratyushaswal-git/invoice-generator

---

## Features

- 4 invoice templates: Clean, Fresh, Dark, Premium
- Business + client details with per-field visibility toggles
- Line items with auto-calculated amounts
- Custom tax / charge rows (percentage or fixed)
- Logo upload
- PDF export via browser print dialog (zero dependencies)
- Fully responsive — works on mobile

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Preact](https://preactjs.com/) (3KB, React-compatible) |
| Build tool | [Vite 5](https://vitejs.dev/) |
| Styling | Tailwind CSS (app shell) + plain CSS (templates) |
| PDF export | `window.print()` — browser native |
| Runtime deps | `preact` only |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node)

### Install dependencies

```bash
npm install
```

### Start the dev server

```bash
npm run dev
```

Open **http://localhost:5173** in your browser. The page hot-reloads on every file save.

### Stop the dev server

Press **Ctrl + C** in the terminal where `npm run dev` is running.

---

## Building for Production

```bash
npm run build
```

Output goes to the `/dist` folder. To preview the production build locally before deploying:

```bash
npm run preview
```

This serves `/dist` at **http://localhost:4173**. Stop it with **Ctrl + C**.

---

## Deploying to Hostinger

1. Run `npm run build`
2. Open **Hostinger hPanel → File Manager**
3. Navigate to `public_html/`
4. Upload the entire contents of the `/dist` folder (not the folder itself — the files inside it)
   - `index.html`
   - `assets/` folder

Alternatively, use FTP (FileZilla, Cyberduck) with your Hostinger FTP credentials.

> No `.htaccess` or server config needed — this is a pure static app.

If you want to host at a subdirectory (e.g. `yourdomain.com/invoices/`), update `vite.config.js`:
```js
export default defineConfig({
  base: '/invoices/',
  // ...
})
```

---

## Project Structure

```
src/
├── main.jsx                    # App entry point
├── App.jsx                     # Step routing (0 = template selector, 1 = editor)
├── app.css                     # Tailwind base + global print rules
│
├── state/
│   └── initialState.js         # Single source of truth for invoice data shape
│
├── context/
│   └── InvoiceContext.jsx      # Global state + useInvoice() hook
│
├── utils/
│   ├── calc.js                 # Subtotal / tax / total calculations
│   ├── shouldShow.js           # Field visibility logic for templates
│   └── formatCurrency.js       # Indian-locale number formatting
│
├── components/
│   ├── TemplateSelector.jsx    # Full-screen template picker (step 0)
│   ├── AppShell.jsx            # Two-panel editor layout (step 1)
│   │
│   └── form/
│       ├── FormPanel.jsx       # Compositor — renders all form sections
│       ├── FieldRow.jsx        # Reusable label + input + eye-toggle
│       ├── LogoUpload.jsx      # File → base64 logo input
│       ├── BusinessSection.jsx
│       ├── ClientSection.jsx
│       ├── MetaSection.jsx     # Invoice number, dates, currency
│       ├── LineItemsSection.jsx
│       ├── TaxRowsSection.jsx
│       └── FooterSection.jsx
│
└── templates/
    ├── index.js                # Lazy imports for all 4 templates
    ├── TemplateWrapper.jsx     # Suspense boundary
    ├── minimal/
    ├── fresh/
    ├── dark/
    └── premium/
```

---

## How PDF Export Works

Click **Download PDF** or **Print**. The browser print dialog opens. Select **"Save as PDF"** as the destination.

Each invoice template has a `@media print` stylesheet that:
- Hides everything except the invoice
- Sets A4 page size and margins
- Preserves colors (navy header, gold accents, etc.)

No PDF library is used — the output is pixel-perfect, text-selectable, and zero-overhead.

---

## Development Notes

- Import hooks from `preact/hooks`, not `react`
- Tailwind is for the app shell only — do not use Tailwind classes inside template JSX files
- All invoice state lives in `InvoiceContext` — components read/write via `useInvoice()`
- `shouldShow(field)` must be called before rendering any optional field in a template
