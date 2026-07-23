import { cn } from "@/lib/utils";

interface TocItem {
  label: string;
  id: string;
}

interface RightTOCProps {
  items: TocItem[];
  activeId?: string;
  onNavigate?: (id: string) => void;
}

export function RightTOC({ items, activeId, onNavigate }: RightTOCProps) {
  const handleClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate?.(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside className="hidden lg:block w-60 bg-background border-l border-border p-8 shrink-0">
      <h4 className="text-xs font-mono font-semibold tracking-widest text-wici-ink uppercase mb-4">
        On this page
      </h4>
      <nav className="flex flex-col gap-2.5 border-l border-border pl-4">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleClick(item.id, e)}
            className={cn(
              "text-sm transition-colors",
              activeId === item.id
                ? "text-wici-accent font-medium"
                : "text-wici-ink-mute hover:text-wici-ink"
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
