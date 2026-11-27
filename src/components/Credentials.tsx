import { certification, isPlaceholder, skills } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { SectionHeader } from "./SectionHeader";

function CertSpotlight() {
  const verifyReady = !isPlaceholder(certification.verifyUrl);
  const [month, year] = certification.completed.split(" ");
  return (
    <article aria-labelledby="cert-title" className="hairline-grid grid-cols-1 border-b border-line md:grid-cols-12">
      <div className="bg-surface px-4 py-8 sm:px-6 md:col-span-5">
        <div className="flex items-center gap-3">
          <p className="mono-label">CERTIFICATION // SPOTLIGHT</p>
          <span className="inline-flex h-6 items-center border border-ok/50 px-2 font-mono text-[10.5px] text-ok">COMPLETED</span>
        </div>
        <h3 id="cert-title" className="mt-5 max-w-[24ch] text-[clamp(1.375rem,2.2vw,1.875rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
          {certification.title}
        </h3>
        <p className="mt-3 font-mono text-[11.5px] tracking-[0.04em] text-slate">{certification.issuer.toUpperCase()}</p>
      </div>

      <div className="bg-surface px-4 py-8 sm:px-6 md:col-span-4">
        <p className="mono-label">COVERAGE</p>
        <ul className="mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {certification.coverage.map((c) => (
            <li key={c} className="flex gap-2 border-b border-line py-1.5 text-[14px] text-slate">
              <span className="font-mono text-dim" aria-hidden="true">
                -
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col bg-surface px-4 py-8 sm:px-6 md:col-span-3">
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className="mono-label">COURSES</dt>
            <dd className="mt-1 font-mono text-[2.25rem] font-medium leading-none tracking-[-0.04em] text-ink">
              {String(certification.courseCount).padStart(2, "0")}
            </dd>
          </div>
          <div>
            <dt className="mono-label">COMPLETED</dt>
            <dd className="mt-1 font-mono text-[13px] leading-tight text-ink">
              {month?.slice(0, 3).toUpperCase()}
              <br />
              <span className="text-slate">{year}</span>
            </dd>
          </div>
        </dl>
        <div className="mt-auto pt-8">
          {verifyReady ? (
            <a href={certification.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm w-full justify-center">
              [VERIFY CERTIFICATE -&gt;]
            </a>
          ) : (
            <span
              className="btn btn-sm w-full cursor-not-allowed justify-center text-dim hover:border-line-strong hover:text-dim"
              aria-disabled="true"
            >
              [VERIFY: LINK_PENDING]
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function SkillMatrix() {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5 sm:px-6">
        <span className="font-mono text-[11px] tracking-[0.08em] text-ink">SKILL_MATRIX</span>
        <span className="font-mono text-[11px] text-slate">{skills.reduce((n, g) => n + g.items.length, 0)} ENTRIES</span>
      </div>
      <div className="hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <div key={g.label} className="px-4 py-6 sm:px-6">
            <h3 className="font-mono text-[11.5px] tracking-[0.06em] text-ink">
              <span className="text-cyan">{String(i + 1).padStart(2, "0")}</span> {g.label.toUpperCase()}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-1">
              {g.items.map((s) => (
                <li key={s} className="border-b border-line py-1.5 font-mono text-[12.5px] text-slate last:border-b-0">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Credentials() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="scroll-mt-14 border-b border-line">
      <div className={SHELL}>
        <SectionHeader
          id="stack-title"
          index="03"
          label="CERTIFICATIONS & TECHNICAL MATRIX"
          title="Credentials, and the stack behind the systems."
        />
        <CertSpotlight />
        <SkillMatrix />
      </div>
    </section>
  );
}
