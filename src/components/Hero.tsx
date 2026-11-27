import { hero, profile } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { ApiPlayground } from "./ApiPlayground";

const meta = [
  { k: "LOC", v: profile.locationShort },
  { k: "EDU", v: "B.TECH COMP. ENG, VIT PUNE" },
  { k: "AVAILABILITY", v: profile.availability },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-line">
      <div className={SHELL}>
        <dl className="hairline-grid grid-cols-1 border-b border-line sm:grid-cols-3">
          {meta.map((m) => (
            <div key={m.k} className="flex items-baseline gap-3 px-4 py-3 sm:px-6">
              <dt className="font-mono text-[11px] tracking-[0.08em] text-dim">{m.k}:</dt>
              <dd className="font-mono text-[11.5px] tracking-[0.06em] text-ink">{m.v}</dd>
            </div>
          ))}
        </dl>

        <div className="hairline-grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-between px-4 pb-10 pt-12 sm:px-6 md:pt-16 lg:col-span-7 lg:pb-12 lg:pr-12">
            <div>
              <p className="mono-label mb-8">
                <span className="text-cyan">//</span> {profile.role}
              </p>
              <h1
                id="hero-title"
                className="max-w-[16ch] text-[clamp(2.5rem,6.2vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink"
              >
                {hero.headline}
              </h1>
              <div className="mt-8 max-w-[58ch] space-y-1 text-[16px] leading-relaxed text-slate md:text-[17px]">
                {hero.subheadline.map((s) => (
                  <p key={s}>{s}</p>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#systems" className="btn btn-primary">
                INSPECT SYSTEMS <span aria-hidden="true">[01]</span>
              </a>
              <a href="#inquiry" className="btn">
                START AN INQUIRY <span aria-hidden="true" className="text-slate">[04]</span>
              </a>
            </div>
          </div>

          <div className="px-4 py-8 sm:px-6 lg:col-span-5 lg:py-12">
            <ApiPlayground />
          </div>
        </div>
      </div>
    </section>
  );
}
