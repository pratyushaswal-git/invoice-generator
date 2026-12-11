# Invoice Generator

A free invoice maker for freelancers and small businesses in India. Fill in the form, watch the invoice
update beside it, pick one of four designs and save it as a PDF. Sign in (email or Google) and it
remembers your business details and keeps every invoice you've made.

**Live:** https://invoice-generator-phi-liart.vercel.app (on the login page, the **demo** account opens a
dashboard with sample invoices)

![Invoice editor with live preview](public/shots/editor.png)

---

## Features

- **Live editor:** business and client details, line items with automatic amounts, and any number of tax
  or charge rows, each a percentage or a fixed amount (CGST and SGST at 9% are filled in to start).
- **Show or hide any field:** every optional field has its own visibility toggle, so the same form works for
  a GST-registered business and a freelancer without a GSTIN.
- **Four templates:** Minimal, Fresh, Dark and Premium. Switch at any time without losing what you typed.
- **PDF export with no PDF library:** each template has its own print stylesheet (A4 page, margins, colours
  kept), and the browser's "Save as PDF" does the rest. The text in the PDF stays selectable.
- **Logo upload**, stored with the invoice.
- **Accounts:** email and password or Google sign-in (Firebase Auth). Save your business profile once and
  it fills in every new invoice. Invoices are numbered automatically (INV-001, INV-002, ...).
- **Dashboard:** every saved invoice in a table, to open, edit or delete.
- **Marketing site:** landing page, privacy, terms and cookie pages, a contact form, and a downloadable
  pitch deck.

## How it's built

| | |
|---|---|
| UI | Preact 10 (React-compatible, 3 KB), wouter for routing |
| Build | Vite 5 |
| Styling | Tailwind CSS for the app shell, plain CSS for the invoice templates |
| Accounts and data | Firebase Auth and Cloud Firestore |
| Contact form | A Vercel serverless function that sends email through Resend |
| Hosting | Vercel |

Some decisions worth pointing out:

- **Small on purpose.** The only runtime dependencies are Preact, wouter and Firebase. The four templates are
  lazy-loaded, so you download only the one you're looking at.
- **Templates are isolated from the app's CSS.** Tailwind styles the editor and dashboard; templates use
  their own plain CSS, so a utility class can never leak into a printed invoice.
- **Data is per user.** Invoices live under `users/{uid}/invoices` and the profile on `users/{uid}`.
  The Firebase web keys are public by design: access control belongs to Firestore security rules, which
  are set in the Firebase console rather than kept in this repo.
- **One source of truth for an invoice.** The whole invoice is one state object in `InvoiceContext`
  (`src/state/initialState.js` describes its shape), and every optional field carries a `visible` flag
  that the templates check before rendering it.
- **Assets are generated, not drawn by hand.** `npm run shots` captures the screenshots with Puppeteer, and
  Python scripts build the pitch-deck PDF and the Open Graph image from them.

## Run it locally

You need Node 18+ and a Firebase project with Authentication (email and Google) and Firestore turned on.

```bash
npm install
cp .env.example .env.local   # paste your Firebase web-app config
npm run dev                  # http://localhost:5173
```

`RESEND_API_KEY` is only needed for the contact form, which runs as a Vercel function.

## Commands

```bash
npm run dev       # dev server
npm run build     # production build into dist/
npm run preview   # serve the build locally
npm run shots     # capture app screenshots (Puppeteer)
npm run pitch     # build the pitch-deck PDF (Python)
npm run og        # build the Open Graph image (Python)
```

## Project layout

```
api/contact.js          # contact form → Resend
src/
├── pages/              # Landing, Login, Dashboard, Editor, Profile, Contact, legal/
├── context/            # InvoiceContext, AuthContext
├── services/           # Firebase setup, auth, invoices, profile, demo seed data
├── components/
│   ├── form/           # FieldRow (value + visibility toggle), logo upload, sections
│   └── marketing/      # header, footer, FAQ, browser frame
├── templates/          # minimal, fresh, dark, premium (each with its own CSS)
├── state/              # the invoice's data shape
└── utils/              # totals, currency formatting, shouldShow()
scripts/                # screenshots, pitch deck, OG image
```

## Author

Built by [Pratyush](https://pratyushbuilds.com/engineering), a software engineer in Hyderabad, India.

## License

© Pratyush. The source is public to read and learn from. It is not licensed for reuse or
redistribution.
