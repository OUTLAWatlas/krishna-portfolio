import { hero, profile } from "@/data/portfolio";
import { SHELL, cx } from "@/lib/cx";
import { ApiPlayground } from "./ApiPlayground";
import { PhotoFrame } from "./PhotoFrame";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="border-b border-line">
      <div className={`${SHELL} hairline-grid grid-cols-1 lg:grid-cols-12`}>
        {/* Left: identity, bio, actions */}
        <div className="flex flex-col lg:col-span-7">
          <dl className="hairline-grid grid-cols-1 border-b border-line sm:grid-cols-2">
            {hero.meta.map((m) => (
              <div
                key={m.k}
                className={cx("flex items-baseline gap-3 px-4 py-3 sm:px-6", m.k === "STATUS" && "sm:col-span-2")}
              >
                <dt className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-dim">{m.k}:</dt>
                <dd className="flex items-baseline gap-2 font-mono text-[11.5px] tracking-[0.06em] text-ink">
                  {m.k === "STATUS" && <span className="live-dot inline-block size-1.5 shrink-0 translate-y-[-1px] bg-ok" aria-hidden="true" />}
                  {m.v}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-1 flex-col justify-between px-4 pb-10 pt-10 sm:px-6 md:pt-14 lg:pb-12 lg:pr-12">
            <div>
              <p className="mono-label mb-6">
                <span className="text-cyan">//</span> {profile.role}
              </p>
              <h1 id="hero-title">
                <span className="block text-[clamp(3rem,7.4vw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-ink">
                  {hero.name}
                </span>
                <span className="mt-5 block max-w-[24ch] text-[clamp(1.375rem,2.6vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-slate">
                  {hero.headline}
                </span>
              </h1>
              <p className="mt-8 max-w-[60ch] border-l border-line-strong pl-4 text-[15.5px] leading-relaxed text-ink/85 md:text-[16.5px]">
                {hero.bio.join(" ")}
              </p>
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
        </div>

        {/* Right: editorial photo with the mini-API docked underneath */}
        <div className="px-4 py-6 sm:px-6 lg:col-span-5 lg:py-6">
          <PhotoFrame
            priority
            className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]"
            sizes="(min-width: 1440px) 552px, (min-width: 1024px) 38vw, 100vw"
          />
          <ApiPlayground compact className="border-t-0" />
        </div>
      </div>
    </section>
  );
}
