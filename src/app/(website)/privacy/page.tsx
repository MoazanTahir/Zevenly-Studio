import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="wrap pt-36 pb-24 max-w-3xl">
      <p className="eyebrow">Data &amp; Privacy</p>
      <h1 className="text-4xl font-semibold tracking-tight mb-6">
        Privacy Policy
      </h1>
      <div className="space-y-4 text-[#656158] leading-relaxed">
        <p>
          {siteConfig.name} collects only the business contact details you
          explicitly submit through our inquiry form (name, work email, selected
          starting point, and project description).
        </p>
        <p>
          Submitted records are stored in a restricted PostgreSQL database solely
          for evaluating and responding to your project inquiry. If SMTP email
          notifications are enabled by the operator, inquiry details are
          transmitted to the configured internal inbox. If you choose the
          optional WhatsApp follow-up link, your prepared message is opened in
          WhatsApp under WhatsApp&apos;s terms.
        </p>
        <p>
          We do not sell personal information or share contact submissions with
          third-party advertising networks. To request deletion of an inquiry,
          contact us directly through the website contact form or WhatsApp desk.
        </p>
      </div>
      <div className="mt-10">
        <Link href="/" className="btn-primary">
          ← Back to {siteConfig.name}
        </Link>
      </div>
    </main>
  );
}