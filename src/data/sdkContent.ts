export type ApiStatus = "design";

export interface SdkCommand {
  signature: string;
  description: string;
  status?: ApiStatus;
  highlight?: boolean;
}

export interface SdkSection {
  id: string;
  title: string;
  subtitle: string;
  commands: SdkCommand[];
}

export const sdkPathComparison = [
  {
    scenario: "Call models from existing apps",
    api: "OpenAI-compatible REST",
    thin: "wici.Client + chat.completions",
    core: "—",
    primitives: "—",
  },
  {
    scenario: "Device discovery & latency control",
    api: "GET /wici/v1/devices",
    thin: "—",
    core: "client.devices + session",
    primitives: "—",
  },
  {
    scenario: "GPU as a local device",
    api: "—",
    thin: "—",
    core: "device.gpu.session",
    primitives: "torch.device('wici:0')",
  },
  {
    scenario: "Zero-copy multi-stage pipelines",
    api: "—",
    thin: "—",
    core: "latency_budget, tenant",
    primitives: "Pipeline + zero_copy",
  },
  {
    scenario: "Multimodal RAG",
    api: "Embeddings only",
    thin: "—",
    core: "client.rag.collections",
    primitives: "Pipeline (internal)",
  },
  {
    scenario: "Robotics / CUDA programs",
    api: "—",
    thin: "—",
    core: "device.events",
    primitives: "@wici.remote + Driver",
  },
];

export const cliSections: SdkSection[] = [
  {
    id: "cli-setup",
    title: "CLI Setup & Verification",
    subtitle: "Authenticate, pair your box, and validate the full inference path.",
    commands: [
      { signature: "wici init", description: "Proposed flow for signing in, generating an API key, and writing local config.", status: "design" },
      { signature: "wici pair", description: "Proposed command for pairing with a WiCi box on the local network.", status: "design" },
      { signature: "wici hello", description: "Proposed end-to-end smoke test with latency and throughput output.", status: "design", highlight: true },
      { signature: "wici ping <device>", description: "Proposed command for measuring RTT and wireless signal quality.", status: "design" },
      { signature: "wici doctor", description: "Proposed full-chain diagnostics across client, network, and box.", status: "design" },
      { signature: "wici serve --status", description: "Proposed command for printing the OpenAI-compatible base URL.", status: "design" },
      { signature: "wici top", description: "Proposed view of GPU utilization, VRAM, and per-tenant usage.", status: "design" },
      { signature: "wici logs --follow", description: "Proposed stream for inference and scheduling logs.", status: "design" },
    ],
  },
  {
    id: "cli-models",
    title: "Model Management",
    subtitle: "Pull, pin, and release models on box NVMe storage.",
    commands: [
      { signature: "wici models pull <model>", description: "Proposed command for downloading a model to box NVMe storage.", status: "design" },
      { signature: "wici models list", description: "Proposed command for listing models and residency state.", status: "design" },
      { signature: "wici models pin/unpin <model>", description: "Proposed control for resident VRAM versus on-demand loading.", status: "design" },
      { signature: "wici models rm <model>", description: "Proposed command for removing a model from shared storage.", status: "design" },
    ],
  },
];

export const restEndpoints = [
  { method: "POST", path: "/v1/chat/completions", description: "Proposed chat endpoint with vision message support.", status: "design" as const },
  { method: "POST", path: "/v1/embeddings", description: "Proposed unified text and image embedding endpoint.", status: "design" as const },
  { method: "POST", path: "/v1/audio/transcriptions", description: "Proposed speech-to-text endpoint.", status: "design" as const },
  { method: "POST", path: "/v1/audio/speech", description: "Proposed text-to-speech endpoint.", status: "design" as const },
  { method: "GET", path: "/v1/models", description: "Proposed model listing endpoint.", status: "design" as const },
  { method: "GET", path: "/wici/v1/devices", description: "Proposed WiCi extension for devices and latency.", status: "design" as const },
  { method: "GET", path: "/wici/v1/health", description: "Proposed health endpoint for monitoring and CI.", status: "design" as const },
];

