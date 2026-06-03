import LegalLayout, { H2, P, UL } from './LegalLayout.jsx'

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="June 3, 2026">
      <P>
        Welcome to Invoice Generator (the “Service”), a free web application provided by
        Pratyush (“we”, “us”). By creating an account or using the Service, you agree to
        these Terms of Service. If you do not agree, please do not use the Service.
      </P>

      <H2>1. The Service</H2>
      <P>
        Invoice Generator lets you create, save, and export invoices entirely from your
        web browser. The Service is provided free of charge as a live demo and a working
        product, with no guarantee of uptime, availability, or future feature set.
      </P>

      <H2>2. Your account</H2>
      <P>
        You may use the Service as a guest where supported, or by creating an account
        using email and password or Google sign-in. You are responsible for keeping your
        login credentials safe and for activity that occurs under your account. You must
        provide an email address you actually control.
      </P>

      <H2>3. Your content</H2>
      <P>
        You retain ownership of all the data you enter — business details, client
        details, line items, logos, notes, and the invoices you generate. We do not
        claim any rights over your invoice content. By using the Service you grant us
        the limited technical permission required to store, transmit, and display that
        content back to you so the Service can function.
      </P>

      <H2>4. Acceptable use</H2>
      <P>You agree not to:</P>
      <UL>
        <li>Use the Service to send fraudulent, deceptive, or illegal invoices.</li>
        <li>Upload content that infringes someone else’s rights or violates the law.</li>
        <li>Attempt to break, overload, reverse-engineer, or gain unauthorised access to the Service.</li>
        <li>Use automated scripts to abuse the Service or extract data at scale.</li>
      </UL>
      <P>
        We may suspend or remove accounts that violate these rules, with or without
        notice, to protect the Service and other users.
      </P>

      <H2>5. Intellectual property</H2>
      <P>
        The application’s code, design, templates, brand, and copy are the intellectual
        property of Pratyush. You may use the Service to create invoices for yourself
        or your business, but you may not copy, resell, or redistribute the
        application itself without written permission.
      </P>

      <H2>6. Service availability and changes</H2>
      <P>
        The Service is provided on an “as is” and “as available” basis. We may add,
        change, or remove features at any time, and we may take the Service offline for
        maintenance or any other reason without prior notice.
      </P>

      <H2>7. Disclaimer and limitation of liability</H2>
      <P>
        To the maximum extent permitted by law, the Service is provided without
        warranties of any kind, express or implied. We are not liable for any indirect,
        incidental, or consequential damages, including lost profits, lost data, or
        business interruption arising from your use of (or inability to use) the
        Service. The invoices you generate are your responsibility — please review them
        for accuracy before sending them to clients.
      </P>

      <H2>8. Termination</H2>
      <P>
        You can stop using the Service at any time and request deletion of your account
        and data by emailing us. We may also discontinue your access if you breach these
        Terms or if we discontinue the Service.
      </P>

      <H2>9. Changes to these Terms</H2>
      <P>
        We may update these Terms from time to time. The “Last updated” date at the top
        of this page reflects the latest revision. Continued use of the Service after a
        change means you accept the updated Terms.
      </P>

      <H2>10. Contact</H2>
      <P>
        Questions about these Terms? Email <a class="text-brand-600 hover:text-brand-700" href="mailto:pratyush.aswal@gmail.com">pratyush.aswal@gmail.com</a>.
      </P>
    </LegalLayout>
  )
}
