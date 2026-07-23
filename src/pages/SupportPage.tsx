export function SupportPage() {
  return (
    <div className="max-w-[800px] mx-auto">
      <header className="mb-14">
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-wici-ink mb-5">
          Support
        </span>
        <h1 className="text-[40px] leading-[1.06] font-medium tracking-tight text-wici-ink mb-5">
          Questions about <em className="not-italic text-wici-accent font-medium">building with WiCi</em>
        </h1>
        <p className="text-[19px] leading-relaxed text-wici-ink-soft">
          Get help with WiCi integration, report bugs, or connect with the developer community.
        </p>
      </header>

      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-6 pb-3 border-b border-border">FAQ</h2>
        <div className="flex flex-col gap-3">
          {[
            { q: "Do I need to rewrite my app?", a: "The proposed OpenAI-compatible path is intended to minimize application changes. Final compatibility guarantees are not yet published." },
            { q: "When should I use the SDK?", a: "Use REST compatibility for basic model calls. Use the SDK design when you need device discovery, sessions, tenancy, latency budgets, pipelines, or managed RAG collections." },
            { q: "Where does RAG data live?", a: "Local RAG keeps source files and indexes on the Mac. SDK Collection mode is designed to manage collection indexes on the Box." },
            { q: "Which models are supported?", a: "The public model compatibility matrix has not been finalized. Examples in this design are illustrative." },
            { q: "When will the Developer Preview ship?", a: "No release date is stated in this documentation until the delivery plan is confirmed." },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-medium text-wici-ink tracking-tight mb-1.5">{item.q}</h3>
              <p className="text-sm text-wici-ink-soft leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="community" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-6 pb-3 border-b border-border">Support Channels</h2>
        <div className="p-5 rounded-xl border border-border bg-card">
          <h3 className="font-medium text-wici-ink tracking-tight mb-1.5">Channels will be published after verification</h3>
          <p className="text-sm text-wici-ink-soft leading-relaxed">
            GitHub, community, and direct support links will appear here once their destinations and support ownership are confirmed.
          </p>
        </div>
      </section>
    </div>
  );
}
