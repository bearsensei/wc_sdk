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
    <div className="overflow-hidden rounded-[10px] bg-code-bg">
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{
          background: "rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <span className="text-[10px] font-mono font-semibold tracking-[0.07em] uppercase text-[#a9b2c4]">
          {title ?? lang}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs font-medium text-[#a9b2c4] transition-colors hover:text-white"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7] text-[#c5cdd8] whitespace-pre">
        {highlightPrompt
          ? children.split("\n").map((line, i) => {
              if (line.startsWith("$ ")) {
                return (
                  <div key={i}>
                    <span className="font-semibold text-[#6aa3f5]">$ </span>
                    <span>{line.slice(2)}</span>
                  </div>
                );
              }
              if (line.startsWith("✓")) {
                return (
                  <div key={i} className="text-[#6fc89a]">
                    {line}
                  </div>
                );
              }
              if (line.includes("[OK]")) {
                return (
                  <div key={i} className="text-[#6fc89a]">
                    {line}
                  </div>
                );
              }
              if (line.startsWith("- ") && line.includes(":")) {
                const [label, val] = line.split(": ");
                return (
                  <div key={i} className="text-[#a9b2c4]">
                    {label}: <span className="font-bold text-[#6aa3f5]">{val}</span>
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
