import LegalLayout, { H2, P, UL } from './LegalLayout.jsx'

export default function CookiePage() {
  return (
    <LegalLayout title="Cookie Policy" updated="June 3, 2026">
      <P>
        This Cookie Policy explains the small amount of browser storage Invoice
        Generator (“the Service”) uses, and why. We only use storage that is strictly
        necessary to make the Service work — no advertising, no cross-site tracking.
      </P>

      <H2>1. What we use</H2>
      <UL>
        <li>
          <strong>Authentication storage (essential).</strong> Firebase Authentication
          keeps you signed in between visits by storing a session token in your
          browser’s local storage and IndexedDB, alongside a small number of related
          cookies set by Google’s sign-in flow. Without this, you would have to log in
          on every page load.
        </li>
        <li>
          <strong>View preference (essential).</strong> A single key in your browser’s
          local storage remembers whether you last viewed your dashboard as a table or
          a grid of cards, so the Service opens the way you left it.
        </li>
      </UL>

      <H2>2. What we don’t use</H2>
      <UL>
        <li>No advertising cookies.</li>
        <li>No cross-site tracking pixels.</li>
        <li>No third-party analytics cookies. Although a Firebase Analytics measurement ID exists in the project configuration, Analytics is <strong>not</strong> initialised in the running application, so no analytics cookies are set.</li>
      </UL>

      <H2>3. Managing storage</H2>
      <P>
        You can clear the Service’s storage at any time from your browser settings.
        Doing so will sign you out and reset your dashboard view preference; it will not
        delete the invoices saved to your account, which live in our database, not in
        your browser. To remove your account data as well, see the deletion section of
        our <a class="text-brand-600 hover:text-brand-700" href="/privacy">Privacy Policy</a>.
      </P>

      <H2>4. Changes to this policy</H2>
      <P>
        If we ever add new cookies or storage — for example, optional analytics — we
        will update this page and the “Last updated” date below the title before doing so.
      </P>

      <H2>5. Contact</H2>
      <P>
        Questions? Email
        <a class="text-brand-600 hover:text-brand-700" href="mailto:pratyush.aswal@gmail.com"> pratyush.aswal@gmail.com</a>.
      </P>
    </LegalLayout>
  )
}
