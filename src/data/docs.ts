import type { DocBlock, DocGroup, DocPage, DocSection } from "@/types";

interface PreviewPageInput {
  groupId: string;
  slug: string;
  label: string;
  description: string;
  current: string[];
  release: string[];
  estimatedTime?: string;
  prerequisites?: string[];
  sections?: DocSection[];
  relatedLinks?: Extract<DocBlock, { type: "links" }>["items"];
  showDesignSections?: boolean;
}

const previewPage = ({
  groupId,
  slug,
  label,
  description,
  current,
  release,
  estimatedTime,
  prerequisites,
  sections = [],
  relatedLinks = [],
  showDesignSections = true,
}: PreviewPageInput): DocPage => ({
  groupId,
  slug,
  label,
  title: label,
  description,
  status: "preview",
  estimatedTime,
  prerequisites,
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        { type: "paragraph", text: description },
        {
          type: "note",
          text: "This page is a design preview. It separates the current developer-experience proposal from contracts that still require product and runtime validation.",
        },
      ],
    },
    ...sections,
    ...(showDesignSections
      ? [
          {
            id: "current-design",
            title: "Current design",
            blocks: [{ type: "list" as const, items: current }],
          },
          {
            id: "release-criteria",
            title: "Release criteria",
            blocks: [
              {
                type: "paragraph" as const,
                text: "Treat the workflow as non-production guidance until the following details are published and verified.",
              },
              { type: "list" as const, items: release },
            ],
          },
        ]
      : []),
    ...(relatedLinks.length
      ? [
          {
            id: "continue",
            title: "Continue",
            blocks: [{ type: "links" as const, items: relatedLinks }],
          },
        ]
      : []),
  ],
});

