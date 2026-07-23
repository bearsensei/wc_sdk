import { cn } from "@/lib/utils";
import type { Page } from "@/types";

interface TopNavProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const navLinks: { label: string; page: Page }[] = [
  { label: "Get Started", page: "get-started" },
  { label: "Guides", page: "guides" },
  { label: "Concepts", page: "concepts" },
  { label: "API Overview", page: "reference" },
  { label: "Support", page: "support" },
];

export function TopNav({ activePage, onNavigate }: TopNavProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-saturate-[180%] backdrop-blur-[14px] border-b border-border">
      <div className="flex items-center justify-between gap-6 h-14 max-w-[1320px] mx-auto px-7">
        <div className="flex items-center gap-8">
          <button
            onClick={() => onNavigate("get-started")}
            className="font-semibold text-lg text-wici-ink tracking-tight select-none"
          >
            WiCi
          </button>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => onNavigate(link.page)}
                className={cn(
                  "text-[15px] font-medium transition-colors duration-200",
                  activePage === link.page
                    ? "text-wici-ink"
                    : "text-wici-ink-soft hover:text-wici-accent"
                )}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-3 py-1.5 border border-status-preview/30 bg-status-preview/10 text-status-preview rounded-full text-xs font-mono font-semibold">
            DESIGN PREVIEW
          </span>
        </div>
      </div>
    </header>
  );
}
