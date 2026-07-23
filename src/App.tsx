import { useState, useEffect } from "react";
import { TopNav } from "@/components/TopNav";
import { LeftSidebar } from "@/components/LeftSidebar";
import { RightTOC } from "@/components/RightTOC";
import { GetStartedPage } from "@/pages/GetStartedPage";
import { ConceptsPage } from "@/pages/ConceptsPage";
import { GuidesPage } from "@/pages/GuidesPage";
import { ReferencePage } from "@/pages/ReferencePage";
import { SupportPage } from "@/pages/SupportPage";
import type { Page } from "@/types";

const tocMap: Record<Page, { id: string; label: string }[]> = {
  "get-started": [
    { id: "quickstart", label: "Quickstart" },
    { id: "capabilities", label: "Core Capabilities" },
    { id: "when-sdk", label: "When do I need the SDK?" },
    { id: "install", label: "Install" },
    { id: "authentication", label: "Authentication" },
  ],
  concepts: [
    { id: "architecture", label: "Architecture" },
    { id: "stack", label: "5-Layer Stack" },
    { id: "how-wici-works", label: "How WiCi Works" },
    { id: "compute-model", label: "Compute Model" },
    { id: "zero-copy-pipelines", label: "Zero-Copy Pipelines" },
    { id: "tenancy-and-isolation", label: "Tenancy & Isolation" },
    { id: "latency-budget", label: "Latency Budget" },
    { id: "storage-and-residency", label: "Storage & Residency" },
    { id: "glossary", label: "Glossary" },
  ],
  guides: [
    { id: "migrate-openai", label: "Migrate from OpenAI" },
    { id: "voice-pipeline", label: "Voice Pipeline" },
    { id: "build-pipeline", label: "Build Your Own Pipeline" },
    { id: "multimodal-rag", label: "Multimodal RAG" },
    { id: "gpu-computing", label: "GPU Computing" },
    { id: "ros2-integration", label: "ROS2 Integration" },
    { id: "opencuda-driver", label: "OpenCUDA Driver" },
    { id: "weak-signal", label: "Weak Signal Handling" },
  ],
  reference: [
    { id: "cli-setup", label: "CLI Setup" },
    { id: "cli-models", label: "Model Management" },
    { id: "rest", label: "REST API" },
    { id: "sdk", label: "Python SDK" },
    { id: "sdk-thin", label: "OpenAI Python SDK" },
    { id: "sdk-core", label: "Core Layer" },
    { id: "sdk-primitives", label: "GPU Primitives" },
    { id: "sdk-pipeline", label: "Pipeline" },
    { id: "sdk-rag", label: "Multimodal RAG" },
    { id: "errors", label: "Error Codes" },
  ],
  support: [
    { id: "faq", label: "FAQ" },
    { id: "community", label: "Community" },
  ],
};

export function App() {
  const [activePage, setActivePage] = useState<Page>("get-started");
  const [activeSection, setActiveSection] = useState("quickstart");

  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  const handleNavigate = (page: Page) => {
    setActivePage(page);
    setActiveSection(tocMap[page][0]?.id ?? "");
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (activePage) {
      case "get-started": return <GetStartedPage />;
      case "concepts": return <ConceptsPage />;
      case "guides": return <GuidesPage />;
      case "reference": return <ReferencePage />;
      case "support": return <SupportPage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TopNav activePage={activePage} onNavigate={handleNavigate} />
      <div className="flex flex-1 overflow-hidden h-[calc(100vh-3.5rem)]">
        <LeftSidebar
          activePage={activePage}
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onSectionNavigate={setActiveSection}
        />
        <main className="flex-1 overflow-y-auto">
          <div className="flex min-h-full">
            <div className="flex-1 px-7 py-12 lg:px-10">
              {renderPage()}
            </div>
            <RightTOC
              items={tocMap[activePage]}
              activeId={activeSection}
              onNavigate={setActiveSection}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
