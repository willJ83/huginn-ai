"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import AppHeader from "@/app/components/AppHeader";
import WelcomeDemoSection from "@/app/components/WelcomeDemoSection";

type DemoIssue = { label: string; detail: string };
type DemoCardData = {
  title: string;
  punchline: string;
  score: number;
  issues: DemoIssue[];
  impact: string;
};

const DEMO_CARDS: DemoCardData[] = [
  {
    title: "Commercial Lease Agreement",
    punchline: "Locks you into long-term liability with no safe exit",
    score: 24,
    issues: [
      {
        label: "Forced Out-of-State Litigation",
        detail: "Any dispute forces you into Texas courts — increasing legal costs and making it significantly harder to defend yourself as a Florida business",
      },
      {
        label: "Hidden Auto-Renewal Clause",
        detail: "Miss the 60-day written notice window and the lease renews automatically, locking you in for another two full years with no exit",
      },
      {
        label: "No Cap on Personal Financial Exposure",
        detail: "The personal guarantee carries no damage ceiling — your personal assets are fully exposed if anything goes wrong for the duration of the lease",
      },
    ],
    impact: "You could be locked into this lease for years with full personal financial exposure and no clear path to exit.",
  },
  {
    title: "Vendor Supply Agreement",
    punchline: "Exposes you to unlimited claims with no protection",
    score: 31,
    issues: [
      {
        label: "Unlimited Damage Claims Allowed",
        detail: "The vendor can pursue uncapped damages for any alleged breach — there is no ceiling on what you could owe, even for minor disputes",
      },
      {
        label: "Mandatory Arbitration in Distant State",
        detail: "Every dispute must be resolved in Delaware — travel costs and filing fees fall on you before a single argument is heard",
      },
      {
        label: "Hidden Auto-Renewal Clause",
        detail: "Miss the 90-day cancellation window and you are bound for another full year at the same terms with no opportunity to renegotiate",
      },
    ],
    impact: "You may be responsible for large financial losses even in situations outside your control, with no contractual ceiling on your exposure.",
  },
  {
    title: "Independent Contractor Agreement",
    punchline: "Gives away your work and restricts your ability to earn",
    score: 28,
    issues: [
      {
        label: "Permanent Transfer of Your Work",
        detail: "Everything you create — including tools and templates you built before this engagement — transfers to the client permanently, with no compensation",
      },
      {
        label: "Statewide Non-Compete Restriction",
        detail: "This clause bars you from taking similar work anywhere in Florida for two years after the contract ends, directly cutting off your ability to earn",
      },
      {
        label: "Immediate Termination, Zero Notice",
        detail: "The client can end the engagement at any moment without warning — you have no financial protection and no minimum notice period",
      },
    ],
    impact: "You could lose ownership of your existing work and be blocked from earning in your field for two years after a single engagement.",
  },
  {
    title: "Marketing & Consulting Agreement",
    punchline: "Mostly sound, but contains terms that could create ongoing liability",
    score: 62,
    issues: [
      {
        label: "Liability Cap Is Unclear",
        detail: "The agreement limits damages to fees paid, but the language is ambiguous — in certain situations you may still be exposed to liability beyond that ceiling",
      },
      {
        label: "Confidentiality Scope Undefined",
        detail: "The NDA section covers 'all business discussions' without a defined end date or clear scope — it is worth narrowing before signing to avoid lingering obligations",
      },
      {
        label: "Renewal Terms Lack Notice Window",
        detail: "The contract auto-renews every six months with no defined cancellation deadline — adding a written notice window would give you a cleaner exit path",
      },
    ],
    impact: "This agreement is not high-risk, but a few ambiguous terms are worth clarifying before you sign to avoid uncertainty later.",
  },
];

