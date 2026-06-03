import LegalLayout, { H2, P, UL } from './LegalLayout.jsx'

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="June 3, 2026">
      <P>
        This Privacy Policy explains what information Invoice Generator (“the Service”,
        provided by Pratyush) collects, how it is used, and the choices you have. We
        believe in collecting the minimum data needed to run the Service well.
      </P>

      <H2>1. Information we collect</H2>
      <P>We only store information you give us directly while using the Service:</P>
      <UL>
        <li>
          <strong>Account information.</strong> When you sign up, we store your email
          address and an authentication record through Firebase Authentication. If you
          sign in with Google, we receive your basic profile information (email, name,
          and profile photo) from Google.
        </li>
        <li>
          <strong>Invoice and profile data.</strong> The business details, client
          details, line items, tax rows, notes, and logos you enter — together with the
          invoices you save — are stored in Cloud Firestore under your account. Logos
          are stored inline (as part of the invoice document), not as separate uploads.
        </li>
        <li>
          <strong>Usage preferences.</strong> A small local-storage value on your
          device remembers your dashboard view preference (table or card layout).
        </li>
      </UL>
      <P>
        We do <strong>not</strong> collect IP-address-based location, browser
        fingerprints, or behavioural analytics. We do not run advertising or
        cross-site tracking scripts.
      </P>

      <H2>2. How we use your information</H2>
      <P>We use your information only to:</P>
      <UL>
        <li>Authenticate you and keep your session signed in.</li>
        <li>Store, display, and let you edit and export your invoices.</li>
        <li>Respond to support emails you send us.</li>
        <li>Protect the Service from abuse.</li>
      </UL>

      <H2>3. Service providers</H2>
      <P>
        The Service uses Google’s Firebase platform — specifically Firebase
        Authentication and Cloud Firestore — to handle sign-in and to store your
        invoice data. Your data is held on Google Cloud infrastructure subject to
        Google’s security and data-processing terms. We do not share your data with
        any other third parties, and we do not sell it to anyone.
      </P>

      <H2>4. Cookies and local storage</H2>
      <P>
        We only use storage that is strictly necessary to run the Service. See our
        <a class="text-brand-600 hover:text-brand-700" href="/cookies"> Cookie Policy</a> for
        details. We do not set advertising or analytics cookies.
      </P>

      <H2>5. Data retention and deletion</H2>
      <P>
        We keep your account and invoice data for as long as your account is active. You
        can request deletion of your account and associated data at any time by emailing
        <a class="text-brand-600 hover:text-brand-700" href="mailto:pratyush.aswal@gmail.com"> pratyush.aswal@gmail.com</a>.
        We will delete the data from our systems within a reasonable period after the
        request, except where retention is required by law.
      </P>

      <H2>6. Security</H2>
      <P>
        Data in transit is encrypted using HTTPS, and data at rest is protected by
        Google Cloud’s standard infrastructure controls. No service is perfectly
        secure, however, so please use a strong, unique password and keep your sign-in
        credentials safe.
      </P>

      <H2>7. Children</H2>
      <P>
        The Service is not directed at children under 13, and we do not knowingly
        collect personal information from them. If you believe a child has signed up,
        please contact us and we will delete the account.
      </P>

      <H2>8. International users</H2>
      <P>
        By using the Service, you understand that your data may be processed in
        countries other than the one you live in, including countries where Google
        Cloud operates data centres.
      </P>

      <H2>9. Changes to this policy</H2>
      <P>
        We may update this Privacy Policy from time to time. The “Last updated” date at
        the top of this page reflects the latest revision.
      </P>

      <H2>10. Contact</H2>
      <P>
        For privacy questions or data requests, email
        <a class="text-brand-600 hover:text-brand-700" href="mailto:pratyush.aswal@gmail.com"> pratyush.aswal@gmail.com</a>.
      </P>
    </LegalLayout>
  )
}
