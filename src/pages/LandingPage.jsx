import { Link } from 'wouter/preact'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/ui/Button.jsx'
import {
  PaletteIcon, EyeIcon, ImageIcon, DownloadIcon, FileTextIcon, CheckIcon,
} from '../components/ui/icons.jsx'
import MarketingHeader from '../components/marketing/MarketingHeader.jsx'
import MarketingFooter from '../components/marketing/MarketingFooter.jsx'
import BrowserFrame from '../components/marketing/BrowserFrame.jsx'
import Section, { Eyebrow, SectionHeading, SectionSub } from '../components/marketing/Section.jsx'
import FAQ from '../components/marketing/FAQ.jsx'
import PortfolioContactBand from '../components/marketing/PortfolioContactBand.jsx'

/* ── small inline icons used only here ── */
const CalcIcon = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" {...p}>
    <rect x="4" y="2" width="16" height="20" rx="2" /><line x1="8" y1="6" x2="16" y2="6" />
    <line x1="8" y1="10" x2="8" y2="10" /><line x1="12" y1="10" x2="12" y2="10" /><line x1="16" y1="10" x2="16" y2="10" />
    <line x1="8" y1="14" x2="8" y2="14" /><line x1="12" y1="14" x2="12" y2="14" /><line x1="16" y1="14" x2="16" y2="18" />
    <line x1="8" y1="18" x2="12" y2="18" />
  </svg>
)
const LockIcon = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" {...p}>
    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)
const CurrencyIcon = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" {...p}>
    <circle cx="12" cy="12" r="9" /><path d="M15 9.5a3.5 2.5 0 0 0-3.5-2 2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 1 0 5 3.5 2.5 0 0 1-3.5-2" />
    <line x1="12" y1="6" x2="12" y2="8" /><line x1="12" y1="16" x2="12" y2="18" />
  </svg>
)

const FEATURES = [
  { icon: PaletteIcon, title: 'Four professional templates', body: 'Clean, Fresh, Dark, and Premium — each print-tuned and switchable in one click without losing any data.' },
  { icon: CalcIcon, title: 'Totals that add themselves', body: 'Line items multiply automatically; add percentage or fixed tax & charge rows and the subtotal, taxes, and grand total update live.' },
  { icon: EyeIcon, title: 'Show or hide any field', body: 'Don’t need a PO number, GST, or due date on this one? Toggle it off. Each invoice shows only what’s relevant.' },
  { icon: CurrencyIcon, title: 'Logo, GST & multi-currency', body: 'Upload your logo, add tax IDs, and bill in ₹, $, €, £, ¥, AED, or SGD — formatted correctly for the region.' },
  { icon: DownloadIcon, title: 'One-click PDF export', body: 'Export through your browser’s native print engine for a pixel-perfect A4 PDF with crisp, selectable text — no watermark.' },
  { icon: LockIcon, title: 'Your data, kept private', body: 'Sign in with email or Google; your invoices are saved to your own private space and never sold or shared.' },
]

const STEPS = [
  { n: '01', title: 'Pick a template', body: 'Choose from four designs built for different brand personalities — from minimalist to executive.' },
  { n: '02', title: 'Fill in your details', body: 'Add your business, client, line items, and taxes. Watch the invoice update live as you type.' },
  { n: '03', title: 'Download the PDF', body: 'Hit Download, choose “Save as PDF”, and send a clean, professional invoice in seconds.' },
]

const AUDIENCE = [
  { title: 'Freelancers', body: 'Bill clients in minutes with a document that looks as polished as your work — no spreadsheets, no Word templates.' },
  { title: 'Agencies & studios', body: 'Consistent, on-brand invoices for every client and project, saved in one place your whole team can reach.' },
  { title: 'Small businesses', body: 'GST-ready invoices with your logo, tax numbers, and bank details — professional billing without the software cost.' },
]

const TEMPLATE_SHOTS = [
  { key: 'minimal', name: 'Clean', desc: 'Pure white, text-first, zero decoration.' },
  { key: 'fresh', name: 'Fresh', desc: 'Light, modern, with a soft teal accent.' },
  { key: 'dark', name: 'Dark', desc: 'High-contrast, bold, designer-grade.' },
  { key: 'premium', name: 'Premium', desc: 'Navy & gold — editorial and executive.' },
]

