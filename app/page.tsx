export default function Home() {
  const faqs = [
    {
      q: "How does the bot track activity?",
      a: "Our Discord bot listens to message events, reaction events, and voice state updates in real-time via the Discord Gateway API, storing aggregated metrics per member."
    },
    {
      q: "Can I set custom role thresholds?",
      a: "Yes. The dashboard lets you define rules like \"assign @Active if messages > 50/week\" or \"remove @Newcomer after 30 days\". Rules run automatically every hour."
    },
    {
      q: "Is my server data safe?",
      a: "We only store anonymized activity counts, never message content. Data is encrypted at rest and you can delete everything from the dashboard at any time."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Discord Automation
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-Assign Discord Roles<br />Based on Member Activity
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Track message frequency, reactions, voice time, and custom triggers.
          Automatically reward your most engaged members — no manual work.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Works with any Discord server.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-2 gap-4 mb-20">
        {[
          ["Message Frequency", "Reward members who chat most"],
          ["Reaction Patterns", "Track emoji engagement"],
          ["Voice Time", "Recognize active voice participants"],
          ["Custom Triggers", "Build any rule you need"]
        ].map(([title, desc]) => (
          <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-[#58a6ff] font-semibold mb-1">{title}</div>
            <div className="text-[#8b949e] text-sm">{desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold mb-1">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-2 mb-8">
            {[
              "Unlimited role rules",
              "Up to 10 Discord servers",
              "Real-time webhook updates",
              "Activity analytics dashboard",
              "Priority support"
            ].map(item => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm mt-20">
        © {new Date().getFullYear()} Discord Role Automation Engine. All rights reserved.
      </footer>
    </main>
  );
}
