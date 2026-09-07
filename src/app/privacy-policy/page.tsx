import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND } from "@/lib/brand";
import { CONTACT } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | Novaro Estates",
  description:
    "Privacy Policy for Novaro Estates. Learn how we collect, use, and protect your personal information when you visit our website or enquire about Assetz Sora & Saki.",
  robots: { index: true, follow: true },
};

const lastUpdated = "September 7, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-dark pt-24 pb-16 sm:pt-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm text-gold/80 transition-colors hover:text-gold"
          >
            ← Back to Home
          </Link>

          <h1 className="mt-6 font-serif text-3xl text-white sm:text-4xl md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-soft-gray/60">Last updated: {lastUpdated}</p>

          <div className="prose-policy mt-10 space-y-8 text-sm leading-relaxed text-soft-gray/70 sm:text-base">
            <section>
              <h2 className="font-serif text-xl text-white">1. Introduction</h2>
              <p className="mt-3">
                {CONTACT.company} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates this
                website to provide information about {BRAND.name} and to help you enquire about
                premium residential apartments in North Bengaluru. We are an authorised sales
                partner for the project.
              </p>
              <p className="mt-3">
                This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you visit our website, submit an enquiry, contact us, or interact
                with our advertisements on Meta platforms (Facebook and Instagram).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">2. Information We Collect</h2>
              <p className="mt-3">We may collect the following types of information:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-soft-gray/90">Contact details:</strong> name, email
                  address, phone number, city, state, and any message you submit through our contact
                  form.
                </li>
                <li>
                  <strong className="text-soft-gray/90">Enquiry information:</strong> property
                  preferences, budget range, and other details you choose to share when requesting a
                  site visit or price sheet.
                </li>
                <li>
                  <strong className="text-soft-gray/90">Usage data:</strong> IP address, browser
                  type, device information, pages visited, time spent on pages, and referring URLs.
                </li>
                <li>
                  <strong className="text-soft-gray/90">Advertising data:</strong> if you arrive
                  via a Meta ad, we or Meta may receive information about your interaction with the
                  ad and this website, including through cookies, pixels, or similar technologies.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">3. How We Use Your Information</h2>
              <p className="mt-3">We use the information we collect to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Respond to your enquiries and schedule site visits</li>
                <li>Share project details, pricing, and floor-plan information you request</li>
                <li>Provide home-loan guidance and booking assistance</li>
                <li>Improve our website, services, and customer experience</li>
                <li>Measure the effectiveness of our marketing campaigns, including Meta ads</li>
                <li>Send follow-up communications related to your enquiry (with your consent)</li>
                <li>Comply with applicable legal and regulatory requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">
                4. Meta (Facebook & Instagram) Advertising
              </h2>
              <p className="mt-3">
                We use Meta advertising services to promote {BRAND.name}. When you click on our ads
                on Facebook or Instagram and visit this website, Meta may collect or receive
                information through cookies, pixels, or similar technologies.
              </p>
              <p className="mt-3">
                This helps us understand ad performance, reach relevant audiences, and improve our
                marketing. Meta&apos;s use of your information is governed by{" "}
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline-offset-2 hover:underline"
                >
                  Meta&apos;s Privacy Policy
                </a>
                . You can manage your ad preferences in your Meta account settings.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">5. Cookies & Tracking Technologies</h2>
              <p className="mt-3">
                Our website may use cookies and similar technologies to remember preferences,
                analyse traffic, and support advertising measurement. You can control cookies
                through your browser settings. Disabling cookies may affect certain website
                features.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">6. Sharing of Information</h2>
              <p className="mt-3">We do not sell your personal information. We may share data with:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Assetz Property Group and authorised project partners for enquiry fulfilment</li>
                <li>Service providers who assist with website hosting, analytics, or communications</li>
                <li>Meta Platforms, Inc. for advertising and measurement purposes</li>
                <li>Law enforcement or regulators when required by applicable law</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">7. Data Retention</h2>
              <p className="mt-3">
                We retain your personal information only for as long as necessary to fulfil the
                purposes described in this policy, respond to your enquiry, comply with legal
                obligations, or resolve disputes. Enquiry records are typically retained for up to
                three (3) years unless a longer period is required by law.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">8. Your Rights</h2>
              <p className="mt-3">
                Depending on applicable law, you may have the right to access, correct, update, or
                delete your personal information, or to withdraw consent for marketing
                communications. To exercise these rights, contact us using the details below.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">9. Data Security</h2>
              <p className="mt-3">
                We implement reasonable administrative, technical, and physical safeguards to protect
                your information. However, no method of transmission over the internet is completely
                secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">10. Children&apos;s Privacy</h2>
              <p className="mt-3">
                Our website and services are not directed to individuals under 18 years of age. We
                do not knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">11. Changes to This Policy</h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time. The revised version will be
                posted on this page with an updated &quot;Last updated&quot; date. Continued use of
                our website after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-white">12. Contact Us</h2>
              <p className="mt-3">
                If you have questions about this Privacy Policy or wish to exercise your privacy
                rights, please contact:
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <strong className="text-soft-gray/90">{CONTACT.company}</strong>
                </li>
                <li>{CONTACT.address}</li>
                <li>
                  Email:{" "}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-gold hover:underline"
                  >
                    {CONTACT.email}
                  </a>
                  {" · "}
                  <a
                    href={`mailto:${CONTACT.emailSecondary}`}
                    className="text-gold hover:underline"
                  >
                    {CONTACT.emailSecondary}
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a href={`tel:${CONTACT.phone}`} className="text-gold hover:underline">
                    {CONTACT.phoneDisplay}
                  </a>
                  {" · "}
                  <a
                    href={`tel:${CONTACT.phoneSecondary}`}
                    className="text-gold hover:underline"
                  >
                    {CONTACT.phoneSecondaryDisplay}
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
