import {
  BookOpen,
  Box,
  Code,
  FileClock,
  Gauge,
  Lightbulb,
  MessageSquare,
  Rocket,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DocGroup, DocPage } from "@/types";

interface SidebarProps {
  groups: DocGroup[];
  activePage: DocPage;
  onNavigate: (page: DocPage) => void;
}

const groupIcons = {
  "get-started": Rocket,
  "use-wici": Box,
  "build-with-wici": Code,
  features: Gauge,
  configuration: SlidersHorizontal,
  reference: BookOpen,
  resources: Lightbulb,
  releases: FileClock,
  learn: Lightbulb,
};

export function LeftSidebar({
  groups,
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col w-[280px] bg-sidebar border-r border-sidebar-border overflow-y-auto shrink-0">
      <div className="p-6 pb-3">
        <h2 className="font-semibold text-[19px] tracking-[-0.025em] text-wici-ink">Documentation</h2>
        <p className="text-[10px] font-mono text-wici-ink-mute tracking-[0.04em] uppercase mt-0.5">Design Preview</p>
      </div>

      <nav className="flex flex-col gap-1 px-4 pb-6 flex-1">
        {groups.map((group) => {
          const Icon = groupIcons[group.id as keyof typeof groupIcons];
          const isActiveGroup = activePage.groupId === group.id;

          return (
            <div key={group.id} className="mb-2">
              <button
                onClick={() => onNavigate(group.pages[0])}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm transition-all duration-150",
                  isActiveGroup
                    ? "text-wici-accent font-semibold bg-[#eaf1fd] [box-shadow:inset_2px_0_0_#0759e6]"
                    : "text-wici-ink-mute hover:text-wici-accent hover:bg-wici-accent-soft"
                )}
              >
                {Icon && <Icon className="size-[18px] shrink-0" style={{ strokeWidth: 1.7 }} />}
                <span className="text-[11px] font-mono font-[650] tracking-[0.065em] uppercase">
                  {group.label}
                </span>
              </button>
              {isActiveGroup && (
                <div className="pl-9 flex flex-col gap-0.5 mt-1">
                  {group.pages.map((page) => {
                    const isActivePage = activePage.slug === page.slug;

                    return (
                      <button
                        key={page.slug}
                        onClick={() => onNavigate(page)}
                        className={cn(
                          "text-[13px] text-left w-full px-2 py-[5px] rounded-[5px] transition-colors leading-snug",
                          isActivePage
                            ? "text-wici-accent font-[620]"
                            : "text-[#4b515c] hover:text-wici-accent hover:bg-white/75"
                        )}
                      >
                        {page.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-4 flex gap-5">
        <button className="flex items-center gap-1.5 text-wici-ink-mute hover:text-wici-accent text-[11px] transition-colors">
          <Settings className="size-3.5" />
          Settings
        </button>
        <button className="flex items-center gap-1.5 text-wici-ink-mute hover:text-wici-accent text-[11px] transition-colors">
          <MessageSquare className="size-3.5" />
          Feedback
        </button>
      </div>
    </aside>
  );
}
