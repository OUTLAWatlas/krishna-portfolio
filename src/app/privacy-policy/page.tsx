import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Zero-tracking privacy policy for krishnapatil.dev: no analytics, no cookies, and how contact inquiries are handled.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      index="LEGAL // PRIVACY"
      title="Privacy Policy"
      updated="27 NOV 2026"
      intro={`This site is a personal portfolio operated by ${profile.name}. It is built to collect as little as possible: no analytics, no advertising, no cookies, no tracking pixels. This page explains exactly what does and does not happen to your data.`}
      sections={[
        {
          heading: "Who runs this site",
          body: (
            <p>
              {profile.name}, an individual based in {profile.locationLong}, is responsible for this site and for any personal data you send
              through it. Contact: <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          ),
        },
        {
          heading: "What is not collected",
          body: (
            <>
              <p>This site does not use:</p>
              <ul>
                <li>analytics or telemetry scripts of any kind (no Google Analytics, no Plausible, no session replay);</li>
                <li>cookies, local storage identifiers, or browser fingerprinting;</li>
                <li>advertising networks, social media pixels, or embedded third-party widgets;</li>
                <li>third-party font or script CDNs. Fonts and code are served from this site&apos;s own origin.</li>
              </ul>
              <p>
                The command bar, the mini-API playground in the hero section, and the copy buttons run entirely in your browser. The
                playground is a simulation: it does not send your clicks anywhere. Copy buttons write text to your clipboard and never read
                from it.
              </p>
            </>
          ),
        },
        {
          heading: "Server and hosting logs",
          body: (
            <p>
              Like every website, this one is served by a hosting provider whose infrastructure may record standard request logs (IP
              address, user agent, requested URL, and timestamp) for security, abuse prevention, and reliability. These logs are kept by the
              provider under its own retention policy. They are not combined with other data, used for profiling, or sold.
            </p>
          ),
        },
        {
          heading: "GitHub activity data",
          body: (
            <p>
              The activity strip on the home page shows public data about {profile.name}&apos;s own GitHub account. It is fetched by the server
              at build time and refreshed at most once an hour. Your browser does not contact GitHub when you view the page, and no
              information about you is sent to GitHub unless you click a link to it.
            </p>
          ),
        },
        {
          heading: "Contact inquiries",
          body: (
            <>
              <p>
                If you use the inquiry form, it sends the name, email address, inquiry type, and project brief you enter. Nothing is sent
                until you press submit. The submission is relayed to {profile.name}&apos;s email inbox by{" "}
                <a href="https://formsubmit.co" target="_blank" rel="noopener noreferrer">
                  FormSubmit
                </a>
                , a form-to-email service, which processes it under its own privacy terms.
              </p>
              <p>Your inquiry is used only to read and reply to your message and, if you agree to work together, to manage that engagement. It is never added to a mailing list, shared for marketing, or sold.</p>
              <p>
                Messages stay in the inbox for as long as they are useful for the conversation or any resulting engagement, and are deleted on
                request. If you prefer not to use a third-party relay, email directly instead.
              </p>
            </>
          ),
        },
        {
          heading: "Your rights",
          body: (
            <p>
              You can ask what personal data from your inquiry is held, ask for it to be corrected, or ask for it to be deleted, including under
              India&apos;s Digital Personal Data Protection Act, 2023 and any other law that applies to you. Email{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a> and you will get a response within a reasonable time.
            </p>
          ),
        },
        {
          heading: "Children",
          body: <p>This site is a professional portfolio and is not directed at children. Please do not submit an inquiry if you are under 18.</p>,
        },
        {
          heading: "Changes",
          body: (
            <p>
              If this policy changes, the updated version will be posted on this page with a new date at the top. Material changes, such as adding
              any form of analytics, would be stated here plainly before they take effect.
            </p>
          ),
        },
      ]}
    />
  );
}
