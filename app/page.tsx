export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          AI-Powered Contract Analysis
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Scan Contracts for{' '}
          <span className="text-[#58a6ff]">Red Flags</span>{' '}
          Before You Sign
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Upload any client contract and get an instant AI report highlighting risky payment terms, liability traps, IP ownership issues, and missing standard protections.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Scanning — $12/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. Instant access after payment.</p>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            ['Payment Terms', 'Late fees, net-90 traps, kill fees'],
            ['Liability Clauses', 'Unlimited liability, indemnification'],
            ['IP Ownership', 'Work-for-hire, license scope'],
            ['Missing Clauses', 'Revision limits, kill fees, NDAs'],
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited contract scans',
              'AI red flag detection',
              'Payment term analysis',
              'IP & liability review',
              'Missing clause checklist',
              'Downloadable PDF reports',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              'What file formats are supported?',
              'We support PDF contracts up to 20MB. Most client contracts arrive as PDFs, so you can upload them directly without any conversion.',
            ],
            [
              'Is my contract data kept private?',
              'Your contracts are processed securely and never stored permanently. Analysis runs in-memory and results are only visible to you.',
            ],
            [
              'Does this replace a lawyer?',
              'No — this tool helps you quickly spot common issues and understand what to ask about, but always consult a qualified attorney for legal advice on important contracts.',
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2 text-sm">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs pt-8 border-t border-[#30363d]">
        &copy; {new Date().getFullYear()} Freelance Contract Scanner. Not legal advice.
      </footer>
    </main>
  )
}