const getStartedPages: DocPage[] = [
  previewPage({
    groupId: "get-started",
    slug: "quickstart",
    label: "Quickstart",
    description: "Install WiCi, connect WiCi One, start a recommended model, and send your first request.",
    estimatedTime: "5–10 minutes",
    prerequisites: [
      "WiCi One powered on",
      "A Mac and WiCi One on the same local network",
      "WiCi Developer Preview access",
    ],
    current: [
      "The reference design uses one guided setup command to discover, pair, prepare a starter model, and report an API endpoint.",
      "The OpenAI-compatible interface remains the proposed lowest-migration path for existing applications.",
      "Every command, endpoint, model identifier, and expected output on this page is still a Developer Preview contract.",
    ],
    release: [
      "Confirm the package name and one canonical installation method.",
      "Resolve wici setup versus the separate discovery, pairing, and model commands.",
      "Confirm the public base URL, port, model identifier, authentication format, and diagnostic output.",
      "Run this exact path against a supported WiCi One release.",
    ],
    sections: [
      {
        id: "default-path",
        title: "Use the default path",
        blocks: [
          {
            type: "paragraph",
            text: "This page gives the default answers. Use the linked detailed pages for alternative installation methods, network edge cases, and access models.",
          },
          {
            type: "note",
            title: "SETUP CONTRACT",
            text: "The flow below comes from the Developer Portal reference design. It must be confirmed by the runtime team before external release.",
          },
        ],
      },
      {
        id: "install-cli",
        title: "1. Install WiCi CLI",
        blocks: [
          {
            type: "paragraph",
            text: "The reference design proposes npm as the shortest Developer Preview installation path.",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed installation",
            code: "npm install -g @wici/cli",
          },
          {
            type: "links",
            items: [
              {
                label: "Installation",
                route: "/get-started/installation",
                description: "Compare web setup, CLI installation, and the pending macOS installer.",
              },
            ],
          },
        ],
      },
      {
        id: "launch-setup",
        title: "2. Launch setup",
        blocks: [
          {
            type: "paragraph",
            text: "Run the proposed guided flow to discover the device, establish pairing, prepare a model, and expose the endpoint.",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed command",
            code: "wici setup",
          },
          {
            type: "code",
            language: "Text",
            title: "Illustrative output",
            code: `✓ Found WiCi One
✓ Device paired
✓ Starter model ready
✓ API endpoint available`,
          },
          {
            type: "note",
            title: "CONFIRM BEFORE RELEASE",
            text: "Command ownership, output wording, pairing behavior, and automatic model setup are not yet verified.",
          },
        ],
      },
      {
        id: "start-model",
        title: "3. Start the recommended model",
        blocks: [
          {
            type: "paragraph",
            text: "If guided setup does not prepare a model automatically, the reference design proposes an explicit pull and start flow.",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed model flow",
            code: `wici model pull wici-starter
wici model start wici-starter`,
          },
          {
            type: "note",
            title: "MODEL CONTRACT",
            text: "The singular command family, starter model identifier, artifact, resource requirements, and ready state all require runtime evidence.",
          },
          {
            type: "links",
            items: [
              {
                label: "Run and manage models",
                route: "/get-started/run-and-manage-models",
                description: "Review the model lifecycle and the evidence still required for publication.",
              },
            ],
          },
        ],
      },
      {
        id: "first-request",
        title: "4. Send your first request",
        blocks: [
          {
            type: "paragraph",
            text: "The reference design uses an OpenAI-compatible chat completion to prove the client, device, model, and local API path.",
          },
          {
            type: "code",
            language: "Shell",
            title: "Illustrative request",
            code: `curl http://wici.local:8000/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "wici-starter",
    "messages": [{"role": "user", "content": "Reply with: WiCi is ready."}]
  }'`,
          },
          {
            type: "note",
            title: "API CONTRACT",
            text: "The host, port, authentication requirement, canonical model ID, and response shape must come from the verified runtime. Do not copy these illustrative values into production.",
          },
        ],
      },
      {
        id: "verify",
        title: "5. Verify your setup",
        blocks: [
          {
            type: "code",
            language: "Shell",
            title: "Proposed health check",
            code: "wici doctor",
          },
          {
            type: "links",
            items: [
              {
                label: "Verify setup",
                route: "/get-started/verify-setup",
                description: "Review the full health-check contract and expected evidence.",
              },
            ],
          },
        ],
      },
      {
        id: "continue-building",
        title: "Continue building",
        blocks: [
          {
            type: "paragraph",
            text: "After the first successful request, choose the narrowest interface that matches the application.",
          },
          {
            type: "table",
            columns: ["I want to…", "Start here"],
            rows: [
              ["Use an existing AI application", "OpenAI-compatible API"],
              ["Build a Python application", "Python SDK"],
              ["Build a JavaScript application", "JavaScript SDK"],
              ["Run an existing GPU workload", "WiCi Driver"],
              ["Connect a robot", "ROS 2"],
            ],
          },
          {
            type: "links",
            items: [
              {
                label: "OpenAI-compatible API",
                route: "/build-with-wici/openai-compatible-api",
              },
              {
                label: "Python SDK",
                route: "/build-with-wici/python-sdk",
              },
              {
                label: "JavaScript SDK",
                route: "/build-with-wici/javascript-sdk",
              },
              {
                label: "WiCi Driver",
                route: "/build-with-wici/wici-driver",
              },
              {
                label: "ROS 2",
                route: "/build-with-wici/ros-2",
              },
            ],
          },
        ],
      },
      {
        id: "having-trouble",
        title: "Having trouble?",
        blocks: [
          {
            type: "paragraph",
            text: "Use diagnostics first, then move to the troubleshooting or CLI reference page.",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed diagnostic",
            code: "wici doctor",
          },
          {
            type: "links",
            items: [
              {
                label: "Troubleshooting",
                route: "/resources/troubleshooting",
              },
              {
                label: "CLI reference",
                route: "/reference/cli",
              },
            ],
          },
        ],
      },
    ],
  }),
  previewPage({
    groupId: "get-started",
    slug: "installation",
    label: "Installation",
    description: "Compare the proposed web, command-line, and macOS installation paths.",
    estimatedTime: "About 2 minutes",
    prerequisites: [
      "Mac and WiCi One on the same network",
      "WiCi Developer Preview access",
      "Local network permission available",
    ],
    current: [
      "The reference design offers web setup for first-time configuration and CLI installation for repeatable developer workflows.",
      "A graphical macOS installer is represented as a release artifact that does not yet exist.",
      "All paths should converge on the same device, credentials, and API configuration.",
    ],
    release: [
      "Verify Homebrew and npm package names, signing, checksums, supported operating systems, and minimum versions.",
      "Provide a signed and notarized macOS artifact before enabling a download.",
      "Document upgrade, rollback, offline installation, proxy behavior, and uninstall.",
      "Test every installation command in a clean supported environment.",
    ],
    sections: [
      {
        id: "choose-method",
        title: "Choose a setup method",
        blocks: [
          {
            type: "paragraph",
            text: "Choose the amount of local tooling you want. Each path should lead to the same device and access configuration.",
          },
          {
            type: "table",
            columns: ["Method", "Best for", "Current state"],
            rows: [
              ["Web setup", "First-time setup and configuration", "Recommended design"],
              ["Homebrew or npm", "Repeatable developer workflows", "Proposed commands"],
              ["macOS installer", "Guided graphical installation", "Release artifact missing"],
            ],
          },
        ],
      },
      {
        id: "web-setup",
        title: "1. Web setup",
        blocks: [
          {
            type: "paragraph",
            text: "The reference design opens the local WiCi One control surface at http://wici-one.local from a browser on the same network. No CLI is required for this path.",
          },
          {
            type: "note",
            title: "DISCOVERY CONTRACT",
            text: "The local hostname, supported browsers, permissions, and fallback address must be verified before publication.",
          },
        ],
      },
      {
        id: "terminal-install",
        title: "2. One-command install",
        blocks: [
          {
            type: "paragraph",
            text: "The design presents Homebrew and npm as equivalent developer installation paths.",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed Homebrew installation",
            code: "brew install wici",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed npm installation",
            code: "npm install -g @wici/cli",
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed verification",
            code: "wici --version",
          },
          {
            type: "note",
            title: "PACKAGE CONTRACT",
            text: "Neither package identity nor command behavior is verified by the current React repository.",
          },
        ],
      },
      {
        id: "macos-installer",
        title: "3. macOS installer",
        blocks: [
          {
            type: "paragraph",
            text: "A graphical installer should be offered only after a signed and notarized artifact is available with a version, checksum, architecture statement, and lifecycle instructions.",
          },
          {
            type: "note",
            title: "RELEASE INPUT NEEDED",
            text: "Do not publish a placeholder download. The release owner must provide the final artifact and verification evidence.",
          },
        ],
      },
      {
        id: "next-step",
        title: "Next step",
        blocks: [
          {
            type: "links",
            items: [
              {
                label: "Connect WiCi One",
                route: "/get-started/connect-wici-one",
                description: "Discover, pair, and confirm the device on the local network.",
              },
              {
                label: "Fix installation problems",
                route: "/resources/troubleshooting",
              },
              {
                label: "CLI reference",
                route: "/reference/cli",
              },
            ],
          },
        ],
      },
    ],
  }),
  previewPage({
    groupId: "get-started",
    slug: "connect-wici-one",
    label: "Connect WiCi One",
    description: "Discover, pair, and confirm WiCi One through the local network.",
    estimatedTime: "About 2 minutes",
    prerequisites: [
      "One setup method completed",
      "WiCi One powered on",
      "Mac and WiCi One on the same network",
    ],
    current: [
      "The reference design separates discovery, pairing, and status confirmation into three visible steps.",
      "Web setup, CLI, and a future Mac app may share or divide ownership of pairing.",
      "All commands and expected output remain illustrative.",
    ],
    release: [
      "Confirm whether web setup, CLI, the Mac app, or a shared handoff owns pairing.",
      "Confirm discovery protocols, pairing states, timeouts, trust establishment, and user-visible identifiers.",
      "Document network prerequisites and recovery from an interrupted pairing attempt.",
      "Validate the flow across all supported client and WiCi One network configurations.",
    ],
    sections: [
      {
        id: "choose-connection-path",
        title: "Choose the connection path",
        blocks: [
          {
            type: "paragraph",
            text: "If you used web setup, continue in the local control surface. If you installed the CLI, use the proposed steps below to verify discovery.",
          },
          {
            type: "note",
            title: "CONNECTION CONTRACT NEEDS CONFIRMATION",
            text: "The technical team must confirm pairing ownership and provide the exact supported command and expected result.",
          },
        ],
      },
      {
        id: "find-devices",
        title: "1. Find available devices",
        blocks: [
          {
            type: "code",
            language: "Shell",
            title: "Proposed discovery",
            code: "wici devices",
          },
          {
            type: "code",
            language: "Text",
            title: "Illustrative output",
            code: `Found 1 WiCi device

NAME          STATUS       ADDRESS
WiCi-One      Available    192.168.1.42`,
          },
        ],
      },
      {
        id: "pair-device",
        title: "2. Pair the device",
        blocks: [
          {
            type: "code",
            language: "Shell",
            title: "Proposed pairing",
            code: "wici pair",
          },
          {
            type: "code",
            language: "Text",
            title: "Illustrative output",
            code: `Select a WiCi device:

> WiCi-One

Pairing with WiCi-One...

✓ Device verified
✓ Secure connection created
✓ WiCi-One is ready`,
          },
        ],
      },
      {
        id: "check-connection",
        title: "3. Confirm the connection",
        blocks: [
          {
            type: "code",
            language: "Shell",
            title: "Proposed status check",
            code: "wici status",
          },
          {
            type: "code",
            language: "Text",
            title: "Illustrative output",
            code: `Device: WiCi-One
Status: Connected
Runtime: Ready
Storage: 812 GB available`,
          },
        ],
      },
      {
        id: "device-not-found",
        title: "Device not found?",
        blocks: [
          {
            type: "list",
            items: [
              "Confirm WiCi One is powered on.",
              "Confirm both devices are connected to the same network.",
              "Temporarily disable VPN software that changes local routing.",
              "Allow local network access for the selected setup tool.",
              "Check that the firewall does not block discovery.",
            ],
          },
          {
            type: "code",
            language: "Shell",
            title: "Proposed diagnostic",
            code: "wici doctor",
          },
          {
            type: "links",
            items: [
              {
                label: "Device discovery troubleshooting",
                route: "/resources/troubleshooting",
              },
              {
                label: "CLI reference",
                route: "/reference/cli",
              },
              {
                label: "Authentication and access",
                route: "/get-started/authentication-and-access",
              },
            ],
          },
        ],
      },
    ],
  }),
  previewPage({
    groupId: "get-started",
    slug: "authentication-and-access",
    label: "Authentication and access",
    description: "Choose the proposed access path that matches the user, client, and deployment.",
    prerequisites: [
      "Complete the default Quickstart path first",
      "Know whether access is interactive or automated",
    ],
    current: [
      "Local pairing is the reference design's default path for an individual developer.",
      "Shared devices, application integrations, and headless automation need distinct access controls.",
      "API keys, local tokens, and service tokens are proposed concepts rather than verified products.",
    ],
    release: [
      "Publish supported credential types, scope rules, storage requirements, rotation, expiration, and revocation.",
      "Define local-only, LAN, and remote access boundaries.",
      "Confirm the non-interactive authentication path before documenting headless automation.",
      "Provide tested examples that avoid placing secrets in source control or shell history.",
    ],
    sections: [
      {
        id: "choose-access-model",
        title: "Choose an access model",
        blocks: [
          {
            type: "paragraph",
            text: "Most Developer Preview users should begin with local pairing. Choose another path only when the deployment differs.",
          },
          {
            type: "table",
            columns: ["User type", "Recommended access", "Notes"],
            rows: [
              ["Individual developer", "Local pairing through CLI or web setup", "Default Quickstart path"],
              ["Shared household or lab device", "Device access controls", "Requires a verified role and scope model"],
              ["Application integration", "OpenAI-compatible API key or local token", "Authentication format is not final"],
              ["Headless automation", "Service token or non-interactive flow", "Confirm support before production use"],
            ],
          },
          {
            type: "note",
            title: "DEFAULT FIRST",
            text: "Complete Quickstart before choosing an advanced authentication path.",
          },
        ],
      },
      {
        id: "credential-safety",
        title: "Credential safety",
        blocks: [
          {
            type: "list",
            items: [
              "Do not commit credentials to source control.",
              "Do not place long-lived secrets directly in example code.",
              "Use only credential types and storage locations documented by the released runtime.",
              "Rotate or revoke credentials when a client or shared device changes ownership.",
            ],
          },
          {
            type: "links",
            items: [
              {
                label: "Security and access control",
                route: "/features/security-and-access-control",
              },
              {
                label: "OpenAI-compatible API",
                route: "/build-with-wici/openai-compatible-api",
              },
              {
                label: "Verify setup",
                route: "/get-started/verify-setup",
              },
            ],
          },
        ],
      },
    ],
  }),
  previewPage({
    groupId: "get-started",
    slug: "verify-setup",
    label: "Verify setup",
    description: "Confirm that the CLI, WiCi One, pairing, runtime, model, and API are healthy.",
    estimatedTime: "About 1 minute",
    prerequisites: [
      "WiCi client setup completed",
      "WiCi One connected",
      "A model selected and prepared",
    ],
    current: [
      "The reference design uses wici doctor as the single automated health check.",
      "A successful result reports client, device, pairing, runtime, model, and API status.",
      "The displayed endpoint remains illustrative until the runtime contract is verified.",
    ],
    release: [
      "Specify a deterministic success result for each verification layer.",
      "Define diagnostic exit codes and redact credentials from all output.",
      "Confirm the endpoint discovery source rather than hard-coding a host or port.",
      "Test both a healthy setup and common network, authentication, and model failures.",
    ],
    sections: [
      {
        id: "health-check",
        title: "Run the automated health check",
        blocks: [
          {
            type: "code",
            language: "Shell",
            title: "Proposed health check",
            code: "wici doctor",
          },
          {
            type: "code",
            language: "Text",
            title: "Illustrative healthy result",
            code: `WiCi system check

✓ CLI installed
✓ WiCi One connected
✓ Secure pairing active
✓ Runtime available
✓ Model running
✓ API responding

Your WiCi setup is ready.`,
          },
          {
            type: "note",
            title: "DIAGNOSTIC CONTRACT",
            text: "Output fields, exit codes, remediation links, and redaction behavior require validation.",
          },
        ],
      },
      {
        id: "endpoint",
        title: "Confirm your endpoint",
        blocks: [
          {
            type: "paragraph",
            text: "The setup or status flow should report the canonical endpoint. The reference design currently illustrates the following value.",
          },
          {
            type: "code",
            language: "Text",
            title: "Illustrative endpoint",
            code: "http://wici.local:8000/v1",
          },
          {
            type: "note",
            title: "DO NOT HARD-CODE",
            text: "The endpoint host and port conflict with other design material. Use only the value reported by a verified runtime.",
          },
        ],
      },
      {
        id: "build-next",
        title: "What do you want to build next?",
        blocks: [
          {
            type: "links",
            items: [
              {
                label: "Add WiCi to an existing AI app",
                route: "/build-with-wici/openai-compatible-api",
                description: "Use the proposed OpenAI-compatible API.",
              },
              {
                label: "Build with Python",
                route: "/build-with-wici/python-sdk",
                description: "Review the proposed Python SDK layers.",
              },
              {
                label: "Build with JavaScript",
                route: "/build-with-wici/javascript-sdk",
                description: "Review the missing JavaScript SDK contract.",
              },
              {
                label: "Run a GPU application",
                route: "/build-with-wici/wici-driver",
                description: "Use the proposed WiCi Driver surface.",
              },
              {
                label: "Connect a robot",
                route: "/build-with-wici/ros-2",
                description: "Review the planned ROS 2 integration.",
              },
              {
                label: "Troubleshooting",
                route: "/resources/troubleshooting",
                description: "Diagnose client, network, device, model, and workload failures.",
              },
            ],
          },
        ],
      },
    ],
  }),
  previewPage({
    groupId: "get-started",
    slug: "run-and-manage-models",
    label: "Run and manage models",
    description: "Choose a model, make it ready, verify its identity, and manage its lifecycle before starting a WiCi Playbook.",
    estimatedTime: "Depends on model download and validation",
    prerequisites: [
      "WiCi One connected and healthy",
      "A supported model or provider selected from the runtime",
      "Enough device storage and runtime capacity",
    ],
    current: [
      "The proposed CLI can pull, list, pin, unpin, and remove models.",
      "The proposed API includes a model-listing endpoint.",
      "Canonical model identifiers and lifecycle states are not available.",
    ],
    release: [
      "Publish the supported model catalog, lifecycle state machine, and resource requirements.",
      "Define start, stop, update, rollback, and concurrent-use behavior.",
      "Verify commands against devices with both sufficient and insufficient resources.",
    ],
    sections: [
      {
        id: "model-flow",
        title: "Prepare a model in one flow",
        blocks: [
          {
            type: "table",
            columns: ["Step", "Goal", "Continue when"],
            rows: [
              ["Choose", "Select an option returned by the supported catalog", "The canonical model ID is visible"],
              ["Prepare", "Download or validate the model artifact", "Integrity and resource checks pass"],
              ["Start", "Move the model into a runnable state", "The runtime reports ready"],
              ["Verify", "Send a small request through the reported endpoint", "The expected response returns"],
              ["Maintain", "Inspect, pin, stop, update, or remove safely", "The lifecycle result is explicit"],
            ],
          },
          {
            type: "note",
            title: "COMMAND FAMILY IS NOT FINAL",
            text: "Draft material uses both singular and plural model command forms. Follow the released CLI reference rather than copying an illustrative command name.",
          },
        ],
      },
      {
        id: "model-state",
        title: "Keep storage and runtime state separate",
        blocks: [
          {
            type: "table",
            columns: ["State", "Meaning", "Does not guarantee"],
            rows: [
              ["Catalogued", "The runtime recognizes the model ID", "The artifact is stored"],
              ["Stored", "The artifact exists on device storage", "The model is loaded"],
              ["Ready", "The runtime can accept a request", "Every client feature is compatible"],
              ["In use", "A workload is using the model", "The artifact can be removed"],
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Run a coding agent",
        route: "/use-wici/run-a-coding-agent",
        description: "Use the ready model with an OpenAI-compatible coding tool.",
      },
      {
        label: "Build a private AI assistant",
        route: "/use-wici/build-a-private-ai-assistant",
        description: "Use the ready model in a small local application.",
      },
      {
        label: "CLI reference",
        route: "/reference/cli",
        description: "Check canonical model commands and lifecycle output.",
      },
    ],
  }),
];

const useWiciPages: DocPage[] = [
  previewPage({
    groupId: "use-wici",
    slug: "run-a-coding-agent",
    label: "Run a coding agent",
    description: "Connect an OpenAI-compatible coding tool to a model running on WiCi One and verify the features the agent actually uses.",
    estimatedTime: "About 10 minutes after model setup",
    prerequisites: [
      "A model in a verified ready state",
      "The base URL reported by the runtime",
      "The required credential or local access state",
    ],
    current: [
      "The proposed compatibility layer is intended to reduce client-side migration work.",
      "Compatible categories include Continue, Cline, Codex-style agents, Gemini CLI compatible workflows, and other OpenAI-compatible tools.",
      "No coding-agent compatibility matrix or tool-calling guarantee is published.",
    ],
    release: [
      "Name supported coding agents and document their exact connection settings.",
      "Verify chat, streaming, tool calls, cancellation, and long-context behavior.",
      "Document model-specific limits and fallback behavior.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "agent-outcome",
        title: "What you will do",
        blocks: [
          {
            type: "list",
            items: [
              "Start a coding-capable model.",
              "Configure the WiCi endpoint and credential in the coding tool.",
              "Send a small request before enabling larger contexts.",
              "Verify streaming, cancellation, and tool calling separately.",
              "Troubleshoot slow responses with the same model and client versions recorded.",
            ],
          },
        ],
      },
      {
        id: "agent-connection",
        title: "Connect the agent",
        blocks: [
          {
            type: "table",
            columns: ["Input", "Source of truth", "Why it matters"],
            rows: [
              ["Base URL", "The connected runtime", "Avoids hard-coded host and port assumptions"],
              ["Credential", "The selected access model", "Matches the device security boundary"],
              ["Model ID", "The ready model shown by the runtime", "Avoids unresolved aliases"],
              ["Context limit", "The model and API contract", "Prevents oversized requests"],
            ],
          },
          {
            type: "note",
            title: "NO SINGLE VENDOR PATH",
            text: "Do not present one third-party coding tool as the only recommended workflow. Configure a compatible client against the verified WiCi endpoint.",
          },
        ],
      },
      {
        id: "agent-verification",
        title: "Verify before real work",
        blocks: [
          {
            type: "list",
            items: [
              "Confirm the agent can select the intended model.",
              "Send one short chat request.",
              "Test streaming and cancellation independently.",
              "Enable tool calling only when both the API and model support it.",
              "Record the tool, model, runtime, and API versions from a successful run.",
            ],
          },
          {
            type: "note",
            title: "COMPATIBILITY IS BEHAVIORAL",
            text: "An OpenAI-compatible request shape does not guarantee tool calls, streaming, cancellation, or long-context behavior.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Build a private AI assistant",
        route: "/use-wici/build-a-private-ai-assistant",
        description: "Continue from a configured endpoint to a small local application.",
      },
      {
        label: "Run and manage models",
        route: "/get-started/run-and-manage-models",
        description: "Prepare a model before configuring the coding tool.",
      },
      {
        label: "API reference",
        route: "/reference/api",
        description: "Check model, authentication, streaming, and error contracts.",
      },
      {
        label: "Error codes",
        route: "/reference/error-codes",
        description: "Separate client, access, model, and runtime failures.",
      },
    ],
  }),
  previewPage({
    groupId: "use-wici",
    slug: "build-a-private-ai-assistant",
    label: "Build a private AI assistant",
    description: "Build a small chat application that keeps the user experience on the client and sends model requests to WiCi One.",
    estimatedTime: "About 20 minutes",
    prerequisites: [
      "A model in a verified ready state",
      "The base URL reported by the runtime",
      "Python and a simple local web interface",
    ],
    current: [
      "The reference design uses an OpenAI-compatible API from a Python application.",
      "The browser owns the chat interface while WiCi One runs the local model.",
      "The endpoint, authentication format, model ID, and complete implementation remain Preview contracts.",
    ],
    release: [
      "Publish one complete runnable application with pinned dependencies.",
      "Verify request, streaming, cancellation, and error behavior.",
      "Document local data ownership, history retention, and credential handling.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "assistant-outcome",
        title: "What you will build",
        blocks: [
          {
            type: "list",
            items: [
              "A browser chat interface for user input and rendered responses.",
              "A small Python application that owns conversation state.",
              "An OpenAI-compatible client configured with the runtime-reported endpoint.",
              "A local model running on WiCi One.",
            ],
          },
          {
            type: "code",
            language: "Text",
            title: "Application flow",
            code: `Browser chat interface
        ↓
Python application
        ↓
WiCi One
        ↓
Local model`,
          },
        ],
      },
      {
        id: "assistant-flow",
        title: "Build the smallest complete flow",
        blocks: [
          {
            type: "list",
            items: [
              "Read the endpoint, credential requirement, and canonical model ID from the verified setup.",
              "Create one server-side client instead of exposing credentials to the browser.",
              "Send one message and render the returned assistant content.",
              "Add streaming only after the non-streaming request works.",
              "Keep conversation history and deletion controls in the application.",
            ],
          },
          {
            type: "note",
            title: "BOUNDARY FIRST",
            text: "The client owns UI, history, and user controls. WiCi One provides nearby model execution through the published API contract.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Buzz Q&A",
        route: "/use-wici/buzz-q-and-a",
        description: "Extend a simple request into text and realtime voice interaction.",
      },
      {
        label: "API reference",
        route: "/reference/api",
        description: "Check request, authentication, streaming, and error behavior.",
      },
      {
        label: "OpenAI-compatible API",
        route: "/build-with-wici/openai-compatible-api",
        description: "Review the application integration path.",
      },
      {
        label: "Run and manage models",
        route: "/get-started/run-and-manage-models",
        description: "Prepare the model used by the assistant.",
      },
    ],
  }),
  previewPage({
    groupId: "use-wici",
    slug: "buzz-q-and-a",
    label: "Buzz Q&A",
    description: "Build a low-latency question-and-answer experience with independent text requests or realtime voice turns.",
    prerequisites: [
      "A connected WiCi One with the Q&A capability ready",
      "The public API or SDK connection settings",
      "Native microphone capture and PCM playback for voice",
    ],
    current: [
      "The reference design separates independent Text Ask, independent Voice Ask, and connection-local Voice Chat.",
      "Voice input uses a committed turn and returns transcript, answer, completion, error, and audio events.",
      "Exact endpoint, SDK, authentication, and audio contracts require runtime validation in this repository.",
    ],
    release: [
      "Publish verified HTTP and WebSocket routes, event schemas, and audio framing.",
      "Define authentication, cancellation, reconnect, history, and timeout behavior.",
      "Validate text and voice examples against a released SDK and runtime.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "qna-modes",
        title: "Choose the interaction mode",
        blocks: [
          {
            type: "table",
            columns: ["Mode", "Use it for", "History"],
            rows: [
              ["Text Ask", "One independent typed question", "None after the request"],
              ["Voice Ask", "One spoken question with transcript and reply audio", "None after the turn"],
              ["Voice Chat", "Multiple text or voice turns on one connection", "Connection-local and explicitly reset"],
            ],
          },
          {
            type: "note",
            title: "PUBLIC BOUNDARY",
            text: "Applications should use the public Q&A API or SDK surface. ASR, model routing, and TTS service ports remain implementation details.",
          },
        ],
      },
      {
        id: "qna-flow",
        title: "Build one complete voice turn",
        blocks: [
          {
            type: "list",
            items: [
              "Open the verified Voice Ask or Voice Chat connection.",
              "Wait for readiness and use the reported audio format.",
              "Capture and send microphone audio through the public transport.",
              "Commit the final input turn after endpointing.",
              "Render transcript and answer events while playing returned audio.",
              "Handle cancellation, completion, and error events explicitly.",
            ],
          },
          {
            type: "code",
            language: "Text",
            title: "Voice turn",
            code: `Client audio
     ↓
Public voice connection
     ↓
WiCi Q&A pipeline
     ↓
Transcript + answer + reply audio`,
          },
          {
            type: "note",
            title: "AUDIO CONTRACT REQUIRED",
            text: "Sample rate, channels, encoding, frame tags, event names, and browser authentication constraints must come from the verified runtime.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Speaker control",
        route: "/use-wici/speaker-control",
        description: "Deliver Q&A through a managed LX06 speaker.",
      },
      {
        label: "API reference",
        route: "/reference/api",
        description: "Check Q&A HTTP, WebSocket, authentication, and event contracts.",
      },
      {
        label: "SDK reference",
        route: "/reference/sdk",
        description: "Check text, voice, audio, and connection lifecycle helpers.",
      },
      {
        label: "Error codes",
        route: "/reference/error-codes",
        description: "Handle readiness, audio, connection, and model failures.",
      },
    ],
  }),
  previewPage({
    groupId: "use-wici",
    slug: "speaker-control",
    label: "Speaker control",
    description: "Use an LX06 speaker for wake, microphone capture, Q&A playback, volume, media, Bluetooth, timers, and memos.",
    prerequisites: [
      "A managed speaker registered through WiCi One",
      "The speaker and WiCi One on the same trusted local network",
      "The Q&A and speaker capabilities reported ready",
    ],
    current: [
      "The reference design treats LX06 as the stateful voice and media terminal.",
      "WiCi One owns inference, persisted tasks, and the public control surface.",
      "Exact speaker SDK methods, routes, audio behavior, and managed device requirements need repository-backed validation.",
    ],
    release: [
      "Publish registration, heartbeat, reconnect, capability, and stable device-identity contracts.",
      "Verify volume, playback, Bluetooth, timer, memo, and voice-turn examples.",
      "Define privacy, retention, pause, inspection, and deletion controls for Audio Memory.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "speaker-responsibilities",
        title: "Keep device and Box responsibilities clear",
        blocks: [
          {
            type: "table",
            columns: ["Area", "LX06 responsibility", "WiCi One responsibility"],
            rows: [
              ["Voice input", "Wake, microphone capture, and local endpointing", "ASR, model inference, and response generation"],
              ["Audio output", "PCM or URL playback and interruption policy", "Reply audio and playback requests"],
              ["Device control", "Volume, presence, Bluetooth, and current state", "Authoritative public state and commands"],
              ["Tasks", "Physical notification and playback", "Persistent timer and memo records"],
            ],
          },
          {
            type: "note",
            title: "MANAGED DEVICE",
            text: "Application developers should not need to deploy Box services or configure low-level speaker audio devices manually.",
          },
        ],
      },
      {
        id: "speaker-flow",
        title: "Build from a verified speaker",
        blocks: [
          {
            type: "list",
            items: [
              "List registered speakers and select a stable device ID.",
              "Confirm online state and advertised capabilities.",
              "Read current volume and playback state before changing them.",
              "Test one volume change and read the state back.",
              "Test URL or PCM playback with observable completion and error behavior.",
              "Add voice Q&A only after the base speaker control path works.",
            ],
          },
          {
            type: "note",
            title: "AUDIO MEMORY IS SEPARATE",
            text: "Always-on capture must be opt-in, visible, pausable, inspectable, and clearable. Do not treat it as a default speaker feature.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Spatial Reframe",
        route: "/use-wici/spatial-reframe",
        description: "Continue to another complete WiCi One capability.",
      },
      {
        label: "Buzz Q&A",
        route: "/use-wici/buzz-q-and-a",
        description: "Review the shared text and voice interaction pipeline.",
      },
      {
        label: "SDK reference",
        route: "/reference/sdk",
        description: "Check speaker, voice, timer, and memo methods.",
      },
      {
        label: "API reference",
        route: "/reference/api",
        description: "Check speaker control, playback, and Q&A routes.",
      },
    ],
  }),
  previewPage({
    groupId: "use-wici",
    slug: "spatial-reframe",
    label: "Spatial Reframe",
    description: "Turn one photo into a progressively delivered spatial asset and render the result on the client.",
    prerequisites: [
      "A source photo selected or captured by the client",
      "The Spatial capability reported ready",
      "A client viewer that can consume the published result format",
    ],
    current: [
      "The reference design uses WiCi One 3D Album as the product example.",
      "The current pipeline contains optional refinement and fill before spatial ingest and progressive rendering.",
      "A public SDK should hide internal service ports and stage names behind one job lifecycle.",
    ],
    release: [
      "Publish the supported input, output, progress, cancellation, retry, and cleanup contracts.",
      "Define which pipeline stages are optional and how failures are surfaced.",
      "Validate progressive rendering against a released client and runtime.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "spatial-pipeline",
        title: "Follow the spatial pipeline",
        blocks: [
          {
            type: "table",
            columns: ["Stage", "Purpose", "Application responsibility"],
            rows: [
              ["Source", "Capture or import one photo", "Own permissions and source selection"],
              ["Refine", "Optionally improve the source image", "Expose the option without depending on internal service names"],
              ["Fill", "Optionally extend missing image regions", "Show progress and allow cancellation"],
              ["Ingest", "Create the spatial asset", "Preserve the returned job and asset identity"],
              ["Stream", "Deliver progressive result data", "Append chunks and render partial progress"],
            ],
          },
          {
            type: "code",
            language: "Text",
            title: "Spatial flow",
            code: `Source photo
     ↓
Optional refine
     ↓
Optional fill
     ↓
Spatial ingest
     ↓
Progressive client viewer`,
          },
        ],
      },
      {
        id: "spatial-boundary",
        title: "Expose one public job",
        blocks: [
          {
            type: "paragraph",
            text: "The application should create one spatial job, observe progress, receive a result, and consume a stream. Internal orchestration and service topology should remain behind that contract.",
          },
          {
            type: "list",
            items: [
              "Validate the source before starting a job.",
              "Keep progress and cancellation visible.",
              "Resume or fail explicitly after a connection interruption.",
              "Render progressive output without waiting for the final asset.",
              "Release temporary uploads and incomplete jobs safely.",
            ],
          },
          {
            type: "note",
            title: "CURRENT VERSUS PUBLIC CONTRACT",
            text: "Current design material names individual pipeline services. A public guide should depend on job concepts, not private ports or service names.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Connect a robot",
        route: "/use-wici/connect-a-robot",
        description: "Apply nearby visual compute to a robotics scenario.",
      },
      {
        label: "SDK reference",
        route: "/reference/sdk",
        description: "Check proposed spatial job and progressive stream contracts.",
      },
      {
        label: "API reference",
        route: "/reference/api",
        description: "Check upload, progress, result, and stream behavior.",
      },
      {
        label: "Error codes",
        route: "/reference/error-codes",
        description: "Handle validation, stage, stream, and cancellation failures.",
      },
    ],
  }),
  previewPage({
    groupId: "use-wici",
    slug: "connect-a-robot",
    label: "Connect a robot",
    description: "Use WiCi One as nearby AI compute for a robot while keeping control, timing, and safety boundaries explicit.",
    prerequisites: [
      "Robot and WiCi One connected through a supported network",
      "A verified vision, language, or control workload",
      "A defined failure-safe path that does not depend on Preview behavior",
    ],
    current: [
      "The design reserves a driver layer for robotics and custom GPU workloads.",
      "Device events are intended to report disconnect and degraded-network conditions.",
      "No deterministic timing or safety guarantee is currently documented.",
    ],
    release: [
      "Publish supported ROS 2 distributions, message types, transports, and QoS behavior.",
      "Define timing, reconnect, shutdown, and failure-safe responsibilities.",
      "Validate the integration on named robot and accelerator configurations.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "robot-path",
        title: "Build the robot path",
        blocks: [
          {
            type: "list",
            items: [
              "Connect the robot and WiCi One through the supported network.",
              "Choose ROS 2, API or SDK, or the lower-level Driver boundary.",
              "Start a verified vision-language or task-specific model.",
              "Send camera, sensor, or structured input.",
              "Validate the structured response before it reaches control logic.",
            ],
          },
          {
            type: "code",
            language: "Text",
            title: "Example architecture",
            code: `Robot sensors
     ↓
Application or ROS 2 node
     ↓
WiCi One
     ↓
AI workload
     ↓
Validated structured response`,
          },
          {
            type: "table",
            columns: ["Path", "Use it when", "Contract to verify"],
            rows: [
              ["ROS 2", "The robot already communicates through ROS 2 nodes and QoS", "Distribution, middleware, messages, QoS, and launch behavior"],
              ["WiCi Driver", "The workload needs a validated GPU-shaped runtime", "Host, framework, ABI, memory, and synchronization compatibility"],
              ["API or SDK", "The robot needs a higher-level inference capability", "Request, streaming, cancellation, and device-session behavior"],
            ],
          },
        ],
      },
      {
        id: "robot-safety",
        title: "Keep safety outside the preview contract",
        blocks: [
          {
            type: "list",
            items: [
              "Keep motion safety and emergency-stop behavior on a verified control path.",
              "Define behavior for disconnect, timeout, stale output, and shutdown.",
              "Measure end-to-end latency with the actual robot, network, model, and workload.",
              "Validate deterministic requirements independently from average inference performance.",
            ],
          },
          {
            type: "note",
            title: "NO SAFETY GUARANTEE",
            text: "The current documentation describes proposed integration surfaces. It does not provide deterministic timing, functional-safety, or failure-safe guarantees.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Run models larger than GPU memory",
        route: "/use-wici/run-large-models",
        description: "Understand the memory tiers behind advanced workloads.",
      },
      {
        label: "ROS 2 integration",
        route: "/build-with-wici/ros-2",
        description: "Review the proposed ROS 2 development surface.",
      },
      {
        label: "Driver compatibility",
        route: "/reference/driver-compatibility",
        description: "Check the exact host, framework, toolchain, and runtime combination.",
      },
      {
        label: "SDK reference",
        route: "/reference/sdk",
        description: "Check device, session, event, and cleanup contracts.",
      },
    ],
  }),
  previewPage({
    groupId: "use-wici",
    slug: "run-large-models",
    label: "Run models larger than GPU memory",
    description: "Understand how a WiCi workload may use storage, host memory, and GPU memory without treating model presence as runtime readiness.",
    prerequisites: [
      "A supported model with published resource requirements",
      "Enough device storage for the model artifact",
      "A runtime that explicitly supports the required memory path",
    ],
    current: [
      "The design distinguishes model artifacts on storage from models resident in GPU memory.",
      "Pin and unpin controls are proposed for residency intent.",
      "Streaming, partial loading, eviction, warmup, and scheduling guarantees are not yet specified.",
    ],
    release: [
      "Publish the memory-tier state machine, progress, cancellation, and eviction behavior.",
      "Document storage, host-memory, GPU-memory, bandwidth, and model-format constraints.",
      "Benchmark cold, warm, concurrent, and memory-pressure paths.",
    ],
    showDesignSections: false,
    sections: [
      {
        id: "memory-model",
        title: "Use the right mental model",
        blocks: [
          {
            type: "table",
            columns: ["Tier", "Role", "User-visible question"],
            rows: [
              ["Device storage", "Keeps the model artifact", "Is the complete artifact present and valid?"],
              ["Host memory", "May stage active model data", "How much is staged and what is the transfer cost?"],
              ["GPU memory", "Holds data required for current execution", "Is the model ready for this request?"],
              ["Runtime scheduler", "Coordinates loading, eviction, queueing, and compute", "What state, progress, and delay are reported?"],
            ],
          },
          {
            type: "note",
            title: "CAPABILITY MUST BE EXPLICIT",
            text: "A model larger than GPU memory is not automatically supported. The exact model, format, runtime, workload, and memory strategy need validation.",
          },
        ],
      },
      {
        id: "large-model-flow",
        title: "Validate the complete execution path",
        blocks: [
          {
            type: "list",
            items: [
              "Confirm the model appears in the supported catalog.",
              "Check artifact size, integrity, and available storage.",
              "Verify that the runtime supports the model's required memory strategy.",
              "Observe preparation and warmup progress before sending a request.",
              "Measure cold, warm, and concurrent behavior separately.",
              "Handle eviction, cancellation, insufficient capacity, and interrupted transfer explicitly.",
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Run and manage models",
        route: "/get-started/run-and-manage-models",
        description: "Return to the model preparation and lifecycle flow.",
      },
      {
        label: "Model streaming",
        route: "/features/model-streaming",
        description: "Review the proposed storage-to-runtime behavior.",
      },
      {
        label: "Performance",
        route: "/learn/performance",
        description: "Separate model loading, queueing, transfer, and compute costs.",
      },
      {
        label: "Configuration reference",
        route: "/reference/configuration",
        description: "Check model, storage, and runtime configuration domains.",
      },
    ],
  }),
];

const buildPages: DocPage[] = [
  previewPage({
    groupId: "build-with-wici",
    slug: "openai-compatible-api",
    label: "OpenAI-compatible API",
    description: "Reuse familiar OpenAI request shapes while discovering WiCi-specific endpoint and access settings.",
    current: [
      "The design proposes chat completions, embeddings, audio transcription, speech, and model listing.",
      "A WiCi health endpoint and device extension are also proposed.",
      "The repository contains conflicting endpoint assumptions, so no fixed host or port is published here.",
    ],
    release: [
      "Publish the canonical base URL, endpoint set, schemas, authentication, and error semantics.",
      "Define compatibility differences, streaming events, limits, and unsupported fields.",
      "Run conformance tests against supported OpenAI client versions.",
    ],
    sections: [
      {
        id: "request-shape",
        title: "Request shape",
        blocks: [
          {
            type: "code",
            language: "Python",
            title: "Proposed compatibility pattern",
            code: `from openai import OpenAI

client = OpenAI(
    base_url="<reported-by-wici>",
    api_key="<api-key>",
)

models = client.models.list()`,
          },
        ],
      },
    ],
  }),
  previewPage({
    groupId: "build-with-wici",
    slug: "python-sdk",
    label: "Python SDK",
    description: "Use the proposed Python layers for familiar generation, device sessions, pipelines, and collections.",
    current: [
      "The thin layer mirrors familiar OpenAI client and module-level generation patterns.",
      "The core layer introduces discovery, device handles, sessions, metrics, and latency budgets.",
      "GPU primitives, pipelines, and multimodal collections remain proposed interfaces.",
    ],
    release: [
      "Publish the package name, supported Python versions, typed signatures, and exception hierarchy.",
      "Define thread, process, async, cancellation, retry, and cleanup semantics.",
      "Test all examples against a released SDK and runtime pair.",
    ],
  }),
  previewPage({
    groupId: "build-with-wici",
    slug: "javascript-sdk",
    label: "JavaScript SDK",
    description: "Reserve a documented JavaScript integration surface without inventing a package or API that is absent from the repository.",
    current: [
      "No JavaScript SDK package, constructor, type surface, or runtime support statement is defined.",
      "The OpenAI-compatible HTTP interface is the only currently described language-neutral path.",
      "Browser credential and cross-origin behavior are unspecified.",
    ],
    release: [
      "Publish package identity, module formats, supported runtimes, and TypeScript declarations.",
      "Define browser, Node.js, streaming, abort, retry, and credential behavior.",
      "Add tested examples for each supported runtime.",
    ],
  }),
  previewPage({
    groupId: "build-with-wici",
    slug: "wici-driver",
    label: "WiCi Driver",
    description: "Expose lower-level GPU access for workloads that cannot use the API or SDK layers.",
    current: [
      "The design includes remote functions, explicit memory handles, and a WiCi device concept for PyTorch.",
      "The driver is intended for custom compute and robotics workloads.",
      "Installation, ABI, kernel, and compatibility guarantees are not published.",
    ],
    release: [
      "Publish the driver architecture, install procedure, ABI policy, and supported host stacks.",
      "Define memory ownership, synchronization, error recovery, and isolation.",
      "Verify a compatibility matrix across supported operating systems and GPU toolchains.",
    ],
  }),
  previewPage({
    groupId: "build-with-wici",
    slug: "ros-2",
    label: "ROS 2",
    description: "Integrate WiCi compute into a ROS 2 graph while making network and failure boundaries explicit.",
    current: [
      "ROS 2 integration is listed as a planned driver-layer guide.",
      "No package, node, topic, service, action, or launch-file contract is defined.",
      "Deterministic GPU access is a design goal, not a published guarantee.",
    ],
    release: [
      "Name supported ROS 2 distributions, middleware implementations, and deployment targets.",
      "Publish node interfaces, QoS profiles, timestamp handling, and shutdown behavior.",
      "Validate latency and reconnect behavior using representative robot workloads.",
    ],
  }),
];

const featurePages: DocPage[] = [
  previewPage({
    groupId: "features",
    slug: "device-discovery",
    label: "Device discovery",
    description: "Find WiCi devices on the local network and obtain a stable handle for later operations.",
    current: [
      "The proposed SDK exposes LAN discovery and device lookup.",
      "Discovery results are intended to expose latency-relevant information.",
      "Protocol, cache, timeout, and identity details are not defined.",
    ],
    release: [
      "Specify discovery transport, network scope, identity, timeout, and cache behavior.",
      "Document firewall, VLAN, multicast, and manual-address alternatives.",
      "Test discovery and rediscovery across supported network topologies.",
    ],
  }),
  previewPage({
    groupId: "features",
    slug: "model-streaming",
    label: "Model streaming",
    description: "Describe on-demand model movement between device storage and GPU memory without overstating residency guarantees.",
    current: [
      "The design distinguishes model artifacts on storage from models resident in VRAM.",
      "Pin and unpin controls are proposed for residency intent.",
      "Transfer scheduling, partial loading, eviction, and warmup behavior are unspecified.",
    ],
    release: [
      "Define the streaming state machine, eviction policy, progress reporting, and cancellation.",
      "Publish storage, memory, bandwidth, and model-format constraints.",
      "Benchmark cold, warm, and memory-pressure paths.",
    ],
  }),
  previewPage({
    groupId: "features",
    slug: "workload-scheduling",
    label: "Workload scheduling",
    description: "Coordinate sessions and pipeline stages while exposing queue and latency behavior.",
    current: [
      "The proposed session accepts tenant, priority, and latency-budget inputs.",
      "Exact priority tiers, fairness, preemption, and isolation guarantees are not final.",
      "Profiling is intended to separate queue time from compute time.",
    ],
    release: [
      "Publish the scheduling model, admission rules, priorities, fairness, and cancellation.",
      "Define overload and latency-budget exceed behavior.",
      "Validate multi-tenant workloads and starvation protection.",
    ],
  }),
  previewPage({
    groupId: "features",
    slug: "remote-gpu-access",
    label: "Remote GPU access",
    description: "Use a WiCi device for GPU work while preserving explicit network transfer and resource ownership.",
    current: [
      "The design proposes device sessions, explicit memory handles, remote functions, and a wici:0 device.",
      "The intended mental model resembles local CUDA without hiding network cost.",
      "PyTorch registration and arbitrary compute remain proposed interfaces.",
    ],
    release: [
      "Define supported operations, serialization, memory ownership, synchronization, and cleanup.",
      "Publish framework and driver compatibility.",
      "Test disconnect, timeout, process exit, and resource-leak recovery.",
    ],
  }),
  previewPage({
    groupId: "features",
    slug: "model-management",
    label: "Model management",
    description: "Track model identity, artifacts, versions, storage state, and runtime availability.",
    current: [
      "The proposed CLI covers pull, list, pin, unpin, and remove operations.",
      "The proposed API includes model listing.",
      "Model manifests, trust, versioning, and update policy are not defined.",
    ],
    release: [
      "Publish model identifiers, manifests, integrity checks, versioning, and license metadata.",
      "Define download resume, update, rollback, removal, and in-use behavior.",
      "Verify storage and runtime state remain consistent after failures.",
    ],
  }),
  previewPage({
    groupId: "features",
    slug: "security-and-access-control",
    label: "Security and access control",
    description: "Describe trust, credentials, authorization, isolation, and network boundaries for WiCi workloads.",
    current: [
      "The design references authentication, tenant-scoped sessions, and tenant-scoped collections.",
      "No public threat model, role model, scope list, or isolation guarantee is available.",
      "Local, LAN, and remote trust boundaries require definition.",
    ],
    release: [
      "Publish a threat model, identity model, roles, scopes, audit events, and secret lifecycle.",
      "Define transport protection, device trust, tenant isolation, and secure reset.",
      "Complete security review and document supported deployment assumptions.",
    ],
  }),
];

const configurationPages: DocPage[] = [
  previewPage({
    groupId: "configuration",
    slug: "device",
    label: "Device",
    description: "Configure stable device identity, selection, ownership, and client-visible metadata.",
    current: [
      "The proposed SDK exposes discovery and lookup by device identifier.",
      "No configuration keys, file locations, defaults, or mutability rules are published.",
      "Device naming and ownership workflows are unspecified.",
    ],
    release: [
      "Publish the device schema, defaults, validation, persistence, and reset behavior.",
      "Define naming, ownership transfer, and immutable hardware identity.",
      "Verify configuration migration across firmware releases.",
    ],
  }),
  previewPage({
    groupId: "configuration",
    slug: "network",
    label: "Network",
    description: "Configure connectivity while preserving explicit LAN discovery and service reachability requirements.",
    current: [
      "WiCi is designed around a GPU device reachable on the local network.",
      "Discovery, pairing, endpoint reachability, and degraded-link events are proposed.",
      "Ports, protocols, DNS, proxy, VLAN, and firewall requirements are not canonical.",
    ],
    release: [
      "Publish ports, protocols, discovery scope, DNS behavior, and firewall rules.",
      "Define static addressing, proxy, VLAN, roaming, and offline behavior.",
      "Test supported network topologies and degraded connectivity.",
    ],
  }),
  previewPage({
    groupId: "configuration",
    slug: "models",
    label: "Models",
    description: "Configure model selection and runtime behavior only after model identifiers and defaults are verified.",
    current: [
      "The design uses a model field in API requests and session creation.",
      "No canonical model catalog, aliases, parameter defaults, or compatibility rules are available.",
      "Model storage and VRAM residency are separate concerns.",
    ],
    release: [
      "Publish the model schema, identifiers, defaults, aliases, and capability metadata.",
      "Define parameter validation, fallback, update, and deprecation behavior.",
      "Test each documented model configuration.",
    ],
  }),
  previewPage({
    groupId: "configuration",
    slug: "storage",
    label: "Storage",
    description: "Configure capacity and cleanup for model artifacts and device-owned collection indexes.",
    current: [
      "The design places model artifacts and SDK collection indexes on device storage.",
      "Local RAG source files and indexes remain on the client in the described architecture.",
      "No quota, path, encryption, eviction, or backup setting is published.",
    ],
    release: [
      "Publish storage locations, quotas, reservation, eviction, encryption, and cleanup.",
      "Define backup, restore, factory reset, and data-remanence behavior.",
      "Test full-disk and corrupted-artifact recovery.",
    ],
  }),
  previewPage({
    groupId: "configuration",
    slug: "runtime",
    label: "Runtime",
    description: "Configure sessions, scheduling, concurrency, and latency policies using documented defaults.",
    current: [
      "The proposed session accepts model, tenant, priority, and latency-budget inputs.",
      "Pipeline deployment is intended to keep stages resident on a selected device.",
      "No runtime configuration schema or default values are published.",
    ],
    release: [
      "Publish concurrency, timeout, queue, priority, prefetch, and memory settings.",
      "Define restart requirements, dynamic updates, and invalid-value handling.",
      "Benchmark and test every documented default.",
    ],
  }),
  previewPage({
    groupId: "configuration",
    slug: "security",
    label: "Security",
    description: "Configure credentials, transport, access scopes, tenant boundaries, and audit behavior.",
    current: [
      "Authentication and tenant concepts exist in the developer-experience proposal.",
      "No security configuration keys or defaults are defined.",
      "Secret storage and network exposure remain release-blocking contracts.",
    ],
    release: [
      "Publish secure defaults, key rotation, transport settings, scopes, and audit configuration.",
      "Define which settings require restart or physical confirmation.",
      "Validate hardening guidance through security review.",
    ],
  }),
  previewPage({
    groupId: "configuration",
    slug: "logging",
    label: "Logging",
    description: "Configure logs without exposing credentials, private input, or uncontrolled high-cardinality data.",
    current: [
      "A follow-style CLI log stream is part of the proposed command set.",
      "No log schema, level set, destination, retention, or redaction policy is defined.",
      "Performance metrics and logs should remain distinct observability surfaces.",
    ],
    release: [
      "Publish levels, fields, timestamps, destinations, retention, and rotation.",
      "Define redaction for credentials, prompts, model output, and tenant identifiers.",
      "Test volume limits and behavior when the logging destination is unavailable.",
    ],
  }),
];

const referencePages: DocPage[] = [
  previewPage({
    groupId: "reference",
    slug: "cli",
    label: "CLI",
    description: "Look up the proposed command family, expected output contract, and automation behavior after a task guide identifies the operation you need.",
    current: [
      "Setup concepts include init, pair, hello, ping, doctor, service status, top, and logs.",
      "Model concepts include pull, list, pin, unpin, and remove.",
      "Signatures, flags, output fields, and exit codes may change.",
    ],
    release: [
      "Publish the canonical command tree, global options, environment variables, and config precedence.",
      "Define machine-readable output, exit codes, deprecations, and shell completion.",
      "Generate reference material from the released CLI where possible.",
    ],
    sections: [
      {
        id: "task-index",
        title: "Find a command by task",
        blocks: [
          {
            type: "table",
            columns: ["Task", "Proposed command family", "Guide"],
            rows: [
              ["Set up or diagnose a device", "setup, pair, ping, doctor, service status", "Get Started and Troubleshooting"],
              ["Manage model artifacts", "model pull, list, pin, unpin, remove", "Run and manage models"],
              ["Inspect live behavior", "top and logs", "Performance and Troubleshooting"],
              ["Automate safely", "machine-readable output and exit codes", "API and SDK workflows"],
            ],
          },
        ],
      },
      {
        id: "proposed-commands",
        title: "Review the proposed command index",
        blocks: [
          {
            type: "code",
            title: "Illustrative command index",
            code: `wici init
wici pair
wici hello
wici ping <device>
wici doctor
wici serve --status
wici top
wici logs --follow
wici models <command>`,
          },
          {
            type: "note",
            title: "NAMES ARE NOT CANONICAL",
            text: "Draft content uses setup versus init and model versus models. The released command tree must resolve these conflicts.",
          },
        ],
      },
      {
        id: "cli-contract",
        title: "Require a stable automation contract",
        blocks: [
          {
            type: "list",
            items: [
              "Every command needs a synopsis, arguments, options, examples, and side effects.",
              "Human-readable and machine-readable output must be distinguishable.",
              "Exit codes must map to stable error guidance.",
              "Configuration and environment-variable precedence must be explicit.",
              "Sensitive values must be redacted from output and logs.",
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Run and manage models",
        route: "/get-started/run-and-manage-models",
        description: "Apply model lifecycle commands before opening a Playbook.",
      },
      {
        label: "Run models larger than GPU memory",
        route: "/use-wici/run-large-models",
        description: "Use status and lifecycle output for an advanced model path.",
      },
      {
        label: "Troubleshooting",
        route: "/resources/troubleshooting",
        description: "Use diagnostics in a symptom-led recovery flow.",
      },
      {
        label: "Error codes",
        route: "/reference/error-codes",
        description: "Interpret exit status and recovery guidance.",
      },
    ],
  }),
  previewPage({
    groupId: "reference",
    slug: "api",
    label: "API",
    description: "Look up the proposed HTTP contract for model discovery, requests, health, devices, streaming, authentication, and errors.",
    current: [
      "Proposed OpenAI-compatible families cover chat, embeddings, audio, speech, and models.",
      "Proposed WiCi extensions cover devices and health.",
      "Hosts, ports, schemas, limits, and exact compatibility are unresolved.",
    ],
    release: [
      "Publish an authoritative machine-readable API schema.",
      "Define authentication, versioning, pagination, streaming, idempotency, limits, and errors.",
      "Validate examples and client compatibility in CI.",
    ],
    sections: [
      {
        id: "api-task-index",
        title: "Find an API surface by task",
        blocks: [
          {
            type: "table",
            columns: ["Task", "Proposed surface", "Use WiCi guide"],
            rows: [
              ["Select a model", "Model listing and canonical identifiers", "Get Started: Run and manage models"],
              ["Connect an existing client", "Chat completion compatibility", "Run a coding agent"],
              ["Build text or voice Q&A", "HTTP request and realtime voice surfaces", "Buzz Q&A"],
              ["Control a speaker", "Device state, playback, Bluetooth, timers, and memos", "Speaker control"],
              ["Run a spatial job", "Upload, progress, result, and progressive stream", "Spatial Reframe"],
              ["Diagnose a request", "Stable error body and request identifier", "Error codes"],
            ],
          },
        ],
      },
      {
        id: "api-contract",
        title: "Check the full request contract",
        blocks: [
          {
            type: "list",
            items: [
              "Discover the base URL from the verified runtime.",
              "Use only the published authentication format and scope.",
              "Send a canonical model ID and a schema-valid request body.",
              "Handle status, streaming events, cancellation, limits, and errors explicitly.",
              "Record request identifiers without logging credentials or private input.",
            ],
          },
          {
            type: "note",
            title: "COMPATIBILITY HAS LIMITS",
            text: "OpenAI-compatible shapes do not imply support for every endpoint, field, client version, streaming event, or tool-calling behavior.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Run a coding agent",
        route: "/use-wici/run-a-coding-agent",
        description: "Apply the model, authentication, and streaming contract.",
      },
      {
        label: "Build a private AI assistant",
        route: "/use-wici/build-a-private-ai-assistant",
        description: "Apply the request contract in a complete client application.",
      },
      {
        label: "Buzz Q&A",
        route: "/use-wici/buzz-q-and-a",
        description: "Apply text, voice, event, and audio behavior.",
      },
      {
        label: "Speaker control",
        route: "/use-wici/speaker-control",
        description: "Apply device-control and playback routes.",
      },
    ],
  }),
  previewPage({
    groupId: "reference",
    slug: "sdk",
    label: "SDK",
    description: "Look up proposed SDK responsibilities for generation, device selection, sessions, metrics, pipelines, and collections.",
    current: [
      "The Python design contains thin, core, GPU primitive, pipeline, and multimodal RAG layers.",
      "All public signatures in the repository are marked as design proposals.",
      "A JavaScript SDK surface is not present.",
    ],
    release: [
      "Generate reference pages from released type information and docstrings.",
      "Publish lifecycle, exceptions, async behavior, version compatibility, and deprecations.",
      "Keep language-specific examples executable.",
    ],
    sections: [
      {
        id: "sdk-layer-index",
        title: "Choose the narrowest SDK layer",
        blocks: [
          {
            type: "table",
            columns: ["Layer", "Responsibility", "Related task"],
            rows: [
              ["Thin generation", "Familiar request and response patterns", "Run a coding agent or build an assistant"],
              ["Core device and session", "Discovery, typed handles, sessions, metrics, and latency budgets", "Speaker control"],
              ["GPU primitives", "Explicit memory and remote compute concepts", "Connect a robot"],
              ["Pipelines", "Keep related stages on a selected device", "Spatial Reframe"],
              ["Collections", "Index and retrieve multimodal content", "Private knowledge applications"],
            ],
          },
        ],
      },
      {
        id: "sdk-contract",
        title: "Verify lifecycle behavior",
        blocks: [
          {
            type: "list",
            items: [
              "Confirm package identity, language versions, and typed signatures.",
              "Define sync, async, streaming, cancellation, retry, and timeout behavior.",
              "Acquire and release device handles and sessions explicitly.",
              "Preserve the original API or runtime error context.",
              "Keep every language example executable against a released SDK and runtime pair.",
            ],
          },
          {
            type: "note",
            title: "JAVASCRIPT SURFACE IS MISSING",
            text: "The current repository does not define a JavaScript package, constructor, or type surface. Do not infer one from the Python proposal.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Buzz Q&A",
        route: "/use-wici/buzz-q-and-a",
        description: "Apply text, voice, audio, and connection lifecycle helpers.",
      },
      {
        label: "Speaker control",
        route: "/use-wici/speaker-control",
        description: "Apply speaker, playback, timer, and memo helpers.",
      },
      {
        label: "Spatial Reframe",
        route: "/use-wici/spatial-reframe",
        description: "Apply the proposed spatial job and stream lifecycle.",
      },
      {
        label: "Connect a robot",
        route: "/use-wici/connect-a-robot",
        description: "Choose between SDK and lower-level driver integration.",
      },
    ],
  }),
  previewPage({
    groupId: "reference",
    slug: "configuration",
    label: "Configuration",
    description: "Look up the proposed device, network, model, storage, runtime, security, and logging configuration domains.",
    current: [
      "The target information architecture defines seven configuration domains.",
      "No authoritative keys, types, defaults, file paths, or precedence rules exist in the repository.",
      "Configuration reference must follow the runtime schema rather than invent it.",
    ],
    release: [
      "Publish a versioned configuration schema with defaults and validation rules.",
      "Document file, environment, CLI, and API precedence.",
      "Generate examples and reference tables from that schema.",
    ],
    sections: [
      {
        id: "configuration-task-index",
        title: "Find settings by task",
        blocks: [
          {
            type: "table",
            columns: ["Domain", "Controls", "Related guide"],
            rows: [
              ["Device", "Identity, ownership, selection, and client-visible metadata", "Speaker control"],
              ["Network", "Discovery, reachability, ports, DNS, proxy, VLAN, and firewall behavior", "Coding agent, assistant, and Q&A"],
              ["Models", "Selection, aliases, defaults, and capability metadata", "Get Started: Run and manage models"],
              ["Storage", "Capacity, quotas, eviction, cleanup, backup, and reset", "Run models larger than GPU memory"],
              ["Runtime", "Sessions, concurrency, queues, latency, and memory policy", "Q&A, Spatial Reframe, and robot"],
              ["Security", "Credentials, transport, scopes, tenants, and audit behavior", "All client and device Playbooks"],
              ["Logging", "Levels, fields, destinations, retention, rotation, and redaction", "Troubleshooting"],
            ],
          },
        ],
      },
      {
        id: "configuration-contract",
        title: "Require schema-backed configuration",
        blocks: [
          {
            type: "list",
            items: [
              "Publish keys, types, defaults, validation, and mutability.",
              "Define precedence across files, environment variables, CLI flags, and API input.",
              "State which changes are dynamic and which require restart.",
              "Document migration, rollback, reset, and secret-handling behavior.",
            ],
          },
          {
            type: "note",
            title: "NO KEYS ARE CANONICAL",
            text: "Configuration examples must be generated from an authoritative runtime schema when one becomes available.",
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Run and manage models",
        route: "/get-started/run-and-manage-models",
        description: "Apply model and runtime settings before a Playbook.",
      },
      {
        label: "Run a coding agent",
        route: "/use-wici/run-a-coding-agent",
        description: "Apply endpoint, credential, model, and context settings.",
      },
      {
        label: "Speaker control",
        route: "/use-wici/speaker-control",
        description: "Apply device identity, network, and capability settings.",
      },
      {
        label: "Run models larger than GPU memory",
        route: "/use-wici/run-large-models",
        description: "Apply model, storage, and runtime settings.",
      },
    ],
  }),
  previewPage({
    groupId: "reference",
    slug: "error-codes",
    label: "Error codes",
    description: "Look up stable failure identifiers, retry guidance, and safe recovery after a task guide identifies the failing layer.",
    current: [
      "The design groups errors into HTTP, wireless and scheduling, and pipeline and RAG families.",
      "Public identifiers, status mappings, retry guidance, and recovery behavior are not defined.",
      "Diagnostics must distinguish client, network, device, model, and workload failures.",
    ],
    release: [
      "Publish stable codes, messages, HTTP mappings, retryability, and remediation.",
      "Define nested causes, request identifiers, and redaction behavior.",
      "Test every documented error path and recovery instruction.",
    ],
    sections: [
      {
        id: "failure-layers",
        title: "Locate the failing layer first",
        blocks: [
          {
            type: "table",
            columns: ["Layer", "Example signal", "Return to task"],
            rows: [
              ["Client", "Invalid input, unsupported feature, or cancellation", "Coding agent or private assistant"],
              ["Network", "Discovery, reachability, timeout, or degraded link", "Buzz Q&A or Speaker control"],
              ["Access", "Missing, expired, or insufficient credential", "The active Playbook"],
              ["Model", "Unknown ID, not ready, load failure, or incompatible capability", "Get Started: Run and manage models"],
              ["Capacity", "Storage, memory, queue, or scheduling pressure", "Run models larger than GPU memory"],
              ["Workload", "Driver, pipeline, or application compatibility failure", "Spatial Reframe or Connect a robot"],
            ],
          },
        ],
      },
      {
        id: "error-contract",
        title: "Require actionable error fields",
        blocks: [
          {
            type: "table",
            columns: ["Field", "Purpose"],
            rows: [
              ["code", "Stable identifier used by clients and support guidance"],
              ["message", "Safe human-readable summary"],
              ["retryable", "Whether the same operation can be retried without changing input"],
              ["request ID", "Correlation across client, API, runtime, metrics, and logs"],
              ["cause or details", "Structured context that does not expose credentials or private data"],
            ],
          },
          {
            type: "list",
            items: [
              "Do not retry validation, authentication, or unsupported-operation failures blindly.",
              "Use bounded retry and backoff only when the contract marks a failure retryable.",
              "Preserve the original code and request identifier during escalation.",
              "Follow remediation from the task guide before moving to lower-level diagnostics.",
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Buzz Q&A",
        route: "/use-wici/buzz-q-and-a",
        description: "Return to the text or voice turn that failed.",
      },
      {
        label: "Run and manage models",
        route: "/get-started/run-and-manage-models",
        description: "Recover from model identity and lifecycle failures.",
      },
      {
        label: "Run a coding agent",
        route: "/use-wici/run-a-coding-agent",
        description: "Recover from client, access, streaming, and capability failures.",
      },
      {
        label: "Troubleshooting",
        route: "/resources/troubleshooting",
        description: "Follow symptom-to-check recovery guidance.",
      },
    ],
  }),
  previewPage({
    groupId: "reference",
    slug: "driver-compatibility",
    label: "Driver compatibility",
    description: "Verify an exact host, framework, GPU toolchain, workload, and WiCi runtime combination before choosing the driver path.",
    current: [
      "The proposed driver supports custom GPU and robotics workloads.",
      "The repository does not contain a verified compatibility matrix.",
      "No ABI or release-support policy is defined.",
    ],
    release: [
      "Publish tested operating systems, architectures, frameworks, toolchains, and runtime versions.",
      "Define support windows, known limitations, and upgrade order.",
      "Link every matrix entry to repeatable validation evidence.",
    ],
    sections: [
      {
        id: "compatibility-decision",
        title: "Validate the complete workload combination",
        blocks: [
          {
            type: "table",
            columns: ["Dimension", "Evidence required"],
            rows: [
              ["Host", "Operating system, architecture, kernel, and client-driver version"],
              ["Framework", "Framework, runtime, and dependent library versions"],
              ["Toolchain", "CUDA, GPU library, compiler, or ROS 2 distribution"],
              ["WiCi", "Device hardware, firmware, runtime, and driver versions"],
              ["Workload", "Named application, model, dataset, inputs, and execution path"],
              ["Network", "Topology, bandwidth, latency, reconnect, and failure conditions"],
            ],
          },
          {
            type: "note",
            title: "API FAMILY IS NOT APPLICATION SUPPORT",
            text: "A supported primitive or API family does not prove that an application works. Every support claim needs a tested workload and version matrix.",
          },
        ],
      },
      {
        id: "driver-boundaries",
        title: "Check lifecycle and failure boundaries",
        blocks: [
          {
            type: "list",
            items: [
              "Define installation, ABI, upgrade, rollback, and support windows.",
              "Verify memory ownership, synchronization, cancellation, and cleanup.",
              "Test disconnect, timeout, process exit, and resource-leak recovery.",
              "Keep safety and deterministic timing claims outside the compatibility matrix unless separately validated.",
            ],
          },
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Connect a robot",
        route: "/use-wici/connect-a-robot",
        description: "Apply compatibility evidence to a robotics integration.",
      },
      {
        label: "Spatial Reframe",
        route: "/use-wici/spatial-reframe",
        description: "Review a visual workload that uses nearby compute and streaming.",
      },
      {
        label: "WiCi Driver guide",
        route: "/build-with-wici/wici-driver",
        description: "Start from the lower-level integration path.",
      },
      {
        label: "Platform compatibility",
        route: "/resources/platform-compatibility",
        description: "Check broader client and runtime support boundaries.",
      },
    ],
  }),
];

const resourcePages: DocPage[] = [
  previewPage({
    groupId: "resources",
    slug: "troubleshooting",
    label: "Troubleshooting",
    description: "Diagnose setup failures by moving through client, network, device, model, and workload layers.",
    current: [
      "The proposed diagnostics include ping, doctor, health, metrics, profiling, and logs.",
      "Exact diagnostic output and error identifiers are not available.",
      "Troubleshooting should preserve secrets and collect only necessary evidence.",
    ],
    release: [
      "Publish symptom-to-check workflows with expected output and safe remediation.",
      "Link diagnostics to stable error codes and support bundles.",
      "Test each workflow by reproducing the documented failure.",
    ],
  }),
  previewPage({
    groupId: "resources",
    slug: "faq",
    label: "FAQ",
    description: "Answer common scope and integration questions without presenting proposed interfaces as shipped features.",
    current: [
      "The OpenAI-compatible path is intended for the smallest application migration.",
      "The SDK is intended for device, session, latency, pipeline, and collection control.",
      "Package availability, model support, and compatibility guarantees remain non-final.",
    ],
    release: [
      "Replace preview answers with links to verified product and reference documentation.",
      "Assign an owner and review date to version-sensitive answers.",
      "Remove questions that duplicate canonical reference material.",
    ],
  }),
  previewPage({
    groupId: "resources",
    slug: "supported-models",
    label: "Supported models",
    description: "Publish only models that have verified artifacts, runtime compatibility, and resource requirements.",
    current: [
      "The repository does not define a finalized supported-model matrix.",
      "API and SDK examples intentionally use a model placeholder.",
      "Storage presence and runtime support are separate states.",
    ],
    release: [
      "Publish canonical identifiers, versions, formats, capabilities, licenses, and resource requirements.",
      "Define quantization, context, modality, tool, and streaming support.",
      "Link support claims to repeatable runtime validation.",
    ],
  }),
  previewPage({
    groupId: "resources",
    slug: "platform-compatibility",
    label: "Platform compatibility",
    description: "Track supported client systems, languages, frameworks, networks, and WiCi device releases.",
    current: [
      "The project is a design preview and contains no verified platform matrix.",
      "OpenAI-compatible HTTP is the most language-neutral proposed interface.",
      "CLI, SDK, driver, and ROS 2 support require separate matrices.",
    ],
    release: [
      "Publish tested versions, support tiers, known limitations, and end-of-support dates.",
      "Separate client, runtime, firmware, driver, and integration compatibility.",
      "Automate representative compatibility checks.",
    ],
  }),
  previewPage({
    groupId: "resources",
    slug: "uninstall",
    label: "Uninstall",
    description: "Remove client tools or reset device state without silently deleting models, collections, or credentials.",
    current: [
      "Final package names and installation mechanisms are not defined.",
      "Credential, cache, model, collection, log, and device-reset locations are unspecified.",
      "Client uninstall and device data deletion must remain separate operations.",
    ],
    release: [
      "Publish uninstall commands for every supported installation method.",
      "List retained data and provide explicit opt-in cleanup and factory-reset steps.",
      "Test uninstall, reinstall, downgrade, and secure-deletion expectations.",
    ],
  }),
];

const releasePages: DocPage[] = [
  previewPage({
    groupId: "releases",
    slug: "release-notes",
    label: "Release notes",
    description: "Record user-visible changes, compatibility impact, migrations, and known issues for each WiCi release.",
    current: [
      "The repository contains no product release history.",
      "The current interface descriptions are design proposals rather than release commitments.",
      "Release notes require a versioned source of truth.",
    ],
    release: [
      "Define versioning and release ownership across runtime, firmware, CLI, SDK, and driver.",
      "Publish dates, changes, migrations, compatibility, fixes, and known issues.",
      "Link notes to immutable release artifacts.",
    ],
  }),
  previewPage({
    groupId: "releases",
    slug: "firmware-releases",
    label: "Firmware releases",
    description: "Track WiCi device firmware versions, upgrade paths, compatibility, fixes, and recovery guidance.",
    current: [
      "No firmware versions, channels, upgrade procedure, or rollback policy are documented.",
      "Firmware compatibility affects runtime and client behavior.",
      "Upgrade claims cannot be inferred from the frontend repository.",
    ],
    release: [
      "Publish version identifiers, channels, prerequisites, upgrade order, and rollback support.",
      "Document downtime, data impact, recovery, and known issues.",
      "Verify upgrade paths from every supported source version.",
    ],
  }),
  previewPage({
    groupId: "releases",
    slug: "cli-releases",
    label: "CLI releases",
    description: "Track command-line interface versions, command changes, compatibility, and installation artifacts.",
    current: [
      "The proposed CLI command set is not tied to a released package or version.",
      "No command stability or deprecation policy is available.",
      "CLI and device runtime compatibility must be explicit.",
    ],
    release: [
      "Publish package artifacts, checksums, supported platforms, and runtime compatibility.",
      "List command additions, changes, removals, migrations, and known issues.",
      "Provide signed and reproducible installation evidence.",
    ],
  }),
  previewPage({
    groupId: "releases",
    slug: "preview-features",
    label: "Preview features",
    description: "Identify experimental interfaces, their limitations, feedback channels, and removal risk.",
    current: [
      "The entire current developer portal is marked as a design preview.",
      "Python SDK layers, GPU primitives, pipelines, collections, driver, and ROS 2 are proposals.",
      "Preview status does not imply availability on a device release.",
    ],
    release: [
      "Define preview eligibility, enablement, support boundaries, telemetry, and exit criteria.",
      "Label each preview with compatible versions and known limitations.",
      "Publish promotion, breaking-change, and removal policies.",
    ],
  }),
];

const learnPages: DocPage[] = [
  previewPage({
    groupId: "learn",
    slug: "how-wici-works",
    label: "How WiCi works",
    description: "Understand the proposed split between client-owned state and GPU-heavy work executed on WiCi One.",
    current: [
      "WiCi is designed as a programmable GPU device reachable on the local network.",
      "Local RAG keeps source files, state, and indexes on the client while offloading heavy compute.",
      "SDK collection mode places the collection index on the device.",
    ],
    release: [
      "Validate data ownership, transfer, persistence, and failure behavior for each operating mode.",
      "Publish diagrams tied to released components and protocols.",
      "Document privacy and security implications of each data path.",
    ],
  }),
  previewPage({
    groupId: "learn",
    slug: "architecture",
    label: "Architecture",
    description: "Separate acquisition, access, orchestration, compute, and driver responsibilities.",
    current: [
      "The design uses layered interfaces so applications can start with HTTP and opt into deeper control.",
      "Device acquisition and access sit above orchestration, GPU primitives, and the low-level driver.",
      "The layers describe responsibility, not finalized deployment boundaries.",
    ],
    release: [
      "Map every layer to versioned services, processes, interfaces, and ownership.",
      "Document control, data, and observability paths.",
      "Validate failure isolation and compatibility boundaries.",
    ],
  }),
  previewPage({
    groupId: "learn",
    slug: "protocol",
    label: "Protocol",
    description: "Document discovery, pairing, control, data transfer, streaming, and event semantics only from an authoritative protocol specification.",
    current: [
      "The repository references LAN discovery, pairing, HTTP APIs, device events, and remote GPU transfer.",
      "No wire protocol, message schema, version negotiation, or transport security specification is present.",
      "Protocol behavior cannot be derived safely from UI examples.",
    ],
    release: [
      "Publish transports, schemas, framing, ordering, flow control, versioning, and security.",
      "Define reconnect, resume, cancellation, timeout, and compatibility behavior.",
      "Provide conformance tests and packet-level diagnostic guidance.",
    ],
  }),
  previewPage({
    groupId: "learn",
    slug: "performance",
    label: "Performance",
    description: "Reason about WiCi performance by separating network, queue, model load, compute, and transfer costs.",
    current: [
      "The proposed profiler reports network, queue, compute, and prefetch timing.",
      "Latency budgets express intent but have no published scheduling guarantee.",
      "Illustrative latency and throughput values are not benchmarks.",
    ],
    release: [
      "Publish methodology, hardware, models, inputs, network conditions, warmup, and sample counts.",
      "Report distributions rather than isolated best-case values.",
      "Separate cold start, warm inference, streaming, concurrency, and degraded-network results.",
    ],
  }),
  previewPage({
    groupId: "learn",
    slug: "research",
    label: "Research",
    description: "Collect reproducible technical work that informs WiCi architecture without turning hypotheses into product guarantees.",
    current: [
      "The repository does not include research papers, datasets, benchmarks, or experiment records.",
      "Zero-copy, remote GPU semantics, scheduling, and multimodal retrieval are design areas.",
      "Research findings and supported product behavior require separate evidence.",
    ],
    release: [
      "Publish methodology, artifacts, environment, limitations, and reproducibility instructions.",
      "Distinguish peer-reviewed results, internal experiments, and product measurements.",
      "Link conclusions to the exact software and hardware versions used.",
    ],
  }),
];

export const docGroups: DocGroup[] = [
  { id: "get-started", label: "Get Started", pages: getStartedPages },
  { id: "use-wici", label: "Use WiCi", pages: useWiciPages },
  { id: "build-with-wici", label: "Build with WiCi", pages: buildPages },
  { id: "features", label: "Features", pages: featurePages },
  { id: "configuration", label: "Configuration", pages: configurationPages },
  { id: "reference", label: "Reference", pages: referencePages },
  { id: "resources", label: "Resources", pages: resourcePages },
  { id: "releases", label: "Releases", pages: releasePages },
  { id: "learn", label: "Learn", pages: learnPages },
];

export const docPages = docGroups.flatMap((group) => group.pages);
export const defaultDocPage = getStartedPages[0];

export const getDocRoute = (page: DocPage) => `/${page.groupId}/${page.slug}`;

export const normalizeDocRoute = (hash: string) => {
  const route = hash.startsWith("#") ? hash.slice(1) : hash;
  const normalized = `/${route.split("?")[0].split("/").filter(Boolean).join("/")}`;
  return normalized === "/" ? getDocRoute(defaultDocPage) : normalized;
};

export const findDocPage = (route: string) =>
  docPages.find((page) => getDocRoute(page) === normalizeDocRoute(route));
