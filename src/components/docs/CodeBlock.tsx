import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  title?: string;
  lang?: string;
  children: string;
  highlightPrompt?: boolean;
}

export function CodeBlock({ title, lang = "Terminal", children, highlightPrompt = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-border bg-card">
      <div className="bg-wici-bg-tint px-4 py-2.5 flex items-center justify-between border-b border-border">
        <span className="text-xs font-mono font-semibold tracking-widest text-wici-ink-mute uppercase">
          {title ?? lang}
        </span>
        <button
          onClick={handleCopy}
          className="text-wici-ink-mute hover:text-wici-accent transition-colors flex items-center gap-1 text-xs font-medium"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="p-4 font-mono text-sm text-wici-ink overflow-x-auto whitespace-pre leading-relaxed">
        {highlightPrompt
          ? children.split("\n").map((line, i) => {
              if (line.startsWith("$ ")) {
                return (
                  <div key={i}>
                    <span className="text-wici-accent font-semibold">$ </span>
                    <span>{line.slice(2)}</span>
                  </div>
                );
              }
              if (line.includes("[OK]")) {
                return (
                  <div key={i} className="text-wici-ink-soft">
                    {line}
                  </div>
                );
              }
              if (line.startsWith("- ") && line.includes(":")) {
                const [label, val] = line.split(": ");
                return (
                  <div key={i} className="text-wici-ink-soft">
                    {label}: <span className="text-wici-accent font-bold">{val}</span>
                  </div>
                );
              }
              return <div key={i}>{line}</div>;
            })
          : children}
      </div>
    </div>
  );
}
