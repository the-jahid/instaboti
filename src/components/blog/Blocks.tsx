import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StartButton } from "@/components/AuthControls";
import { CopyButton } from "@/components/blog/CopyButton";
import { parseInline, type Block } from "@/lib/blog";

const linkClass = "font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand";

/** Renders a text field with its inline marks: **bold**, `code` and [label](url). */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) => {
        if (part.kind === "bold")
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.text}
            </strong>
          );
        if (part.kind === "code")
          return (
            <code key={i} className="rounded-md bg-[#f6eef3] px-1.5 py-0.5 text-[0.88em] wrap-break-word text-ink">
              {part.text}
            </code>
          );
        if (part.kind === "link")
          return part.href.startsWith("/") ? (
            <Link key={i} href={part.href} className={linkClass}>
              {part.text}
            </Link>
          ) : (
            <a key={i} href={part.href} className={linkClass} target="_blank" rel="noopener noreferrer">
              {part.text}
            </a>
          );
        return part.text;
      })}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-[17px] leading-[1.75] text-foreground/85">
          <Rich text={block.text} />
        </p>
      );

    case "h3":
      return <h3 className="pt-3 text-xl font-semibold text-ink">{block.text}</h3>;

    case "ul":
      return (
        <ul className="list-disc space-y-2.5 pl-5 text-[17px] leading-[1.7] text-foreground/85 marker:text-brand">
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol className="list-decimal space-y-2.5 pl-5 text-[17px] leading-[1.7] text-foreground/85 marker:font-semibold marker:text-brand">
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ol>
      );

    case "steps":
      return (
        <ol className="space-y-4">
          {block.items.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-2xl border border-line bg-card p-5">
              <span
                className="brand-gradient grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1.5 leading-relaxed text-foreground/85">
                  <Rich text={step.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        // Two-column tables fit a phone. Wider ones keep a minimum width and
        // scroll sideways inside their frame, so the page itself never does.
        // The caption sits outside that frame so it wraps instead of scrolling.
        <figure>
          <div className="overflow-x-auto rounded-2xl border border-line bg-card">
            <table
              aria-label={block.caption}
              className={`w-full text-left text-[15px] ${block.head.length > 3 ? "min-w-xl" : block.head.length === 3 ? "min-w-md" : ""}`}
            >
              <thead className="bg-[#faf6f9] text-ink">
                <tr>
                  {block.head.map((h, i) => (
                    <th key={i} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} className="border-t border-line align-top">
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th key={c} scope="row" className="px-4 py-3 font-medium text-ink">
                          <Rich text={cell} />
                        </th>
                      ) : (
                        <td key={c} className="px-4 py-3 leading-relaxed text-foreground/85">
                          <Rich text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && <figcaption className="mt-2 px-1 text-sm text-muted">{block.caption}</figcaption>}
        </figure>
      );

    case "examples":
      return (
        <ul className="space-y-3">
          {block.items.map((example) => (
            <li key={example.label} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-brand-deep">{example.label}</p>
                <CopyButton text={example.text} />
              </div>
              <p className="mt-2 leading-relaxed whitespace-pre-line text-foreground/90">{example.text}</p>
            </li>
          ))}
        </ul>
      );

    case "note":
      return (
        <aside className="rounded-2xl border border-line border-l-4 border-l-brand bg-[#fdf7fa] p-5">
          {block.title && <p className="font-semibold text-ink">{block.title}</p>}
          <p className={`leading-relaxed text-foreground/85 ${block.title ? "mt-1.5" : ""}`}>
            <Rich text={block.text} />
          </p>
        </aside>
      );

    case "cta":
      return (
        <aside className="brand-gradient rounded-3xl p-6 text-white sm:p-8">
          <p className="font-display text-2xl font-extrabold tracking-tight">{block.title}</p>
          <p className="mt-2 max-w-xl leading-relaxed text-white/90">{block.text}</p>
          <div className="mt-5">
            <StartButton className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink shadow-lg transition hover:bg-white/90">
              Start free <ArrowRight className="size-4" aria-hidden="true" />
            </StartButton>
          </div>
        </aside>
      );
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}
