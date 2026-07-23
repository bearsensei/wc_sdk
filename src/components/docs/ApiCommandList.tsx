import { cn } from "@/lib/utils";
import type { SdkCommand, ApiStatus } from "@/data/sdkContent";

const statusBadgeClass: Record<ApiStatus, string> = {
  design: "text-status-preview border border-status-preview/30 bg-status-preview/10",
};

const statusLabel: Record<ApiStatus, string> = {
  design: "DESIGN PREVIEW",
};

interface ApiCommandListProps {
  commands: SdkCommand[];
}

export function ApiCommandList({ commands }: ApiCommandListProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {commands.map((cmd, i) => (
        <div
          key={i}
          className={cn(
            "flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 p-4 rounded-xl border bg-card transition-colors",
            cmd.highlight
              ? "border-wici-accent/30 bg-wici-accent-soft/30"
              : "border-border hover:border-wici-accent/40"
          )}
        >
          <code className="font-mono text-sm text-wici-accent shrink-0 sm:min-w-[280px]">{cmd.signature}</code>
          <p className="text-sm text-wici-ink-soft leading-relaxed flex-1">{cmd.description}</p>
          {cmd.status && (
            <span className={cn("text-xs font-mono font-semibold px-2 py-0.5 rounded shrink-0 self-start", statusBadgeClass[cmd.status])}>
              {statusLabel[cmd.status]}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export { statusBadgeClass, statusLabel };
