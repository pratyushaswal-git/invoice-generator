import { Link } from 'wouter/preact'
import { LogoMark } from '../ui/icons.jsx'
import PitchDownloadLink from './PitchDownloadLink.jsx'

const PORTFOLIO = 'https://pratyush-software-portfolio.vercel.app/'
const EMAIL = 'pratyush.aswal@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/pratyush-aswal/'
const TWITTER = 'https://x.com/PratyTech'

export default function MarketingFooter() {
  const year = new Date().getFullYear()
  return (
    <footer class="border-t border-gray-200 bg-gray-50">
      <div class="max-w-6xl mx-auto px-5 py-12">
        <div class="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" class="flex items-center gap-2.5">
              <LogoMark size={30} />
              <span class="font-bold text-gray-900 tracking-tight">Invoice Generator</span>
            </Link>
            <p class="text-sm text-gray-500 mt-3 max-w-xs leading-relaxed">
              A free, browser-based invoice generator. Pick a template, fill in your
              details, and download a pixel-perfect PDF in minutes.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Product</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="/#features" class="text-gray-600 hover:text-gray-900">Features</a></li>
              <li><a href="/#templates" class="text-gray-600 hover:text-gray-900">Templates</a></li>
              <li><a href="/#how" class="text-gray-600 hover:text-gray-900">How it works</a></li>
              <li><Link href="/login" class="text-gray-600 hover:text-gray-900">Open the app</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Legal</h4>
            <ul class="space-y-2 text-sm">
              <li><Link href="/terms" class="text-gray-600 hover:text-gray-900">Terms of Service</Link></li>
              <li><Link href="/privacy" class="text-gray-600 hover:text-gray-900">Privacy Policy</Link></li>
              <li><Link href="/cookies" class="text-gray-600 hover:text-gray-900">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Get in touch</h4>
            <ul class="space-y-2 text-sm">
              <li><Link href="/contact" class="text-gray-600 hover:text-gray-900">Book a demo</Link></li>
              <li><a href={`mailto:${EMAIL}`} class="text-gray-600 hover:text-gray-900">{EMAIL}</a></li>
              <li><a href={PORTFOLIO} target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-gray-900">Portfolio ↗</a></li>
              <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-gray-900">LinkedIn ↗</a></li>
              <li><a href={TWITTER} target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-gray-900">X (Twitter) ↗</a></li>
              <li><PitchDownloadLink variant="footer" /></li>
            </ul>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p class="text-xs text-gray-400">© {year} Invoice Generator · Built by Pratyush</p>
          <p class="text-xs text-gray-400">Made with Preact · Free to use</p>
        </div>
      </div>
    </footer>
  )
}
