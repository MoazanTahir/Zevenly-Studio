import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <main className="wrap pt-36 pb-24 max-w-3xl">
      <p className="eyebrow">Terms</p>
      <h1 className="text-4xl font-semibold tracking-tight mb-6">
        Terms of Use
      </h1>
      <div className="space-y-4 text-[#656158] leading-relaxed">
        <p>
          All content, visual architecture, and software descriptions published by{" "}
          {siteConfig.name} are provided for informational and project-scoping
          purposes.
        </p>
        <p>
          Architectural figures shown on the public showcase represent design
          targets and illustrative benchmarks rather than binding service-level
          guarantees. Specific project deliverables, timelines, and operational
          SLAs are governed by a separate written statement of work agreed upon
          before development begins.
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