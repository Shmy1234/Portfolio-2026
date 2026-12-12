import type { WorkItem } from "@/lib/work";
import { ProjectMedia } from "@/components/work/ProjectMedia";

const pad = (value: number) => String(value).padStart(2, "0");

export function WorkList({ items }: { items: WorkItem[] }) {
  return (
    <div className="px-5 pb-16 pt-4 sm:px-8 sm:pt-10 lg:px-[clamp(2rem,4vw,3.5rem)]">
      <h2 className="font-heading text-[2rem] text-foreground">Selected work</h2>
      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-secondary">
        Each project opens its live site when one exists, otherwise its source on GitHub.
      </p>
      <ol className="mt-6 max-w-[72rem]">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="grid gap-5 border-t border-border py-8 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-8"
          >
            <a href={item.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block aspect-[16/10]">
              <ProjectMedia item={item} sizes="(min-width: 768px) 352px, 100vw" priority={index === 0} />
            </a>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-secondary">
                {pad(index + 1)}
                <span className="mx-2 text-border">|</span>
                {item.area}
                <span className="mx-2 text-border">|</span>
                {item.status}
              </p>
              <h3 className="mt-2 font-heading text-[1.75rem] leading-tight text-foreground">{item.title}</h3>
              <p className="mt-2 max-w-[38rem] text-[15px] leading-relaxed text-foreground">{item.tagline}</p>
              <p className="mt-2 font-mono text-[12px] text-secondary">{item.stack.join(", ")}</p>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-1 text-[15px] font-medium text-accent underline decoration-border underline-offset-[6px] hover:decoration-accent"
              >
                {item.live ? "Visit live site" : "View source on GitHub"}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">for {item.title}, opens in a new tab</span>
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
