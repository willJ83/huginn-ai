export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm md:p-12">
        <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: December 11, 2026</p>

        <div className="mt-10 space-y-8 leading-7 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Agreement to Terms</h2>
            <p className="mt-3">
              By accessing or using Huginn Shield, you agree to be bound by these Terms of
              Service. If you do not agree, do not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Service Description</h2>
            <p className="mt-3">
              Huginn Shield is an AI-powered contract analysis platform developed by Odens
              Eye Creative L.L.C. It provides automated analysis tools intended to assist
              users in reviewing documents and extracting useful information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Not Legal Advice</h2>
            <p className="mt-3">
              Huginn Shield does not provide legal advice, legal representation, or attorney
              services. All results are informational only and should not replace review by
              a qualified legal professional.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">User Responsibilities</h2>
            <p className="mt-3">
              You are responsible for reviewing all outputs, verifying accuracy, and
              ensuring that any documents you upload are lawfully possessed and authorized
              for analysis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Acceptable Use</h2>
            <p className="mt-3">
              You agree not to misuse the service, attempt unauthorized access, interfere
              with platform operations, upload unlawful content, or use the service in a
              way that violates applicable laws or regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Accounts and Access</h2>
            <p className="mt-3">
              Certain features require an account. You are responsible for maintaining the
              confidentiality of your login credentials and for activities that occur
              under your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Subscriptions and Billing</h2>
            <p className="mt-3">
              Paid features may be offered on a subscription basis on the web. Subscription
              fees, billing terms, renewal terms, and cancellation options are presented
              at the time of purchase. Web payments are processed by Stripe or other
              authorized third-party payment processors.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Refunds</h2>
            <p className="mt-3">
              Unless otherwise stated at the time of purchase, fees are non-refundable
              except where required by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Intellectual Property</h2>
            <p className="mt-3">
              The Huginn Shield platform, branding, software, interface, and related
              content are owned by Odens Eye Creative L.L.C. and protected by applicable
              intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Disclaimer of Warranties</h2>
            <p className="mt-3">
              The service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
              basis without warranties of any kind, express or implied, to the fullest
              extent permitted by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Limitation of Liability</h2>
            <p className="mt-3">
              To the fullest extent permitted by law, Odens Eye Creative L.L.C. shall not
              be liable for indirect, incidental, special, consequential, or punitive
              damages, or for loss of profits, data, or business opportunities arising
              from use of the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Changes to the Service</h2>
            <p className="mt-3">
              We may modify, suspend, or discontinue part or all of the service at any time
              without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Changes to These Terms</h2>
            <p className="mt-3">
              We may update these Terms of Service from time to time. Continued use of the
              service after changes become effective constitutes acceptance of the updated
              terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Contact</h2>
            <p className="mt-3">
              Questions about these Terms of Service should be directed to Odens Eye
              Creative L.L.C. at{" "}
              <a
                href="mailto:support@odenseyecreative.com"
                className="font-medium text-blue-600 underline hover:text-blue-800"
              >
                support@odenseyecreative.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}