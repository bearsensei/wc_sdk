import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { ApiCommandList, statusBadgeClass, statusLabel } from "@/components/docs/ApiCommandList";
import {
  cliSections,
  restEndpoints,
  sdkSections,
  errorCodeGroups,
} from "@/data/sdkContent";

const methodColors: Record<string, string> = {
  GET: "text-status-stable bg-status-stable/10 border-status-stable/30",
  POST: "text-wici-accent bg-wici-accent-soft border-wici-accent/30",
  DELETE: "text-destructive bg-destructive/10 border-destructive/30",
};

const exampleCode = `import wici

client = wici.Client(api_key="<api_key>", base_url="<base_url>")

# Thin layer — OpenAI-compatible
response = client.chat.completions.create(
    model="<model>",
    messages=[{"role": "user", "content": "Hello!"}],
)

# Core layer — device session with latency budget
device = client.devices.get("<device_id>")
with device.gpu.session(model="<model>", tenant="<tenant_id>") as session:
    session.latency_budget(ms=50, on_exceed="warn")
    result = session.generate("Explain wici:0")
    print(session.profile())`;

export function ReferencePage() {
  return (
    <div className="max-w-[800px] mx-auto">
      <header className="mb-14">
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-wici-ink mb-5">
          API Overview
        </span>
        <h1 className="text-[40px] leading-[1.06] font-medium tracking-tight text-wici-ink mb-5">
          Three ways in. <em className="not-italic text-wici-accent font-medium">One GPU.</em>
        </h1>
        <p className="text-[19px] leading-relaxed text-wici-ink-soft">
          A design preview of the proposed CLI, REST API, and Python SDK. Signatures may change and are not a substitute for a versioned API specification.
        </p>
        <div className="mt-6 rounded-xl border border-status-preview/30 bg-status-preview/10 px-4 py-3">
          <p className="text-sm text-wici-ink-soft leading-relaxed">
            <span className="font-mono font-semibold text-status-preview">DESIGN PREVIEW</span>
            {" "}Availability, parameters, return types, errors, and compatibility guarantees remain to be verified.
          </p>
        </div>
      </header>

      {/* CLI */}
      {cliSections.map((section) => (
        <section key={section.id} id={section.id} className="mb-12">
          <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-2 pb-3 border-b border-border">
            {section.title}
          </h2>
          <p className="text-base text-wici-ink-soft mb-6">{section.subtitle}</p>
          <ApiCommandList commands={section.commands} />
        </section>
      ))}

      {/* REST API */}
      <section id="rest" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-2 pb-3 border-b border-border">
          REST API
        </h2>
        <p className="text-base text-wici-ink-soft mb-6">
          Proposed OpenAI-compatible endpoints plus WiCi namespace extensions. The intended base URL discovery command is{" "}
          <code className="font-mono text-sm bg-wici-bg-tint px-1.5 py-0.5 rounded">wici serve --status</code>.
        </p>
        <div className="flex flex-col gap-2.5">
          {restEndpoints.map((ep, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-wici-accent/40 transition-colors group bg-card">
              <span className={cn("font-mono text-xs font-bold px-2.5 py-1 rounded border shrink-0 min-w-[52px] text-center", methodColors[ep.method] ?? "")}>
                {ep.method}
              </span>
              <code className="font-mono text-sm text-wici-ink flex-1">{ep.path}</code>
              <p className="text-sm text-wici-ink-soft flex-[2] hidden sm:block">{ep.description}</p>
              <span className={cn("text-xs font-mono font-semibold px-2 py-0.5 rounded shrink-0", statusBadgeClass[ep.status])}>
                {statusLabel[ep.status]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Python SDK */}
      <section id="sdk" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-4 pb-3 border-b border-border">
          Python SDK
        </h2>
        <p className="text-base text-wici-ink-soft mb-6">
          Illustrative API shape only. Package name, return types, and runtime behavior are not yet specified.
        </p>
        <CodeBlock lang="Python">{exampleCode}</CodeBlock>
      </section>

      {sdkSections.map((section) => (
        <section key={section.id} id={section.id} className="mb-12">
          <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-2 pb-3 border-b border-border">
            {section.title}
          </h2>
          <p className="text-base text-wici-ink-soft mb-6">{section.subtitle}</p>
          <ApiCommandList commands={section.commands} />
        </section>
      ))}

      {/* Error Codes */}
      <section id="errors" className="mb-12">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-2 pb-3 border-b border-border">
          Error Codes
        </h2>
        <p className="text-base text-wici-ink-soft mb-6">
          The design reserves three error families. Public identifiers and recovery behavior are not yet specified.
        </p>
        <div className="grid gap-3">
          {errorCodeGroups.map((group, i) => (
            <div key={i} className="p-5 rounded-xl border border-border bg-card">
              <h3 className="font-medium text-wici-ink tracking-tight mb-1.5">{group.title}</h3>
              <p className="text-sm text-wici-ink-soft leading-relaxed">{group.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
