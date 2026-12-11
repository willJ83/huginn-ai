export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm md:p-12">
        <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: December 11, 2026</p>

        <div className="mt-10 space-y-8 leading-7 text-slate-700">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
            <p className="mt-3">
              Huginn Shield is a product of Odens Eye Creative L.L.C. This Privacy Policy
              explains how we collect, use, and protect information when you use our web
              and mobile applications.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Information We Collect</h2>
            <p className="mt-3">
              We collect account information such as your name, email address, and
              subscription status. We also process documents, images, and text that you
              upload for contract analysis through the Huginn Shield platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">How We Use Information</h2>
            <p className="mt-3">
              We use information to authenticate your account, process uploads, generate
              contract analysis results, improve platform functionality, maintain security,
              and manage subscriptions and customer support.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Document Uploads &amp; AI Processing</h2>
            <p className="mt-3">
              Documents uploaded to Huginn Shield are transmitted securely and processed
              through third-party AI service providers (such as Google Gemini) solely to
              generate your contract analysis report. We do not use your uploaded
              contracts to train AI models. You should avoid uploading unnecessary
              sensitive personal identifiers unless authorized to share them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Payments</h2>
            <p className="mt-3">
              Subscription and billing processing on the web is handled by third-party
              payment providers such as Stripe. We do not store full payment card details
              on our servers. Payment information is governed by the privacy policy of the
              applicable payment processor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Data Retention</h2>
            <p className="mt-3">
              We retain account information only as long as necessary to operate the
              service, comply with legal obligations, resolve disputes, and enforce
              agreements. Uploaded document text is processed transiently for analysis
              and is not stored permanently beyond operational retention needs.
            </p>
          </section>

          <section id="account-deletion">
            <h2 className="text-2xl font-semibold text-slate-900">Account and Data Deletion</h2>
            <p className="mt-3">
              You may request permanent deletion of your Huginn Shield account and all
              associated personal data (including your email address, usage history, and
              saved analysis metadata) at any time by emailing{" "}
              <a
                href="mailto:support@odenseyecreative.com?subject=Huginn%20Shield%20Account%20Deletion%20Request"
                className="font-medium text-blue-600 underline hover:text-blue-800"
              >
                support@odenseyecreative.com
              </a>{" "}
              from the email address registered to your account. Verified deletion
              requests are completed within 7 business days, except where limited
              billing records must be retained for tax or legal compliance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Security</h2>
            <p className="mt-3">
              We use reasonable administrative, technical, and organizational safeguards to
              protect your information. However, no internet-based service can be
              guaranteed completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Your Choices</h2>
            <p className="mt-3">
              You may choose not to provide certain information, but doing so may limit
              your ability to use some features of the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Changes to This Policy</h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time. Continued use of the
              service after changes become effective constitutes acceptance of the updated
              policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900">Contact</h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy or your data, please contact
              Odens Eye Creative L.L.C. at{" "}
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