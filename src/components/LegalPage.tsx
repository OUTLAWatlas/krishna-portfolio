import Link from "next/link";
import { SHELL } from "@/lib/cx";

type Section = { heading: string; body: React.ReactNode };

export function LegalPage({ index, title, updated, intro, sections }: { index: string; title: string; updated: string; intro: string; sections: Section[] }) {
  return (
    <article className="border-b border-line">
      <div className={SHELL}>
        <div className="hairline-grid grid-cols-1 border-b border-line md:grid-cols-12">
          <div className="px-4 py-6 sm:px-6 md:col-span-3 md:py-10">
            <Link href="/" className="link-u font-mono text-[11.5px] tracking-[0.06em] text-slate">
              &lt;- BACK TO INDEX
            </Link>
            <p className="mt-6 font-mono text-[12px] text-cyan">[{index}]</p>
            <p className="mt-2 font-mono text-[11px] text-dim">LAST UPDATED: {updated}</p>
          </div>
          <div className="px-4 pb-10 pt-2 sm:px-6 md:col-span-9 md:py-10">
            <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em]">{title}</h1>
            <p className="mt-5 max-w-[64ch] text-[16px] leading-relaxed text-slate">{intro}</p>
          </div>
        </div>
        {sections.map((s, i) => (
          <section key={s.heading} className="hairline-grid grid-cols-1 border-b border-line last:border-b-0 md:grid-cols-12">
            <div className="px-4 pt-6 sm:px-6 md:col-span-3 md:py-8">
              <h2 className="font-mono text-[12px] tracking-[0.06em] text-ink">
                <span className="text-dim">{String(i + 1).padStart(2, "0")}</span> {s.heading.toUpperCase()}
              </h2>
            </div>
            <div className="legal-body max-w-[72ch] space-y-3 px-4 pb-8 pt-3 text-[15px] leading-relaxed text-slate sm:px-6 md:col-span-9 md:py-8 [&_a]:text-ink [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 hover:[&_a]:decoration-cyan [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-[square] [&_ul]:space-y-1.5 [&_ul]:pl-5">
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
