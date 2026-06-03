const PORTFOLIO = 'https://pratyush-software-portfolio.vercel.app/'
const EMAIL = 'pratyush.aswal@gmail.com'

// Pre-footer CTA: built by Pratyush → portfolio + contact.
export default function PortfolioContactBand() {
  return (
    <section class="py-16 sm:py-20 px-5">
      <div
        class="max-w-5xl mx-auto rounded-xl2 px-8 sm:px-12 py-12 sm:py-14 text-center relative overflow-hidden"
        style="background:
          radial-gradient(40rem 24rem at 15% 0%, rgba(129,140,248,0.5), transparent 60%),
          radial-gradient(36rem 24rem at 90% 100%, rgba(167,139,250,0.45), transparent 60%),
          linear-gradient(135deg, #312e81 0%, #4338ca 55%, #4f46e5 100%);"
      >
        <p class="text-xs font-semibold uppercase tracking-widest text-brand-200">
          Like what you see?
        </p>
        <h2 class="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          This whole app was designed &amp; built by Pratyush.
        </h2>
        <p class="mt-4 text-base sm:text-lg text-brand-100 max-w-2xl mx-auto leading-relaxed">
          Want a polished web app like this one — for invoicing, or anything else your
          business needs? Explore the portfolio, or get in touch and let’s build it.
        </p>

        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={PORTFOLIO}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-brand-700 text-sm font-semibold shadow-sm hover:bg-gray-50 transition active:scale-[.98]"
          >
            Visit our portfolio
            <span aria-hidden>↗</span>
          </a>
          <a
            href={`mailto:${EMAIL}?subject=Project%20enquiry%20from%20Invoice%20Generator`}
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 text-white text-sm font-semibold border border-white/25 hover:bg-white/20 transition active:scale-[.98]"
          >
            Email us
          </a>
        </div>

        <p class="mt-6 text-sm text-brand-200">
          <a href={`mailto:${EMAIL}`} class="hover:text-white underline underline-offset-4 decoration-brand-300/50">
            {EMAIL}
          </a>
        </p>
      </div>
    </section>
  )
}
