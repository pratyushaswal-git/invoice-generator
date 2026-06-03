import { useState } from 'preact/hooks'
import { Link } from 'wouter/preact'
import MarketingHeader from '../components/marketing/MarketingHeader.jsx'
import MarketingFooter from '../components/marketing/MarketingFooter.jsx'
import Button from '../components/ui/Button.jsx'
import { CheckIcon, LogoMark } from '../components/ui/icons.jsx'

const PROJECT_TYPES = [
  { value: '',                label: 'Choose one…' },
  { value: 'saas',            label: 'SaaS product' },
  { value: 'marketing-site',  label: 'Marketing site' },
  { value: 'internal-tool',   label: 'Internal tool / admin' },
  { value: 'mobile-app',      label: 'Mobile app' },
  { value: 'other',           label: 'Other' },
]

const BUDGETS = [
  { value: '',           label: 'Choose one…' },
  { value: 'under-5k',   label: 'Under $5k' },
  { value: '5k-15k',     label: '$5k – $15k' },
  { value: '15k-50k',    label: '$15k – $50k' },
  { value: '50k-plus',   label: '$50k+' },
  { value: 'unsure',     label: 'Not sure yet' },
]

const TIMELINES = [
  { value: '',             label: 'Choose one…' },
  { value: 'asap',         label: 'ASAP' },
  { value: '1-3-months',   label: '1 – 3 months' },
  { value: '3-6-months',   label: '3 – 6 months' },
  { value: 'exploring',    label: 'Just exploring' },
]

const inputBase =
  'block w-full rounded-lg border border-gray-300 bg-white px-3.5 py-3 text-sm ' +
  'text-gray-900 placeholder-gray-400 shadow-sm transition min-h-[44px] ' +
  'focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30'

function Label({ for: htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} class="block text-sm font-medium text-gray-700 mb-1.5">
      {children}{required && <span class="text-brand-600"> *</span>}
    </label>
  )
}

