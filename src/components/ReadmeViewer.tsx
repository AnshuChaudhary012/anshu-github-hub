import React from "react";

interface ReadmeViewerProps {
  markdown: string;
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={key++}
          className="rounded-md border border-border-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m && /^https?:\/\//i.test(m[2])) {
        nodes.push(
          <a
            key={key++}
            href={m[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-500 underline underline-offset-2 hover:text-sky-400"
          >
            {m[1]}
          </a>
        );
      } else if (m) {
        nodes.push(<span key={key++}>{m[1]}</span>);
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function ReadmeViewer({ markdown }: ReadmeViewerProps) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip HTML badge/comment lines cleanly
    if (/^\s*(<!--|<\/?(div|p|img|a|br|hr|picture|source)\b)/i.test(line)) {
      i++;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <div
          key={key++}
          className="my-4 overflow-hidden rounded-xl border border-border-subtle bg-slate-950 text-slate-100"
        >
          {lang && (
            <div className="border-b border-slate-800 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {lang}
            </div>
          )}
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Headings (level 1-6, even empty)
    const headingMatch = line.match(/^(#{1,6})\s*(.*)$/);
    if (headingMatch && /^#{1,6}\s/.test(line)) {
      const level = headingMatch[1].length;
      const content = headingMatch[2].replace(/#+\s*$/, "").trim();
      if (!content) {
        i++;
        continue;
      }
      if (level === 1) {
        blocks.push(
          <h3
            key={key++}
            className="mt-5 mb-2 text-lg font-bold tracking-tight text-foreground first:mt-0"
          >
            {renderInline(content)}
          </h3>
        );
      } else if (level === 2) {
        blocks.push(
          <h4
            key={key++}
            className="mt-5 mb-2 border-b border-border-subtle pb-1.5 text-base font-semibold text-foreground first:mt-0"
          >
            {renderInline(content)}
          </h4>
        );
      } else {
        blocks.push(
          <h5 key={key++} className="mt-4 mb-1.5 text-sm font-semibold text-foreground">
            {renderInline(content)}
          </h5>
        );
      }
      i++;
      continue;
    }

    // Bullet list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*+]\s+/, "").trim());
        i++;
      }
      blocks.push(
        <ul
          key={key++}
          className="my-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Blockquote
    if (/^\s*>\s*/.test(line)) {
      const quotes: string[] = [];
      while (i < lines.length && /^\s*>\s*/.test(lines[i])) {
        quotes.push(lines[i].replace(/^\s*>\s*/, "").trim());
        i++;
      }
      blocks.push(
        <blockquote
          key={key++}
          className="my-3 border-l-2 border-sky-500/60 bg-surface-elevated/60 px-4 py-2 text-sm italic text-muted"
        >
          {renderInline(quotes.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Horizontal rule
    if (/^\s*([-*_]){3,}\s*$/.test(line)) {
      blocks.push(<hr key={key++} className="my-5 border-border-subtle" />);
      i++;
      continue;
    }

    // Empty line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Paragraph (collapse standalone markdown images cleanly)
    if (/^!\[.*\]\(.*\)$/.test(line.trim())) {
      i++;
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("```") &&
      !/^#{1,6}\s/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*>\s*/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push(
        <p key={key++} className="my-2.5 text-sm leading-relaxed text-muted">
          {renderInline(paraLines.join(" "))}
        </p>
      );
    } else {
      // Guarantee forward progress on any unmatched line
      i++;
    }
  }

  return <div className="readme-content">{blocks}</div>;
}
