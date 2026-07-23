import { Plug, Gauge, MemoryStick, Bot } from "lucide-react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { sdkPathComparison } from "@/data/sdkContent";

const CLI_QUICKSTART = `$ wici init
Authenticated as dev@example.com
Local credentials configured.

$ wici pair
Scanning LAN... found WiCi Box
Paired successfully.

$ wici hello
Hello from WiCi!
Latency: 8ms · Throughput: 42 tok/s`;

const OPENAI_QUICKSTART = `$ wici serve --status

OpenAI-compatible endpoint:
  base_url: <reported-by-wici>

# Point your existing OpenAI client:
from openai import OpenAI
client = OpenAI(base_url="<base_url>", api_key="<api_key>")

response = client.chat.completions.create(
    model="<model>",
    messages=[{"role": "user", "content": "Hello from WiCi"}],
)
print(response.choices[0].message.content)`;

const SDK_QUICKSTART = `import wici

# One-liner — no client setup required
response = wici.generate("Explain zero-copy pipelines in one sentence.")
print(response.text)
# Latency: 8ms · 42 tok/s

# Streaming variant
for chunk in wici.generate_stream("Hello"):
    print(chunk, end="", flush=True)`;

interface RouteCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  bestFor: string;
}

const routeCards: RouteCard[] = [
  {
    icon: Plug,
    title: "OpenAI-compatible API",
    description: "Point an existing OpenAI client at WiCi and keep the request shape you already know.",
    bestFor: "The fastest path to first inference",
  },
  {
    icon: Gauge,
    title: "Device and latency control",
    description: "Discover boxes, inspect metrics, scope GPU sessions, and declare latency budgets.",
    bestFor: "Production application control",
  },
  {
    icon: MemoryStick,
    title: "GPU-native pipelines",
    description: "Compose remote functions and model stages while keeping intermediate data on the Box.",
    bestFor: "PyTorch, voice, and custom pipelines",
  },
  {
    icon: Bot,
    title: "Robotics and CUDA programs",
    description: "Integrate ROS2 workloads and custom GPU programs through the proposed Driver layer.",
    bestFor: "Robotics and systems teams",
  },
];

