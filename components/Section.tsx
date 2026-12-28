import type { CSSProperties, ReactNode } from "react";

type Tone = "cream" | "sun" | "blush" | "sky" | "mint" | "lilac";
type Props = { tone?: Tone; id?: string; title?: string; text?: string; action?: ReactNode; className?: string; flush?: boolean; children?: ReactNode };

/** A band of colour with a cloud-shaped top edge and an optional heading. */
export function Section({ tone = "cream", id, title, text, action, className = "", flush, children }: Props) {
  return (
    <section id={id} className={`scallop pt-16 sm:pt-20 ${flush ? "" : "pb-24 sm:pb-32"} ${className}`} style={{ "--c": `var(--color-${tone})` } as CSSProperties}>
      <div className="wrap">
        {(title || text) && (
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 sm:mb-14">
            <div className="max-w-2xl">
              {title && <h2>{title}</h2>}
              {text && <p className="mt-3 text-lg text-soft">{text}</p>}
            </div>
            {action}
          </div>
        )}
        {!flush && children}
      </div>
      {flush && children}
    </section>
  );
}