function DemoCard({ card }: { card: DemoCardData }) {
  const isHigh = card.score < 50;
  const riskLabel = isHigh ? "HIGH RISK" : "MODERATE RISK";
  const badgeClass = isHigh
    ? "bg-red-50 border-red-200 text-red-600"
    : "bg-amber-50 border-amber-200 text-amber-600";
  const scoreClass = isHigh ? "text-red-500" : "text-amber-500";
  const barClass = isHigh ? "bg-red-500" : "bg-amber-400";
  const issueBadgeClass = isHigh
    ? "bg-red-50 border-red-200 text-red-700"
    : "bg-amber-50 border-amber-200 text-amber-700";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Sample · Huginn Shield
          </p>
          <p className="font-semibold text-slate-900 text-sm leading-tight">{card.title}</p>
          <p className="text-xs text-slate-500 mt-0.5 leading-snug">{card.punchline}</p>
        </div>
        <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-bold ${badgeClass}`}>
          {riskLabel}
        </span>
      </div>

      {/* Risk bar */}
      <div className="px-5 py-3 bg-slate-50 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className={`text-xl font-bold tabular-nums w-8 shrink-0 ${scoreClass}`}>{card.score}</span>
          <div className="flex-1 min-w-0">
            {/* Dynamic width requires inline style — Tailwind cannot generate arbitrary runtime percentage values */}
            <div className="h-1.5 w-full rounded-full bg-slate-200">
              <div
                className={`h-1.5 rounded-full ${barClass}`}
                style={{ width: `${card.score}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              / 100 — {card.issues.length} {isHigh ? "critical" : "moderate"} issues
            </p>
          </div>
        </div>
      </div>

      {/* Issues */}
      <div className="px-5 py-4 flex flex-col gap-3 flex-1">
        {card.issues.map((issue, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className={`shrink-0 mt-0.5 rounded border px-1.5 py-0.5 text-[9px] font-bold whitespace-nowrap leading-4 ${issueBadgeClass}`}>
              {issue.label}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">{issue.detail}</p>
          </div>
        ))}
      </div>

      {/* Impact */}
      <div className="px-5 py-3 bg-blue-50 border-t border-blue-100 flex items-start gap-2">
        <span className="text-sm shrink-0 mt-0.5" aria-hidden="true">🛡️</span>
        <div>
          <p className="text-xs font-semibold text-blue-800">Impact</p>
          <p className="text-xs text-blue-700 leading-relaxed mt-0.5">{card.impact}</p>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const { data: session } = useSession();
  const shieldHref = session ? "/shield" : "/signup";
  const [isAndroidApp, setIsAndroidApp] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    const isWebView = /\bwv\b/.test(ua) || /Capacitor/i.test(ua);
    const isTwa = document.referrer.startsWith("android-app://");
    if (isWebView || isTwa) {
      setIsAndroidApp(true);
    }
  }, []);

  return (
    <>
      <AppHeader />

      <main>
        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="bg-slate-900 px-6 py-20 sm:py-28 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-900/40 px-4 py-2 text-sm font-semibold text-blue-300 mb-6">
              <span aria-hidden="true">🛡️</span>
              HUGINN SHIELD — CONTRACT INTELLIGENCE
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              Huginn Shield — Protect Your Business<br className="hidden sm:block" /> Before You Sign
            </h1>

            <p className="mt-4 text-2xl font-semibold text-blue-300">
              Stop Guessing. Start Knowing.
            </p>

            <p className="mt-5 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Secure Gemini 2.5 Flash AI with full nationwide jurisdiction analysis (all 50 states + Washington DC).
              Instantly analyzes any contract for hidden risks, unfavorable clauses, and state-specific legal pitfalls —
              so you know exactly what you&rsquo;re signing.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={shieldHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 px-8 py-4 text-lg font-semibold text-white transition"
              >
                <span aria-hidden="true">🛡️</span>
                Run Your First Contract Scan Free
              </Link>
              {!isAndroidApp && (
                <Link
                  href="/pricing"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-slate-600 hover:border-slate-500 bg-slate-800 hover:bg-slate-700 px-8 py-4 text-base font-medium text-slate-200 transition"
                >
                  See Pricing
                </Link>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" aria-hidden="true" />
                2 free deep contract scans
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" aria-hidden="true" />
                Covers all 50 states + Washington DC
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" aria-hidden="true" />
                No legal background required
              </span>
            </div>
          </div>
        </section>

        {/* ── Demo Section (above the fold on wide screens, first content below hero) ── */}
        <WelcomeDemoSection />

        {/* ── Trust / Features bar ────────────────────────────────────────── */}
        <section className="border-y border-slate-200 bg-white py-10 px-6">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">
                <span aria-hidden="true">🎖️</span>
                Veteran-Owned &amp; Operated
              </span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <span className="text-xl shrink-0" aria-hidden="true">📄</span>
                <div>
                  <p className="font-semibold text-slate-900">Any Document Format</p>
                  <p className="text-slate-500 mt-0.5">Instantly scans PDF, Word, or plain text</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl shrink-0" aria-hidden="true">🗺️</span>
                <div>
                  <p className="font-semibold text-slate-900">Full Nationwide Coverage</p>
                  <p className="text-slate-500 mt-0.5">50 states + DC jurisdiction analysis</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl shrink-0" aria-hidden="true">🔒</span>
                <div>
                  <p className="font-semibold text-slate-900">Privacy-First</p>
                  <p className="text-slate-500 mt-0.5">Never stores your docs, never trains AI on your data</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl shrink-0" aria-hidden="true">⚡</span>
                <div>
                  <p className="font-semibold text-slate-900">Lightning-Fast Insights</p>
                  <p className="text-slate-500 mt-0.5">Plain-English analysis in under 30 seconds</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* ── What Shield catches ─────────────────────────────────────────── */}
        <section className="bg-slate-50 py-16 px-6">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
                Real-World Examples
              </p>
              <h2 className="text-3xl font-bold text-slate-900">
                What Huginn Shield Catches
              </h2>
              <p className="mt-3 text-slate-600 max-w-xl mx-auto text-base">
                These are the kinds of contracts small businesses sign every day — and the
                problems Shield finds before it&rsquo;s too late.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {DEMO_CARDS.map((card) => (
                <DemoCard key={card.title} card={card} />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href={shieldHref}
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 px-8 py-4 text-base font-semibold text-white transition"
              >
                Run Your First Contract Scan Free
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ── How it works ────────────────────────────────────────────────── */}
        <section className="bg-white py-16 px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
              How Huginn Shield Works
            </h2>
            <div className="grid md:grid-cols-3 gap-10 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-4">1</div>
                <h3 className="font-semibold text-slate-900 mb-2">Point Your Camera</h3>
                <p className="text-slate-600 text-sm">
                  Take a photo of any contract — or upload a PDF, DOCX, or TXT. Multi-page contracts
                  supported: add pages one at a time before scanning.
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-4">2</div>
                <h3 className="font-semibold text-slate-900 mb-2">Shield Analyzes It</h3>
                <p className="text-slate-600 text-sm">
                  Huginn reads every clause — jurisdiction, governing law, auto-renewals, missing
                  protections, liability exposure, and Florida-specific disclosures.
                </p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-4">3</div>
                <h3 className="font-semibold text-slate-900 mb-2">Get Your Risk Report</h3>
                <p className="text-slate-600 text-sm">
                  A clear risk score, plain-English explanations, and specific recommendations — in
                  under 30 seconds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stop Signing Contracts Blind ────────────────────────────────── */}
        <section className="bg-slate-50 py-16 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold text-center text-slate-900 mb-12">
              Stop Signing Contracts Blind
            </h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Catch Costly Clauses</h3>
                <p className="text-slate-600 text-sm">
                  Auto-renewals, uncapped liability, one-sided termination — Shield finds what most
                  people miss until it&rsquo;s too late.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Know What&rsquo;s Missing</h3>
                <p className="text-slate-600 text-sm">
                  Missing liability caps, no dispute process, undefined jurisdiction — gaps can hurt
                  as much as bad clauses.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Never Miss a Deadline</h3>
                <p className="text-slate-600 text-sm">
                  Renewal windows, notice periods, obligation dates — pulled out automatically so
                  nothing sneaks up on you.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Know What to Do Next</h3>
                <p className="text-slate-600 text-sm">
                  Every flagged issue includes a plain-English recommendation so you know exactly
                  what to negotiate before you sign.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Pricing ─────────────────────────────────────────────────────── */}
        {!isAndroidApp && (
          <section id="pricing" className="bg-white py-20 px-6 text-center">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Simple Pricing</h2>
              <p className="text-sm text-slate-500 mb-10">
                Subscribe when you&rsquo;re ready.
              </p>

              <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch text-left">
                {/* Basic */}
                <div className="flex-1 border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Basic</h3>
                  <p className="text-3xl font-bold text-slate-900 mb-6">
                    $9.99<span className="text-base font-normal text-slate-500">/mo</span>
                  </p>
                  <ul className="text-slate-600 space-y-2 text-sm mb-8 flex-1">
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      15 analyses per month
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      Risk scoring with severity levels
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      Clause-level recommendations
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      PDF export
                    </li>
                  </ul>
                  <Link
                    href="/signup"
                    className="block w-full text-center rounded-xl border border-blue-600 text-blue-600 px-6 py-3 font-semibold hover:bg-blue-50 transition"
                  >
                    Get Started
                  </Link>
                </div>

                {/* Pro */}
                <div className="flex-1 border-2 border-blue-500 rounded-2xl p-8 shadow-sm relative flex flex-col">
                  <div className="absolute -top-3 left-6 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mt-2 mb-2">Pro</h3>
                  <p className="text-3xl font-bold text-slate-900 mb-4">
                    $29.99<span className="text-base font-normal text-slate-500">/mo</span>
                  </p>

                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm mb-5">
                    <p className="font-semibold text-blue-700 mb-1">
                      Includes Huginn Shield Deep Scan
                    </p>
                    <p className="text-slate-700 text-xs leading-relaxed">
                      50-state jurisdiction analysis + F.S. §559.9613 FL checks.
                      Basic users get 2 free Deep Scans.
                    </p>
                  </div>

                  <ul className="text-slate-600 space-y-2 text-sm mb-8 flex-1">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">✓</span>
                      70 analyses per month
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">✓</span>
                      Risk scoring with severity levels
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">✓</span>
                      Clause-level recommendations
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">✓</span>
                      PDF export
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500 font-bold">✓</span>
                      Priority support
                    </li>
                  </ul>
                  <Link
                    href="/signup"
                    className="block w-full text-center rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 font-semibold transition"
                  >
                    Get Started
                  </Link>
                </div>
              </div>

              <p className="mt-8 text-xs text-slate-400">
                This tool is not a substitute for professional legal advice. Secure checkout powered by Stripe.
              </p>
            </div>
          </section>
        )}
      </main>
    </>
  );
}