export const sdkSections: SdkSection[] = [
  {
    id: "sdk-thin",
    title: "OpenAI-compatible Python SDK",
    subtitle: "The simplest SDK layer, internally called the thin layer: a familiar client plus module-level shortcuts.",
    commands: [
      { signature: "wici.Client(api_key=, base_url=)", description: "Proposed constructor mirroring the OpenAI client signature.", status: "design" },
      { signature: "client.chat.completions.create(...)", description: "Proposed OpenAI-compatible chat completion call.", status: "design" },
      { signature: "wici.generate(prompt)", description: "Proposed module-level shortcut for inference.", status: "design", highlight: true },
      { signature: "wici.generate_stream(prompt)", description: "Proposed streaming shortcut.", status: "design" },
    ],
  },
  {
    id: "sdk-core",
    title: "Device & Session Core Layer",
    subtitle: "Discover devices, manage sessions, declare latency budgets, and handle wireless events.",
    commands: [
      { signature: "client.devices.discover()", description: "Proposed discovery of LAN devices sorted by latency.", status: "design" },
      { signature: "client.devices.get(id)", description: "Proposed typed device handle.", status: "design" },
      { signature: "device.metrics()", description: "Proposed latency, VRAM, and bandwidth metrics.", status: "design" },
      { signature: "device.gpu.session(model=, tenant=, priority=)", description: "Proposed context manager with automatic resource release.", status: "design", highlight: true },
      { signature: "session.generate(...)", description: "Proposed strongly typed generation within a session.", status: "design" },
      { signature: "session.latency_budget(ms=, on_exceed=)", description: "Proposed latency budget declaration for scheduling.", status: "design" },
      { signature: "wici.Tenant(id=, priority=)", description: "Proposed tenant object with three priority tiers.", status: "design" },
      { signature: "device.events.subscribe(on_disconnect=, on_degraded=)", description: "Proposed wireless disconnect and degradation events.", status: "design" },
    ],
  },
  {
    id: "sdk-primitives",
    title: "GPU Compute Primitives",
    subtitle: "Treat the box GPU like a local CUDA device — zero-change PyTorch migration.",
    commands: [
      { signature: "wici.torch.register()", description: "Proposed registration of torch.device('wici:0') for familiar PyTorch semantics.", status: "design", highlight: true },
      { signature: "tensor.to('wici:0')", description: "Proposed tensor upload with CUDA-like semantics.", status: "design" },
      { signature: "tensor.cpu()", description: "Proposed explicit retrieval that controls network transfer.", status: "design" },
      { signature: "@wici.remote", description: "Proposed decorator that runs a function body on the box.", status: "design", highlight: true },
      { signature: "device.mem.alloc(bytes) / free(handle)", description: "Proposed explicit VRAM handles for zero-copy pipelines.", status: "design" },
      { signature: "device.run(fn, *args)", description: "Proposed submission of serializable torch or NumPy compute.", status: "design" },
      { signature: "session.profile()", description: "Proposed network, queue, compute, and prefetch timing breakdown.", status: "design" },
    ],
  },
  {
    id: "sdk-pipeline",
    title: "Pipeline Orchestration",
    subtitle: "Declarative multi-stage assembly with zero-copy stage connections.",
    commands: [
      { signature: "wici.Pipeline()", description: "Proposed container for declarative multi-stage tasks.", status: "design" },
      { signature: "pipeline.add_stage(name, model=|fn=)", description: "Proposed model or @wici.remote function stage.", status: "design" },
      { signature: "pipeline.connect(a, b, zero_copy=True)", description: "Proposed direct VRAM connection between stages.", status: "design", highlight: true },
      { signature: "pipeline.deploy(device, tenant=)", description: "Proposed deployment of a resident pipeline to a box.", status: "design" },
      { signature: "pipeline.invoke(input) / .stream(input)", description: "Proposed standard and streaming execution methods.", status: "design" },
      { signature: "pipeline.metrics()", description: "Proposed per-stage latency and throughput metrics.", status: "design" },
    ],
  },
  {
    id: "sdk-rag",
    title: "Multimodal RAG",
    subtitle: "Unified ingestion, continuous watching, and hybrid retrieval with generation.",
    commands: [
      { signature: "client.rag.collections.create(name, tenant=)", description: "Proposed tenant-isolated collection stored on the box.", status: "design" },
      { signature: "collection.ingest(files|frames|audio)", description: "Proposed multimodal ingestion with box-side format handling.", status: "design" },
      { signature: "collection.watch(path|camera_id)", description: "Proposed continuous ingestion with incremental box-side indexing.", status: "design", highlight: true },
      { signature: "collection.query(text|image, hybrid=True, top_k=)", description: "Proposed cross-modal retrieval with provenance.", status: "design" },
      { signature: "collection.query_with_generation(question)", description: "Proposed retrieval and generation in one call.", status: "design" },
      { signature: "collection.stats() / delete()", description: "Proposed visibility and cleanup for box-side index storage.", status: "design" },
    ],
  },
];

