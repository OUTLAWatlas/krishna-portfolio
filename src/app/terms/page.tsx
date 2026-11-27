import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for krishnapatil.dev: intellectual property, permitted use, and disclaimers.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      index="LEGAL // TERMS"
      title="Terms of Use"
      updated="27 NOV 2026"
      intro={`These terms cover your use of this website, operated by ${profile.name}. By browsing the site you accept them. If you do not agree, please do not use the site.`}
      sections={[
        {
          heading: "Ownership of site content",
          body: (
            <p>
              Unless stated otherwise, the text, page design, layout, architecture diagrams, photographs, and source code of this website are
              owned by {profile.name} and protected by copyright. All rights not expressly granted here are reserved.
            </p>
          ),
        },
        {
          heading: "Patents and inventions",
          body: (
            <>
              <p>
                The patent entries on this site are short public summaries of applications that have been filed or processed. Describing an
                invention here does not grant any licence to make, use, sell, or otherwise exploit it. Rights in those inventions are governed by
                the relevant patent filings and applicable patent law.
              </p>
              <p>Nothing on this site should be read as a complete or authoritative statement of the claims of any patent application.</p>
            </>
          ),
        },
        {
          heading: "Research publications",
          body: (
            <p>
              Papers listed on this site were published by IEEE. Copyright in the published versions may belong to IEEE or to the authors under
              the applicable publication agreement. You are welcome to cite them using the citation buttons provided; please consult the IEEE
              Xplore record for the version of record and reuse permissions.
            </p>
          ),
        },
        {
          heading: "Open source projects",
          body: (
            <p>
              Code in the GitHub repositories linked from this site is governed by the licence file in each repository, not by these terms. Where
              a repository has no licence file, no licence is granted beyond what GitHub&apos;s own terms allow.
            </p>
          ),
        },
        {
          heading: "Permitted use",
          body: (
            <>
              <p>You may view this site, link to it, and quote short excerpts with clear attribution. You may not:</p>
              <ul>
                <li>copy or republish the site&apos;s design, copy, or code and present it as your own work;</li>
                <li>use the photographs of {profile.name} for any purpose without written permission;</li>
                <li>impersonate {profile.name} or imply an endorsement or affiliation that does not exist;</li>
                <li>scrape the site at volume, probe it for vulnerabilities without permission, or interfere with its operation.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Interactive features",
          body: (
            <p>
              The mini-API playground in the hero section is a simulated, client-side demonstration. Its endpoints, response times, and payloads
              are illustrative and do not represent a public service, uptime commitment, or API contract.
            </p>
          ),
        },
        {
          heading: "Inquiries and engagements",
          body: (
            <p>
              Sending an inquiry does not create a contract, an employment relationship, or any obligation for either party. Internship,
              freelance, or research work is governed only by a separate written agreement, which will take precedence over anything on this
              site.
            </p>
          ),
        },
        {
          heading: "External links",
          body: (
            <p>
              This site links to third-party websites such as GitHub, LinkedIn, Coursera, IEEE Xplore, and client deployments. Those sites are
              outside {profile.name}&apos;s control, and their own terms and privacy policies apply when you visit them.
            </p>
          ),
        },
        {
          heading: "No warranty and liability",
          body: (
            <p>
              The site and its content are provided as is, for general information. Reasonable care is taken to keep it accurate, but no warranty
              is given that it is complete, current, or error-free. To the extent permitted by law, {profile.name} is not liable for any loss
              arising from use of, or reliance on, this site.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India. Any dispute relating to this site is subject to the exclusive jurisdiction of the
              courts at Pune, Maharashtra.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              These terms may be updated from time to time; the date at the top of this page shows the latest version. Questions:{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
