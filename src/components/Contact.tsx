import Link from "next/link";
import { isPlaceholder, profile } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const ghUrl = `https://github.com/${profile.githubUsername}`;
  const channels = [
    { k: "GITHUB", v: `github.com/${profile.githubUsername}`, href: ghUrl, ready: !isPlaceholder(profile.githubUsername) },
    {
      k: "LINKEDIN",
      v: profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, ""),
      href: profile.linkedinUrl,
      ready: !isPlaceholder(profile.linkedinUrl),
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-14">
      <div className={SHELL}>
        <SectionHeader
          id="contact-title"
          index="04"
          label="CONTACT"
          title="Open for internships and freelance builds."
          kicker="Backend, systems, infrastructure, or a production site with a real admin panel behind it. Send the brief and I will reply with questions, not a template."
        />

        <div className="hairline-grid grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col px-4 py-8 sm:px-6 lg:col-span-5">
            <p className="mono-label">DIRECT_CHANNELS</p>

            <div className="mt-5 border border-line-strong bg-surface p-5">
              <p className="font-mono text-[11px] tracking-[0.08em] text-dim">EMAIL</p>
              <p className="mt-2 break-all font-mono text-[15px] text-ink">{profile.email}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <CopyButton text={profile.email} label="[COPY EMAIL]" done="COPIED_TO_CLIPBOARD" />
                <a href={`mailto:${profile.email}`} className="btn btn-sm">
                  [MAILTO]
                </a>
              </div>
            </div>

            <dl className="mt-6">
              {channels.map((c) => (
                <div key={c.k} className="grid grid-cols-[96px_1fr] gap-4 border-b border-line py-3.5">
                  <dt className="font-mono text-[11px] tracking-[0.08em] text-dim">{c.k}</dt>
                  <dd className="min-w-0 truncate font-mono text-[13px]">
                    {c.ready ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer me" className="link-u text-ink">
                        {c.v} <span aria-hidden="true">-&gt;</span>
                      </a>
                    ) : (
                      <span className="text-dim">LINK_PENDING</span>
                    )}
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[96px_1fr] gap-4 border-b border-line py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-dim">LOCATION</dt>
                <dd className="font-mono text-[13px] text-ink">{profile.locationLong}</dd>
              </div>
              <div className="grid grid-cols-[96px_1fr] gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.08em] text-dim">TIMEZONE</dt>
                <dd className="font-mono text-[13px] text-ink">IST (UTC+05:30)</dd>
              </div>
            </dl>

            <nav aria-label="Legal" className="mt-auto flex flex-wrap gap-2 pt-8">
              <Link href="/privacy-policy" className="btn btn-sm">
                [PRIVACY_POLICY]
              </Link>
              <Link href="/terms" className="btn btn-sm">
                [TERMS]
              </Link>
            </nav>
          </div>

          <div id="inquiry" className="scroll-mt-20 px-4 py-8 sm:px-6 lg:col-span-7">
            <p className="mono-label mb-5">INQUIRY_FORM // POST</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