export const conceptSections = [
  {
    id: "how-wici-works",
    title: "How WiCi Works",
    description: "WiCi is designed to turn a GPU box into a programmable compute device on your LAN. In local RAG mode, the Mac keeps source files, state, and indexes. In SDK Collection mode, the box owns the collection index. Both modes send heavy compute to the box.",
  },
  {
    id: "compute-model",
    title: "Compute Model",
    description: "The proposed wici:0 device follows the mental model of cuda:0. It aims to preserve familiar PyTorch semantics while making network transfer, scheduling, and tenancy observable.",
  },
  {
    id: "zero-copy-pipelines",
    title: "Zero-Copy Pipelines",
    description: "The proposed zero-copy pipeline keeps intermediate tensors in box VRAM between connected stages, avoiding an extra client round-trip within the pipeline.",
  },
  {
    id: "tenancy-and-isolation",
    title: "Tenancy & Isolation",
    description: "The proposed tenant model scopes sessions, pipelines, and SDK collections. Exact priority and isolation guarantees remain part of the design specification.",
  },
  {
    id: "latency-budget",
    title: "Latency Budget",
    description: "The proposed latency budget declares a target and an exceed policy. Scheduling behavior and guarantees must be validated before release.",
  },
  {
    id: "storage-and-residency",
    title: "Storage & Residency",
    description: "In SDK Collection mode, models and collection indexes share box storage. In local RAG mode, source files and indexes remain on the Mac. Residency controls are still in design.",
  },
  {
    id: "glossary",
    title: "Glossary",
    description: "Key terms: Box (GPU appliance), Generation (staged index version), Tenant (isolated compute slice), Sketch (VLM semantic representation), Zero-copy (VRAM-direct stage handoff), Latency budget (declared SLA ceiling).",
  },
];

export const guides = [
  {
    id: "migrate-openai",
    title: "Migrate from OpenAI",
    description: "Point your existing OpenAI client at wici serve --status base_url. No SDK required for basic chat and embeddings.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "voice-pipeline",
    title: "Voice Pipeline",
    description: "Proposed Whisper → LLM → TTS pipeline using a zero-copy connection between box-side stages.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "build-pipeline",
    title: "Build Your Own Pipeline",
    description: "Combine model stages and @wici.remote functions. Deploy once, invoke with only endpoint I/O crossing the network.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "multimodal-rag",
    title: "Multimodal RAG",
    description: "Ingest documents, frames, and audio into tenant-scoped collections. Use collection.watch for continuous folder monitoring.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "gpu-computing",
    title: "GPU Computing",
    description: "Register wici:0 with PyTorch, upload tensors, and run arbitrary compute with device.run() — treat the box like local CUDA.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "ros2-integration",
    title: "ROS2 Integration",
    description: "Low-level Driver layer integration for robotics workloads requiring deterministic GPU access.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "opencuda-driver",
    title: "OpenCUDA Driver Setup",
    description: "Install and configure the OpenCUDA driver for custom kernel execution on the box.",
    status: "design" as const,
    time: "Planned",
  },
  {
    id: "weak-signal",
    title: "Handling Weak Signal",
    description: "Use device.events, latency budgets, and session.profile() to diagnose and adapt to wireless degradation.",
    status: "design" as const,
    time: "Planned",
  },
];

export const errorCodeGroups = [
  {
    title: "HTTP Semantics",
    description: "Standard authentication, resource, rate-limit, and availability responses. Exact status mappings remain to be specified.",
  },
  {
    title: "Wireless & Scheduling",
    description: "Signal degradation, device disconnect, and latency-budget events. Public error identifiers remain to be specified.",
  },
  {
    title: "Pipeline & RAG",
    description: "Pipeline-stage, ingestion, and index-validation failures. Recovery behavior and public identifiers remain to be specified.",
  },
];
