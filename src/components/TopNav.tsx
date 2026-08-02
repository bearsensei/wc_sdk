import { useState } from "react";
import { Moon, Search, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { defaultDocPage, docPages } from "@/data/docs";
import type { DocPage } from "@/types";

interface TopNavProps {
  onNavigate: (page: DocPage) => void;
}

const MAX_SEARCH_RESULTS = 6;

export function TopNav({ onNavigate }: TopNavProps) {
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? docPages
        .filter(
          (page) =>
            page.label.toLowerCase().includes(normalizedQuery) ||
            page.description.toLowerCase().includes(normalizedQuery),
        )
        .slice(0, MAX_SEARCH_RESULTS)
    : [];

  return (
    <header className="sticky top-0 z-50 bg-white/96 backdrop-blur-[16px] border-b border-border" style={{ minHeight: "66px" }}>
      <div className="flex items-center justify-between gap-6 h-[66px] max-w-[1320px] mx-auto px-7">
        <a
          href={`#/get-started/quickstart`}
          onClick={(e) => { e.preventDefault(); onNavigate(defaultDocPage); }}
          className="inline-flex items-center gap-2.5 select-none"
        >
          <span className="font-[760] text-[22px] leading-none tracking-[-0.04em] text-wici-accent">
            WiCi
          </span>
          <span className="font-mono text-[10px] font-[600] tracking-[0.08em] uppercase text-[#8a909b]">
            Docs
          </span>
        </a>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-wici-ink-mute" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search documentation..."
              aria-label="Search documentation"
              className="h-10 w-[242px] rounded-[6px] border border-[#cfd4dc] bg-[#f4f5f7] pl-9 pr-3 text-[14px] text-[#323842] outline-none transition-colors placeholder:text-[#626976] focus:border-wici-accent focus:bg-white"
            />
            {normalizedQuery && (
              <div className="absolute right-0 top-12 w-80 overflow-hidden rounded-[10px] border border-border bg-white shadow-[0_14px_40px_rgba(23,38,68,0.10)]">
                {results.length > 0 ? (
                  results.map((page) => (
                    <button
                      key={`${page.groupId}/${page.slug}`}
                      onClick={() => {
                        onNavigate(page);
                        setQuery("");
                      }}
                      className="block w-full border-b border-border px-4 py-3 text-left last:border-0 hover:bg-wici-bg-tint"
                    >
                      <span className="block text-sm font-medium text-wici-ink">
                        {page.label}
                      </span>
                      <span className="mt-0.5 block text-xs uppercase tracking-wide text-wici-ink-mute">
                        {page.groupId.replaceAll("-", " ")}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-3 text-sm text-wici-ink-mute">
                    No documentation found.
                  </p>
                )}
              </div>
            )}
          </div>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
            className="flex size-10 items-center justify-center rounded-[6px] border border-[#cfd4dc] text-wici-ink-mute transition-colors hover:bg-wici-bg-tint hover:text-wici-accent"
          >
            {theme === "dark" ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>
          <span className="inline-flex items-center px-3 py-1.5 border border-status-preview/40 bg-[#f1edff] text-status-preview rounded-full text-[9px] font-mono font-[750] tracking-[0.07em] uppercase">
            Design Preview
          </span>
        </div>
      </div>
    </header>
  );
}
