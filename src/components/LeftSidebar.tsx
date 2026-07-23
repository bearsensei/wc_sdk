import { Rocket, Lightbulb, BookOpen, Code, HeadphonesIcon, Settings, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Page } from "@/types";

interface SidebarProps {
  activePage: Page;
  activeSection?: string;
  onNavigate: (page: Page) => void;
  onSectionNavigate?: (section: string) => void;
}

const sectionNav: Record<Page, { label: string; items: { label: string; id: string }[] }> = {
  "get-started": {
    label: "Get Started",
    items: [
      { label: "Quickstart", id: "quickstart" },
      { label: "Core Capabilities", id: "capabilities" },
      { label: "When do I need the SDK?", id: "when-sdk" },
      { label: "Install", id: "install" },
      { label: "Authentication", id: "authentication" },
    ],
  },
  concepts: {
    label: "Concepts",
    items: [
      { label: "Architecture", id: "architecture" },
      { label: "5-Layer Stack", id: "stack" },
      { label: "How WiCi Works", id: "how-wici-works" },
      { label: "Compute Model", id: "compute-model" },
      { label: "Zero-Copy Pipelines", id: "zero-copy-pipelines" },
      { label: "Tenancy & Isolation", id: "tenancy-and-isolation" },
      { label: "Latency Budget", id: "latency-budget" },
      { label: "Storage & Residency", id: "storage-and-residency" },
      { label: "Glossary", id: "glossary" },
    ],
  },
  guides: {
    label: "Guides",
    items: [
      { label: "Migrate from OpenAI", id: "migrate-openai" },
      { label: "Voice Pipeline", id: "voice-pipeline" },
      { label: "Build Your Own Pipeline", id: "build-pipeline" },
      { label: "Multimodal RAG", id: "multimodal-rag" },
      { label: "GPU Computing", id: "gpu-computing" },
      { label: "ROS2 Integration", id: "ros2-integration" },
      { label: "OpenCUDA Driver", id: "opencuda-driver" },
      { label: "Weak Signal Handling", id: "weak-signal" },
    ],
  },
  reference: {
    label: "API Overview",
    items: [
      { label: "CLI Setup", id: "cli-setup" },
      { label: "Model Management", id: "cli-models" },
      { label: "REST API", id: "rest" },
      { label: "Python SDK", id: "sdk" },
      { label: "OpenAI Python SDK", id: "sdk-thin" },
      { label: "Core Layer", id: "sdk-core" },
      { label: "GPU Primitives", id: "sdk-primitives" },
      { label: "Pipeline", id: "sdk-pipeline" },
      { label: "Multimodal RAG", id: "sdk-rag" },
      { label: "Error Codes", id: "errors" },
    ],
  },
  support: {
    label: "Support",
    items: [
      { label: "FAQ", id: "faq" },
      { label: "Community", id: "community" },
    ],
  },
};

const navSections: { page: Page; icon: React.ComponentType<{ className?: string }> }[] = [
  { page: "get-started", icon: Rocket },
  { page: "guides", icon: BookOpen },
  { page: "concepts", icon: Lightbulb },
  { page: "reference", icon: Code },
  { page: "support", icon: HeadphonesIcon },
];

export function LeftSidebar({ activePage, activeSection = "quickstart", onNavigate, onSectionNavigate }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-[280px] bg-background border-r border-border overflow-y-auto shrink-0">
      <div className="p-6 pb-3">
        <h2 className="font-semibold text-lg text-wici-ink">Documentation</h2>
        <p className="text-xs font-mono text-status-preview tracking-widest mt-0.5">DESIGN PREVIEW</p>
      </div>

      <nav className="flex flex-col gap-1 px-4 pb-6 flex-1">
        {navSections.map(({ page, icon: Icon }) => {
          const section = sectionNav[page];
          const isActive = activePage === page;
          return (
            <div key={page} className="mb-2">
              <button
                onClick={() => onNavigate(page)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150",
                  isActive
                    ? "text-wici-accent font-semibold bg-wici-accent-soft"
                    : "text-wici-ink-soft hover:text-wici-ink hover:bg-wici-bg-tint"
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="text-[13px] tracking-wide">{section.label}</span>
              </button>
              {isActive && (
                <div className="pl-9 flex flex-col gap-0.5 mt-1">
                  {section.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSectionNavigate?.(item.id);
                        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={cn(
                        "text-sm text-left w-full px-2 py-1 rounded transition-colors",
                        activeSection === item.id
                          ? "text-wici-accent font-medium"
                          : "text-wici-ink-mute hover:text-wici-ink"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-border p-4 flex gap-5">
        <button className="flex items-center gap-1.5 text-wici-ink-mute hover:text-wici-ink text-sm transition-colors">
          <Settings className="size-3.5" />
          Settings
        </button>
        <button className="flex items-center gap-1.5 text-wici-ink-mute hover:text-wici-ink text-sm transition-colors">
          <MessageSquare className="size-3.5" />
          Feedback
        </button>
      </div>
    </aside>
  );
}
