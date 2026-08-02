import { useEffect, useRef, useState } from "react";
import { TopNav } from "@/components/TopNav";
import { LeftSidebar } from "@/components/LeftSidebar";
import { RightTOC } from "@/components/RightTOC";
import { DocPage } from "@/components/docs/DocPage";
import {
  defaultDocPage,
  docGroups,
  findDocPage,
  getDocRoute,
} from "@/data/docs";
import type { DocPage as DocPageData } from "@/types";

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const [activePage, setActivePage] = useState<DocPageData>(
    () => findDocPage(window.location.hash) ?? defaultDocPage,
  );
  const [activeSection, setActiveSection] = useState(
    () => activePage.sections[0]?.id ?? "",
  );

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = findDocPage(window.location.hash) ?? defaultDocPage;
      setActivePage(nextPage);
      setActiveSection(nextPage.sections[0]?.id ?? "");
      mainRef.current?.scrollTo({ top: 0 });
    };

    if (!findDocPage(window.location.hash)) {
      window.history.replaceState(
        null,
        "",
        `#${getDocRoute(defaultDocPage)}`,
      );
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleNavigate = (page: DocPageData) => {
    const nextHash = `#${getDocRoute(page)}`;

    if (window.location.hash !== nextHash) {
      window.location.hash = getDocRoute(page);
      return;
    }

    setActivePage(page);
    setActiveSection(page.sections[0]?.id ?? "");
    mainRef.current?.scrollTo({ top: 0 });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TopNav onNavigate={handleNavigate} />
      <div className="flex flex-1 overflow-hidden h-[calc(100vh-66px)]">
        <LeftSidebar
          groups={docGroups}
          activePage={activePage}
          onNavigate={handleNavigate}
        />
        <main ref={mainRef} className="flex-1 overflow-y-auto">
          <div className="flex min-h-full">
            <div className="flex-1 px-[clamp(34px,4.6vw,70px)] py-[42px] pb-[90px]">
              <DocPage page={activePage} />
            </div>
            <RightTOC
              items={activePage.sections.map(({ id, title }) => ({
                id,
                label: title,
              }))}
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
