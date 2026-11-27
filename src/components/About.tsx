import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { about, certification, isPlaceholder, profile, skills } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { SectionHeader } from "./SectionHeader";

function hasPhoto() {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", profile.photoPath.replace(/^\//, "")));
  } catch {
    return false;
  }
}

function PhotoFrame() {
  const present = hasPhoto();
  return (
    <figure className="viewfinder group/photo relative aspect-[4/5] w-full overflow-hidden border border-line-strong bg-surface">
      <span className="vf-b" aria-hidden="true" />
      {present ? (
        <Image
          src={profile.photoPath}
          alt={profile.photoAlt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 40vw, 100vw"
          className="object-cover grayscale contrast-125 transition-[filter] duration-[180ms] ease-out group-hover/photo:grayscale-0 group-hover/photo:contrast-100"
          priority={false}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
          <span className="font-mono text-[11px] tracking-[0.08em] text-slate">NO_SIGNAL</span>
          <span className="font-mono text-[10.5px] text-dim">add public{profile.photoPath}</span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 z-[1] flex justify-between bg-gradient-to-t from-obsidian/90 to-transparent px-4 pb-3 pt-10 font-mono text-[10px] tracking-[0.08em] text-slate">
        <span className="pl-5">K.PATIL</span>
        <span className="pr-5">FRAME_01 // B&amp;W</span>
      </figcaption>
    </figure>
  );
}

export function About() {
  const verifyReady = !isPlaceholder(certification.verifyUrl);
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-14 border-b border-line">
      <div className={SHELL}>
        <SectionHeader id="about-title" index="03" label="ABOUT & CERT" title="Engineer by day. Off the grid on weekends." />

        <div className="hairline-grid grid-cols-1 border-b border-line md:grid-cols-12">
          <div className="px-4 py-6 sm:px-6 md:col-span-5 lg:col-span-4">
            <PhotoFrame />
          </div>

          <div className="flex flex-col px-4 py-8 sm:px-6 md:col-span-7 lg:col-span-5">
            <p className="mono-label">ENGINEERING_PROFILE</p>
            <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-ink/90">
              {about.profile.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-auto border-t border-line pt-6">
              <p className="mono-label mb-3">OFFLINE_PROCESSES</p>
              <dl>
              {about.offline.map((o) => (
                <div key={o.label} className="grid grid-cols-[72px_1fr] gap-4 border-b border-line py-2.5 last:border-b-0">
                  <dt className="font-mono text-[11px] tracking-[0.08em] text-cyan">{o.label}</dt>
                  <dd className="text-[14.5px] text-slate">{o.value}</dd>
                </div>
              ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col bg-surface px-4 py-8 sm:px-6 md:col-span-12 lg:col-span-3">
            <div className="flex items-center justify-between">
              <p className="mono-label">CERTIFICATION</p>
              <span className="inline-flex h-6 items-center border border-ok/50 px-2 font-mono text-[10.5px] text-ok">COMPLETED</span>
            </div>
            <h3 className="mt-5 text-[20px] font-semibold leading-snug tracking-[-0.02em] text-ink">{certification.title}</h3>
            <p className="mt-2 font-mono text-[11.5px] text-slate">
              {certification.issuer.toUpperCase()}
              <br />
              COMPLETED {certification.completed.toUpperCase()} // {certification.courseCount} COURSES
            </p>
            <ul className="mt-5 space-y-1.5">
              {certification.coverage.map((c) => (
                <li key={c} className="flex gap-2 text-[14px] text-slate">
                  <span className="font-mono text-dim" aria-hidden="true">
                    -
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              {verifyReady ? (
                <a href={certification.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm w-full justify-center">
                  [VERIFY CERTIFICATE -&gt;]
                </a>
              ) : (
                <span className="btn btn-sm w-full cursor-not-allowed justify-center text-dim hover:border-line-strong hover:text-dim" aria-disabled="true">
                  [VERIFY: LINK_PENDING]
                </span>
              )}
            </div>
          </div>
        </div>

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
      </div>
    </section>
  );
}
