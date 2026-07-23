import { cn } from "@/lib/utils";
import { guides } from "@/data/sdkContent";
import { statusBadgeClass, statusLabel } from "@/components/docs/ApiCommandList";

export function GuidesPage() {
  return (
    <div className="max-w-[800px] mx-auto">
      <header className="mb-14">
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-wici-ink mb-5">
          Guides
        </span>
        <h1 className="text-[40px] leading-[1.06] font-medium tracking-tight text-wici-ink mb-5">
          Planned <em className="not-italic text-wici-accent font-medium">integration guides</em>
        </h1>
        <p className="text-[19px] leading-relaxed text-wici-ink-soft">
          This roadmap shows the workflows the documentation will cover. Guides become actionable only after their interfaces and examples are verified.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {guides.map((guide) => (
          <div
            key={guide.id}
            id={guide.id}
            className="group border border-border rounded-xl p-6 hover:border-wici-accent/40 hover:shadow-sm transition-all bg-card"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium text-lg text-wici-ink tracking-tight">{guide.title}</h3>
                  <span className={cn("text-xs font-mono font-semibold px-2 py-0.5 rounded", statusBadgeClass[guide.status])}>
                    {statusLabel[guide.status]}
                  </span>
                </div>
                <p className="text-sm text-wici-ink-soft leading-relaxed">{guide.description}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0 mt-1">
                <span className="text-xs text-wici-ink-mute font-mono">{guide.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
