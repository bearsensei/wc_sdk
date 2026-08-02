import { ArrowRight, Check, Clock3 } from "lucide-react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import type { DocBlock, DocPage as DocPageData } from "@/types";

interface DocPageProps {
  page: DocPageData;
}

function DocBlockContent({ block }: { block: DocBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-[15px] leading-[1.62] text-[#3f4651] max-w-[820px]">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul className="pl-[23px] space-y-2 text-[15px] leading-[1.62] text-[#3f4651] list-disc marker:text-wici-accent">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "code":
      return (
        <CodeBlock title={block.title} lang={block.language}>
          {block.code}
        </CodeBlock>
      );
    case "note":
      return (
        <div
          className="rounded-[10px] px-4 py-3"
          style={{
            background: "var(--violet-bg, #f1edff)",
            border: "1px solid rgba(101, 54, 215, 0.18)",
          }}
        >
          <p className="text-sm leading-relaxed text-wici-ink-soft">
            <span className="font-mono font-[700] tracking-[0.07em] uppercase text-status-preview">
              {block.title ?? "DESIGN PREVIEW"}
            </span>{" "}
            {block.text}
          </p>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-[10px] border border-border">
          <table className="w-full min-w-[560px] text-[14px]">
            <thead>
              <tr className="border-b border-border bg-wici-bg-tint">
                {block.columns.map((column) => (
                  <th
                    key={column}
                    className="px-4 py-3 text-left font-[600] text-wici-ink"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr
                  key={row.join("-")}
                  className="border-b border-border bg-card last:border-0 hover:bg-wici-bg-tint/50 transition-colors"
                >
                  {row.map((cell, index) => (
                    <td
                      key={`${row[0]}-${block.columns[index]}`}
                      className="px-4 py-3 align-top leading-relaxed text-[#3f4651]"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "links":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.items.map((item) => (
            <a
              key={item.route}
              href={`#${item.route}`}
              className="group rounded-[10px] border border-border bg-card p-4 transition-colors hover:border-wici-accent"
            >
              <span className="flex items-center justify-between gap-3 text-[14px] font-[600] text-wici-ink group-hover:text-wici-accent transition-colors">
                {item.label}
                <ArrowRight className="size-4 shrink-0 text-wici-accent transition-transform group-hover:translate-x-0.5" />
              </span>
              {item.description && (
                <span className="mt-1.5 block text-[13px] leading-relaxed text-wici-ink-mute">
                  {item.description}
                </span>
              )}
            </a>
          ))}
        </div>
      );
  }
}

export function DocPage({ page }: DocPageProps) {
  return (
    <article className="max-w-[800px] mx-auto">
      <header className="mb-[42px]">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[11px] font-mono font-[700] tracking-[0.09em] uppercase text-wici-accent">
            {page.groupId.replaceAll("-", " ")}
          </span>
          <span className="inline-flex items-center gap-[5px] rounded-full border px-2 py-0.5 text-[9px] font-mono font-[750] tracking-[0.07em] uppercase text-status-preview"
            style={{ borderColor: "#6536d7", background: "#f1edff" }}>
            <span className="size-[5px] rounded-full bg-current shrink-0" />
            {page.status}
          </span>
        </div>
        <h1 className="text-[clamp(32px,4vw,52px)] leading-[1.06] font-[760] tracking-[-0.045em] text-[#0b0d11] mb-4">
          {page.title}
        </h1>
        <p className="text-[18px] leading-[1.62] text-wici-ink-soft max-w-[760px]">
          {page.description}
        </p>
        {(page.estimatedTime || page.prerequisites) && (
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {page.estimatedTime && (
              <div className="flex items-center gap-3 rounded-[10px] border border-border bg-card px-4 py-3">
                <Clock3 className="size-5 shrink-0 text-wici-accent" />
                <div>
                  <span className="block text-[10px] font-mono font-[700] tracking-[0.08em] uppercase text-wici-ink-mute">
                    Estimated time
                  </span>
                  <span className="text-[14px] font-[500] text-wici-ink">
                    {page.estimatedTime}
                  </span>
                </div>
              </div>
            )}
            {page.prerequisites && (
              <div className="rounded-[10px] border border-border bg-card px-4 py-3">
                <span className="mb-2 block text-[10px] font-mono font-[700] tracking-[0.08em] uppercase text-wici-ink-mute">
                  Before you begin
                </span>
                <ul className="space-y-1.5">
                  {page.prerequisites.map((prerequisite) => (
                    <li
                      key={prerequisite}
                      className="flex items-start gap-2 text-sm text-wici-ink-soft"
                    >
                      <Check className="mt-0.5 size-3.5 shrink-0 text-wici-accent" />
                      {prerequisite}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </header>

      {page.sections.map((section) => (
        <section
          id={section.id}
          key={section.id}
          className="mb-14 scroll-mt-[calc(66px+28px)]"
        >
          <h2 className="text-[25px] leading-[1.28] font-[620] tracking-[-0.032em] text-[#15181e] mb-[18px] pb-[10px] border-b border-border mt-0">
            {section.title}
          </h2>
          <div className="space-y-5">
            {section.blocks.map((block, index) => (
              <DocBlockContent key={`${section.id}-${index}`} block={block} />
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}