function FieldError({ msg }) {
  if (!msg) return null
  return <p class="mt-1 text-xs text-red-600">{msg}</p>
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', company: '',
    projectType: '', budget: '', timeline: '',
    message: '',
    website: '', // honeypot
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.currentTarget.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    setErrors({})

    // Light client-side checks
    const next = {}
    if (!form.name.trim())                          next.name = 'Please tell me your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (!form.message.trim())                       next.message = 'A few lines help me prep for the call.'
    if (Object.keys(next).length) { setErrors(next); return }

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors)
        setServerError(data.error || 'Something went wrong. Please try again.')
        setSubmitting(false)
        return
      }
      setSubmitted(true)
    } catch {
      setServerError('Network error — please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div class="bg-white min-h-screen flex flex-col">
      <MarketingHeader />
      <main class="flex-1">
        {/* Hero strip */}
        <div
          class="relative overflow-hidden border-b border-gray-100"
          style="background:
            radial-gradient(38rem 24rem at 12% -10%, rgba(129,140,248,0.28), transparent 60%),
            radial-gradient(42rem 28rem at 90% 0%, rgba(99,102,241,0.22), transparent 60%),
            linear-gradient(180deg, #f5f7ff 0%, #ffffff 80%);"
        >
          <div class="max-w-3xl mx-auto px-5 pt-14 pb-10 sm:pt-20 text-center">
            <Link href="/" class="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
              ← Back to home
            </Link>
            <h1 class="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-[1.08]">
              Book a demo.
            </h1>
            <p class="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Tell me what you're trying to build. I'll come back with a short plan,
              a timeline, and a quote — usually within a day.
            </p>
            <div class="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-gray-400">
              <span class="inline-flex items-center gap-1.5"><CheckIcon size={15} /> 30-minute call</span>
              <span class="inline-flex items-center gap-1.5"><CheckIcon size={15} /> Free, no commitment</span>
              <span class="inline-flex items-center gap-1.5"><CheckIcon size={15} /> Reply within 24h</span>
            </div>
          </div>
        </div>

        {/* Body: form (left, wider) + sidebar (right) on desktop */}
        <div class="max-w-5xl mx-auto px-5 py-12 sm:py-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Form card */}
          <div class="rounded-xl2 border border-gray-200 bg-white shadow-card p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div class="text-center py-10 animate-fade-in">
                <div class="mx-auto w-14 h-14 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mb-5">
                  <CheckIcon size={28} />
                </div>
                <h2 class="text-2xl font-bold tracking-tight text-gray-900">Message sent.</h2>
                <p class="mt-3 text-gray-500 max-w-md mx-auto leading-relaxed">
                  Thanks for reaching out — I'll review the details and get back to you at{' '}
                  <span class="text-gray-800 font-medium">{form.email}</span> within a day.
                </p>
                <div class="mt-7 flex flex-col sm:flex-row gap-2 items-center justify-center">
                  <Button href="/" variant="secondary">Back to home</Button>
                  <Button
                    onClick={() => {
                      setSubmitted(false)
                      setForm({
                        name: '', email: '', company: '',
                        projectType: '', budget: '', timeline: '',
                        message: '', website: '',
                      })
                    }}
                    variant="ghost"
                  >
                    Send another
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div class="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label for="name" required>Your name</Label>
                    <input
                      id="name" name="name" type="text" autocomplete="name"
                      class={inputBase}
                      value={form.name}
                      onInput={update('name')}
                      placeholder="Jane Doe"
                      required
                    />
                    <FieldError msg={errors.name} />
                  </div>
                  <div>
                    <Label for="email" required>Email</Label>
                    <input
                      id="email" name="email" type="email" autocomplete="email"
                      class={inputBase}
                      value={form.email}
                      onInput={update('email')}
                      placeholder="jane@company.com"
                      required
                    />
                    <FieldError msg={errors.email} />
                  </div>
                </div>

                <div class="mt-6">
                  <Label for="company">Company / role <span class="text-gray-400 font-normal">(optional)</span></Label>
                  <input
                    id="company" name="company" type="text" autocomplete="organization"
                    class={inputBase}
                    value={form.company}
                    onInput={update('company')}
                    placeholder="Acme Studio — founder"
                  />
                </div>

                <div class="grid gap-5 sm:grid-cols-3 mt-6">
                  <div>
                    <Label for="projectType">Project type</Label>
                    <select
                      id="projectType" name="projectType"
                      class={inputBase}
                      value={form.projectType}
                      onChange={update('projectType')}
                    >
                      {PROJECT_TYPES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    <FieldError msg={errors.projectType} />
                  </div>
                  <div>
                    <Label for="budget">Budget</Label>
                    <select
                      id="budget" name="budget"
                      class={inputBase}
                      value={form.budget}
                      onChange={update('budget')}
                    >
                      {BUDGETS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    <FieldError msg={errors.budget} />
                  </div>
                  <div>
                    <Label for="timeline">Timeline</Label>
                    <select
                      id="timeline" name="timeline"
                      class={inputBase}
                      value={form.timeline}
                      onChange={update('timeline')}
                    >
                      {TIMELINES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    <FieldError msg={errors.timeline} />
                  </div>
                </div>

                <div class="mt-6">
                  <Label for="message" required>Tell me about your project</Label>
                  <textarea
                    id="message" name="message" rows={6}
                    class={inputBase + ' resize-y min-h-[140px]'}
                    value={form.message}
                    onInput={update('message')}
                    placeholder="What are you trying to build, who is it for, and what's the goal? Anything specific I should know before the call?"
                    required
                  />
                  <FieldError msg={errors.message} />
                </div>

                {/* Honeypot — visually hidden, not visible to humans */}
                <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;">
                  <label>
                    Website
                    <input
                      tabindex="-1" autocomplete="off"
                      name="website" type="text"
                      value={form.website}
                      onInput={update('website')}
                    />
                  </label>
                </div>

                {serverError && (
                  <div class="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {serverError}
                  </div>
                )}

                <div class="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
                  <Button type="submit" size="lg" disabled={submitting} class="w-full sm:w-auto">
                    {submitting ? 'Sending…' : 'Send the request →'}
                  </Button>
                  <p class="text-xs text-gray-400 leading-relaxed">
                    By submitting, you agree your details will be used to respond to your request.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside class="space-y-6">
            <div class="rounded-xl2 border border-gray-200 bg-gray-50 p-6">
              <div class="flex items-center gap-2.5 mb-3">
                <LogoMark size={28} />
                <span class="font-semibold text-gray-900">Built by Pratyush</span>
              </div>
              <p class="text-sm text-gray-600 leading-relaxed">
                I design and build polished web apps end-to-end — front-end, back-end,
                deploy. The Invoice Generator you're looking at is one example, built solo.
              </p>
            </div>

            <div class="rounded-xl2 border border-gray-200 bg-white p-6">
              <h3 class="text-sm font-semibold text-gray-900 mb-3">What happens next</h3>
              <ol class="space-y-3 text-sm text-gray-600 leading-relaxed">
                <li class="flex gap-3">
                  <span class="flex-none w-6 h-6 rounded-full bg-brand-50 text-brand-700 text-xs font-bold flex items-center justify-center">1</span>
                  <span>I read your notes and reply within a day to set a time.</span>
                </li>
                <li class="flex gap-3">
                  <span class="flex-none w-6 h-6 rounded-full bg-brand-50 text-brand-700 text-xs font-bold flex items-center justify-center">2</span>
                  <span>30-minute call — I learn the goal, you ask whatever you want.</span>
                </li>
                <li class="flex gap-3">
                  <span class="flex-none w-6 h-6 rounded-full bg-brand-50 text-brand-700 text-xs font-bold flex items-center justify-center">3</span>
                  <span>You get a short written plan with scope, timeline, and price.</span>
                </li>
              </ol>
            </div>

            <div class="rounded-xl2 border border-gray-200 bg-white p-6">
              <h3 class="text-sm font-semibold text-gray-900 mb-3">Prefer email?</h3>
              <p class="text-sm text-gray-600 leading-relaxed">
                Drop a line at{' '}
                <a href="mailto:pratyush.aswal@gmail.com" class="text-brand-600 hover:text-brand-700 font-medium">
                  pratyush.aswal@gmail.com
                </a>{' '}
                — same inbox, same fast reply.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <MarketingFooter />
    </div>
  )
}