export default function LandingPage() {
  const { isLoggedIn } = useAuth()
  const ctaHref = isLoggedIn ? '/dashboard' : '/login'

  return (
    <div class="bg-white">
      <MarketingHeader />

      {/* ── Hero ── */}
      <div
        class="relative overflow-hidden"
        style="background:
          radial-gradient(38rem 26rem at 12% -5%, rgba(129,140,248,0.28), transparent 60%),
          radial-gradient(42rem 30rem at 92% 0%, rgba(99,102,241,0.22), transparent 60%),
          linear-gradient(180deg, #f5f7ff 0%, #ffffff 70%);"
      >
        <div class="max-w-6xl mx-auto px-5 pt-16 pb-8 sm:pt-24 text-center">
          <span class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3.5 py-1 text-xs font-semibold text-brand-700">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
            Free for freelancers &amp; small businesses
          </span>
          <h1 class="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 leading-[1.08]">
            Professional invoices,<br class="hidden sm:block" /> ready in minutes.
          </h1>
          <p class="mt-5 text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A fast, free, browser-based invoice generator. Choose a designer-made template,
            fill in your details, and download a pixel-perfect PDF — no installs, no watermarks.
          </p>
          <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={ctaHref} size="lg" class="w-full sm:w-auto">Try the live demo →</Button>
            <Button href="/contact" variant="secondary" size="lg" class="w-full sm:w-auto">Book a demo</Button>
          </div>
          <a href="#features" class="mt-3 inline-block text-sm font-medium text-gray-500 hover:text-gray-700">
            Or explore the features ↓
          </a>
          <div class="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-400">
            <span class="inline-flex items-center gap-1.5"><CheckIcon size={15} /> Free to use</span>
            <span class="inline-flex items-center gap-1.5"><CheckIcon size={15} /> No watermark</span>
            <span class="inline-flex items-center gap-1.5"><CheckIcon size={15} /> Your data stays yours</span>
          </div>
        </div>

        {/* Hero product shot */}
        <div class="max-w-5xl mx-auto px-5 pb-16 sm:pb-24">
          <BrowserFrame url="invoice-generator-phi-liart.vercel.app/editor" src="/shots/editor.png" alt="The invoice editor with a live preview" />
        </div>
      </div>

      {/* ── Feature pills ── */}
      <div class="border-y border-gray-100 bg-gray-50/60">
        <div class="max-w-6xl mx-auto px-5 py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-gray-500">
          <span>100% in your browser</span><span class="text-gray-300">•</span>
          <span>4 designer templates</span><span class="text-gray-300">•</span>
          <span>Multi-currency</span><span class="text-gray-300">•</span>
          <span>Instant PDF</span><span class="text-gray-300">•</span>
          <span>Cloud-saved</span>
        </div>
      </div>

      {/* ── Features grid ── */}
      <Section id="features">
        <div class="text-center max-w-2xl mx-auto">
          <Eyebrow>Everything you need</Eyebrow>
          <SectionHeading class="mt-3">Built for invoices that get paid</SectionHeading>
          <SectionSub class="mt-4">Every detail — from tax math to template switching — is handled, so you can send a clean invoice and move on.</SectionSub>
        </div>
        <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} class="rounded-xl2 border border-gray-200 bg-white p-6 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200">
              <div class="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Icon />
              </div>
              <h3 class="mt-4 text-base font-semibold text-gray-900">{title}</h3>
              <p class="mt-1.5 text-sm text-gray-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Deep dive: live preview editor ── */}
      <Section class="!pt-0">
        <div class="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Live preview</Eyebrow>
            <SectionHeading class="mt-3">See the invoice as you build it</SectionHeading>
            <SectionSub class="mt-4">
              The editor is split in two: your form on the left, the finished invoice on the right.
              Every keystroke, currency change, and tax row appears instantly — what you see is exactly
              what your client gets.
            </SectionSub>
            <ul class="mt-6 space-y-3">
              {['Real-time, pixel-accurate preview', 'Add unlimited line items and notes', 'Percentage or fixed tax & discount rows'].map((t) => (
                <li key={t} class="flex items-start gap-2.5 text-sm text-gray-700">
                  <span class="mt-0.5 text-brand-600"><CheckIcon size={17} /></span>{t}
                </li>
              ))}
            </ul>
          </div>
          <BrowserFrame url="…/editor" src="/shots/editor.png" alt="Two-panel invoice editor" />
        </div>
      </Section>

      {/* ── Templates showcase ── */}
      <Section id="templates" class="bg-gray-50 border-y border-gray-100">
        <div class="text-center max-w-2xl mx-auto">
          <Eyebrow>Four templates</Eyebrow>
          <SectionHeading class="mt-3">A look for every brand</SectionHeading>
          <SectionSub class="mt-4">Switch designs anytime — your data carries over instantly. Each template is tuned to print perfectly on A4.</SectionSub>
        </div>
        <div class="mt-14 grid gap-6 sm:grid-cols-2">
          {TEMPLATE_SHOTS.map((t) => (
            <figure key={t.key} class="rounded-xl2 border border-gray-200 bg-white shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200 overflow-hidden">
              <div class="bg-gray-100 p-5 sm:p-7">
                <img src={`/shots/template-${t.key}.png`} alt={`${t.name} invoice template`} loading="lazy"
                  class="block w-full rounded-md shadow-card-hover ring-1 ring-black/5" />
              </div>
              <figcaption class="px-6 py-4 border-t border-gray-100">
                <h3 class="text-base font-semibold text-gray-900">{t.name}</h3>
                <p class="text-sm text-gray-500 mt-0.5">{t.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ── Deep dive: dashboard / cloud save ── */}
      <Section>
        <div class="grid items-center gap-10 lg:grid-cols-2">
          <div class="lg:order-2">
            <Eyebrow>Save & manage</Eyebrow>
            <SectionHeading class="mt-3">Every invoice, saved and searchable</SectionHeading>
            <SectionSub class="mt-4">
              Create a free account and your invoices are stored securely in the cloud. Come back any time,
              from any device, to reopen, duplicate, or download them again — laid out in a clean dashboard
              with paid / unpaid status at a glance.
            </SectionSub>
            <ul class="mt-6 space-y-3">
              {['Email or Google sign-in', 'Table and card views', 'Your business profile auto-fills new invoices'].map((t) => (
                <li key={t} class="flex items-start gap-2.5 text-sm text-gray-700">
                  <span class="mt-0.5 text-brand-600"><CheckIcon size={17} /></span>{t}
                </li>
              ))}
            </ul>
          </div>
          <div class="lg:order-1">
            <BrowserFrame url="…/dashboard" src="/shots/dashboard.png" alt="Invoice dashboard" />
          </div>
        </div>
      </Section>

      {/* ── How it works ── */}
      <Section id="how" class="bg-gray-50 border-y border-gray-100">
        <div class="text-center max-w-2xl mx-auto">
          <Eyebrow>How it works</Eyebrow>
          <SectionHeading class="mt-3">From blank to billed in three steps</SectionHeading>
        </div>
        <div class="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n}>
              <div class="text-sm font-bold text-brand-600">{s.n}</div>
              <h3 class="mt-2 text-lg font-semibold text-gray-900">{s.title}</h3>
              <p class="mt-2 text-sm text-gray-500 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Who it's for ── */}
      <Section>
        <div class="text-center max-w-2xl mx-auto">
          <Eyebrow>Who it’s for</Eyebrow>
          <SectionHeading class="mt-3">Made for anyone who sends invoices</SectionHeading>
        </div>
        <div class="mt-14 grid gap-5 md:grid-cols-3">
          {AUDIENCE.map((a) => (
            <div key={a.title} class="rounded-xl2 border border-gray-200 bg-white p-7 shadow-card">
              <FileTextIcon size={22} class="text-brand-600" />
              <h3 class="mt-4 text-lg font-semibold text-gray-900">{a.title}</h3>
              <p class="mt-2 text-sm text-gray-500 leading-relaxed">{a.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Mobile-ready ── */}
      <Section id="mobile" class="bg-gradient-to-b from-white to-brand-50/40 border-y border-gray-100">
        <div class="text-center max-w-2xl mx-auto">
          <Eyebrow>Works everywhere</Eyebrow>
          <SectionHeading class="mt-3">Bill on the go from your phone</SectionHeading>
          <SectionSub class="mt-4">
            The editor, dashboard, and PDF export are fully responsive — invoice a client from your phone the moment a job wraps up, no app install required.
          </SectionSub>
        </div>
        <div class="mt-14 flex flex-wrap items-end justify-center gap-8 sm:gap-12">
          {[
            { src: '/shots/mobile-editor.png', label: 'Editor on iPhone' },
            { src: '/shots/mobile-dashboard.png', label: 'Dashboard on iPhone' },
          ].map((m) => (
            <figure key={m.src} class="flex flex-col items-center">
              <div class="relative rounded-[2.5rem] bg-gray-900 p-2.5 shadow-card-hover ring-1 ring-black/10">
                <div class="absolute top-2.5 left-1/2 -translate-x-1/2 h-6 w-28 rounded-b-2xl bg-gray-900 z-10" />
                <img
                  src={m.src}
                  alt={m.label}
                  loading="lazy"
                  class="block w-[240px] sm:w-[260px] rounded-[2rem] bg-white"
                />
              </div>
              <figcaption class="mt-4 text-sm text-gray-500">{m.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section id="faq" class="bg-gray-50 border-y border-gray-100">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <Eyebrow>FAQ</Eyebrow>
          <SectionHeading class="mt-3">Questions, answered</SectionHeading>
        </div>
        <FAQ />
      </Section>

      {/* ── Portfolio + Contact (pre-footer) ── */}
      <PortfolioContactBand />

      <MarketingFooter />
    </div>
  )
}
