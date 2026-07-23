import { conceptSections } from "@/data/sdkContent";

export function ConceptsPage() {
  return (
    <div className="max-w-[800px] mx-auto">
      <header className="mb-14">
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-wici-ink mb-5">
          Concepts
        </span>
        <h1 className="text-[40px] leading-[1.06] font-medium tracking-tight text-wici-ink mb-5">
          The <em className="not-italic text-wici-accent font-medium">5-Layer Stack</em>
        </h1>
        <p className="text-[19px] leading-relaxed text-wici-ink-soft">
          Understand the proposed compute architecture — from device discovery to zero-copy pipelines — and where data lives in each RAG mode.
        </p>
      </header>

      <section id="architecture" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-4 pb-3 border-b border-border">
          Architecture
        </h2>
        <p className="text-base text-wici-ink-soft leading-relaxed mb-6">
          WiCi separates client state from heavy GPU compute, but data residency depends on the selected workflow. Local RAG keeps source files, state, and indexes on the Mac. SDK Collection mode stores the managed collection index on the Box. In both modes, the Box runs model inference and GPU-heavy processing.
        </p>
        <div className="grid gap-3">
          {[
            { layer: "L1", name: "Acquisition", description: "Hardware discovery, pairing, and physical device initialization." },
            { layer: "L2", name: "Control", description: "Tenancy management, priority queues, latency budgets, and resource allocation." },
            { layer: "L3", name: "Primitives", description: "GPU compute primitives: wici:0 tensors, VRAM handles, @wici.remote functions." },
            { layer: "L4", name: "Orchestration", description: "Pipeline assembly, zero-copy stage connections, model loading, and streaming." },
            { layer: "L5", name: "Scenarios", description: "High-level APIs: OpenAI-compatible REST, RAG collections, voice pipelines." },
          ].map((l) => (
            <div key={l.layer} className="flex gap-4 p-5 rounded-xl border border-border bg-card">
              <span className="font-mono text-xs font-bold text-wici-accent bg-wici-accent-soft px-2.5 py-1 rounded h-fit shrink-0">
                {l.layer}
              </span>
              <div>
                <h3 className="font-medium text-wici-ink tracking-tight">{l.name}</h3>
                <p className="text-sm text-wici-ink-soft mt-0.5">{l.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="stack" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-4 pb-3 border-b border-border">
          5-Layer Stack
        </h2>
        <p className="text-base text-wici-ink-soft leading-relaxed mb-8">
          The five layers describe WiCi&apos;s internal architecture. Developers choose among four integration paths: REST compatibility, the OpenAI-compatible Python SDK, the device and session core, or GPU primitives and drivers.
        </p>
        <div className="flex flex-col gap-8">
          {conceptSections.map((section) => (
            <div key={section.id} id={section.id}>
              <h3 className="text-lg font-medium text-wici-ink tracking-tight mb-2">{section.title}</h3>
              <p className="text-base text-wici-ink-soft leading-relaxed">{section.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