export function GetStartedPage() {
  return (
    <div className="max-w-[800px] mx-auto">
      <header className="mb-14">
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-wici-ink mb-5">
          Developer Portal
        </span>
        <h1 className="text-[40px] leading-[1.06] font-medium tracking-tight text-wici-ink mb-5">
          Your local GPU. <em className="not-italic text-wici-accent font-medium">One familiar API away.</em>
        </h1>
        <p className="text-[19px] leading-relaxed text-wici-ink-soft">
          Start with an OpenAI-compatible request. Add device control, latency budgets, and GPU-native pipelines only when your application needs them.
        </p>
        <div className="mt-6 rounded-xl border border-status-preview/30 bg-status-preview/10 px-4 py-3">
          <p className="text-sm text-wici-ink-soft leading-relaxed">
            <span className="font-mono font-semibold text-status-preview">DESIGN PREVIEW</span>
            {" "}The interfaces below describe the proposed developer experience. Package names, availability, and compatibility guarantees are not final.
          </p>
        </div>
      </header>

      <section id="quickstart" className="mb-16">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-3">
          Run your <em className="not-italic text-wici-accent font-medium">first request</em>
        </h2>
        <p className="text-base text-wici-ink-soft mb-5 leading-relaxed">
          Start with the interface you already use. The OpenAI-compatible path requires the least application change.
        </p>
        <Tabs defaultValue="openai">
          <TabsList className="bg-wici-bg-tint border border-border mb-4">
            <TabsTrigger value="cli" className="text-sm">CLI</TabsTrigger>
            <TabsTrigger value="openai" className="text-sm">OpenAI Compatible</TabsTrigger>
            <TabsTrigger value="sdk" className="text-sm">SDK</TabsTrigger>
          </TabsList>
          <TabsContent value="cli">
            <CodeBlock highlightPrompt>{CLI_QUICKSTART}</CodeBlock>
          </TabsContent>
          <TabsContent value="openai">
            <CodeBlock lang="Terminal">{OPENAI_QUICKSTART}</CodeBlock>
          </TabsContent>
          <TabsContent value="sdk">
            <CodeBlock lang="Python">{SDK_QUICKSTART}</CodeBlock>
          </TabsContent>
        </Tabs>
        <p className="mt-3 text-xs text-wici-ink-mute leading-relaxed">
          Illustrative API shape and output. Performance varies by model, hardware, and network conditions.
        </p>
      </section>

      <section id="capabilities" className="mb-16">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-3">
          Start simple. <em className="not-italic text-wici-accent font-medium">Add control when needed.</em>
        </h2>
        <p className="text-base text-wici-ink-soft mb-6 leading-relaxed">
          WiCi lets developers start with a familiar model API, then move into device control, GPU-native pipelines, or lower-level drivers as requirements grow.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {routeCards.map((card, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-6 flex flex-col min-h-[210px]"
            >
              <card.icon className="size-6 text-wici-accent mb-4" />
              <h3 className="text-lg font-medium text-wici-ink mb-2 tracking-tight">{card.title}</h3>
              <p className="text-sm text-wici-ink-soft leading-relaxed">{card.description}</p>
              <div className="mt-auto pt-5 text-wici-accent text-[11px] font-mono font-semibold tracking-widest uppercase">
                {card.bestFor}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="when-sdk" className="mb-16">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-3 pb-3 border-b border-border">
          When Do I Need the SDK?
        </h2>
        <p className="text-base text-wici-ink-soft mb-6 leading-relaxed">
          Four developer-facing integration layers sit on top of WiCi&apos;s five-layer internal architecture. Start with the simplest interface that meets your requirements.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-wici-bg-tint border-b border-border">
                <th className="text-left px-4 py-3 font-medium text-wici-ink">Scenario</th>
                <th className="text-left px-4 py-3 font-medium text-wici-ink">REST API</th>
                <th className="text-left px-4 py-3 font-medium text-wici-accent">Python SDK</th>
                <th className="text-left px-4 py-3 font-medium text-wici-accent">Core Layer</th>
                <th className="text-left px-4 py-3 font-medium text-wici-accent">Primitives</th>
              </tr>
            </thead>
            <tbody>
              {sdkPathComparison.map((row, i) => (
                <tr key={i} className="border-b border-border last:border-0 bg-card hover:bg-wici-bg-tint/50 transition-colors">
                  <td className="px-4 py-3 text-wici-ink font-medium">{row.scenario}</td>
                  <td className="px-4 py-3 text-wici-ink-soft font-mono text-xs">{row.api}</td>
                  <td className="px-4 py-3 text-wici-ink-soft font-mono text-xs">{row.thin}</td>
                  <td className="px-4 py-3 text-wici-ink-soft font-mono text-xs">{row.core}</td>
                  <td className="px-4 py-3 text-wici-ink-soft font-mono text-xs">{row.primitives}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="install" className="mb-16">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-3 pb-3 border-b border-border">
          Install
        </h2>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium text-wici-ink tracking-tight mb-2">Installation details are not final</h3>
          <p className="text-sm text-wici-ink-soft leading-relaxed">
            Existing OpenAI-compatible clients are the lowest-migration path. Distribution names and installation commands for the WiCi CLI, Python SDK, and OpenCUDA Driver will be published when they are verified.
          </p>
        </div>
      </section>

      <section id="authentication" className="mb-16">
        <h2 className="text-2xl font-medium tracking-tight text-wici-ink mb-3 pb-3 border-b border-border">
          Authentication
        </h2>
        <p className="text-base text-wici-ink-soft mb-5 leading-relaxed">
          The proposed flow uses <code className="font-mono text-sm bg-wici-bg-tint px-1.5 py-0.5 rounded">wici init</code> to sign in, generate a key, and configure the CLI and SDK. Credential storage, key format, and configuration paths remain to be specified.
        </p>
      </section>
    </div>
  );
}
