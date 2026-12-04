import Link from "next/link";
import Footer from "../../components/Footer/Footer";
import SectionDivider from "../../components/SectionDivider/SectionDivider";
import {
  caseStudyMeta,
  executiveSummary,
  methodology,
  principleFindings,
  findings,
  remediationPriorities,
  reportPdfUrl,
} from "./auditData";

export const metadata = {
  title: "Accessibility Audit Case Study | Magdalena Jadach",
  description:
    "Anonymized WCAG 2.2 Level AA accessibility audit of a web application: methodology, key findings and code-level remediation.",
};

const severityStyles = {
  Critical: "bg-red-100 text-red-900 border-red-700",
  Serious: "bg-amber-100 text-amber-900 border-amber-700",
};

function SeverityBadge({ level }) {
  return (
    <span
      className={`inline-block border rounded-full px-3 py-0.5 text-sm font-semibold ${severityStyles[level]}`}
    >
      {level}
    </span>
  );
}

function CodeBlock({ label, code, variant }) {
  const isFix = variant === "fix";
  return (
    <figure className="mt-4">
      <figcaption
        className={`flex items-center gap-2 text-sm font-semibold mb-2 ${
          isFix ? "text-green-800" : "text-red-800"
        }`}
      >
        <span aria-hidden="true">{isFix ? "✓" : "✗"}</span>
        {label}
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={label}
        className={`bg-raisin-black text-seasalt text-sm leading-relaxed rounded-md p-4 overflow-x-auto border-l-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-carrot-orange ${
          isFix ? "border-green-500" : "border-red-500"
        }`}
      >
        <code className="font-[family-name:var(--font-geist-mono)]">{code}</code>
      </pre>
    </figure>
  );
}

export default function AccessibilityAuditCaseStudy() {
  return (
    <div className="bg-raisin-black min-h-screen px-4 py-10 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="container mx-auto max-w-4xl text-seasalt">
        <nav aria-label="Breadcrumb" className="mb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-seasalt hover:text-carrot-orange hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-carrot-orange rounded"
          >
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
        </nav>

        <header className="mb-12">
          <p className="text-zomp font-semibold uppercase tracking-wide text-sm mb-3">
            Case Study
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-3">
            {caseStudyMeta.title}
          </h1>
          <p className="text-2xl text-zomp font-semibold mb-6">
            {caseStudyMeta.subtitle}
          </p>
          <p className="text-lg leading-relaxed">{caseStudyMeta.intro}</p>
        </header>

        <section
          aria-labelledby="summary-heading"
          className="bg-seasalt text-raisin-black rounded-lg p-8 shadow-lg border-l-4 border-carrot-orange mb-16"
        >
          <h2 id="summary-heading" className="text-2xl font-semibold mb-6">
            Executive summary
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-x-6 gap-y-4">
            {executiveSummary.map((item) => (
              <div key={item.label} className="contents">
                <dt className="font-semibold">{item.label}</dt>
                <dd className="leading-relaxed">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="methodology-heading" className="mb-16">
          <h2 id="methodology-heading" className="text-3xl font-bold mb-3">
            Methodology
          </h2>
          <p className="text-lg mb-8">
            Manual and assistive technology testing came first; automated
            tools were used to supplement and cross-check the results.
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {methodology.map((step, index) => (
              <li
                key={step.title}
                className="bg-seasalt text-raisin-black rounded-lg p-6 shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-2 flex items-baseline gap-3">
                  <span className="text-carrot-orange text-2xl font-bold" aria-hidden="true">
                    {index + 1}.
                  </span>
                  {step.title}
                </h3>
                <p className="leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="principles-heading" className="mb-16">
          <h2 id="principles-heading" className="text-3xl font-bold mb-8">
            Findings by WCAG principle
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principleFindings.map((group) => (
              <article
                key={group.principle}
                className="bg-seasalt text-raisin-black rounded-lg p-6 shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-3">{group.principle}</h3>
                <ul className="list-disc pl-6 space-y-2 leading-relaxed">
                  {group.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <SectionDivider />

        <section aria-labelledby="findings-heading" className="mb-16">
          <h2 id="findings-heading" className="text-3xl font-bold mb-3">
            Key issues in detail
          </h2>
          <p className="text-lg mb-8">
            The highest-impact barriers from the report. Code samples are
            anonymized, representative patterns rather than client source code.
          </p>

          {findings.map((finding, index) => (
            <article
              key={finding.id}
              aria-labelledby={`${finding.id}-heading`}
              className="bg-seasalt text-raisin-black rounded-lg p-6 sm:p-8 shadow-lg mb-10"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-raisin-black/80 mb-2">
                Issue #{index + 1}
              </p>
              <h3 id={`${finding.id}-heading`} className="text-2xl font-semibold mb-4">
                {finding.title}
              </h3>

              <dl className="space-y-3 mb-4">
                <div>
                  <dt className="font-semibold">WCAG success criteria</dt>
                  <dd>
                    <ul className="list-disc pl-6">
                      {finding.criteria.map((criterion) => (
                        <li key={criterion}>{criterion}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="font-semibold">Severity</dt>
                  <dd>
                    <SeverityBadge level={finding.severity} />
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">User impact</dt>
                  <dd className="leading-relaxed">{finding.impact}</dd>
                </div>
              </dl>

              <CodeBlock
                label="Problematic pattern"
                code={finding.problemCode}
                variant="problem"
              />
              <CodeBlock
                label="Recommended fix"
                code={finding.fixCode}
                variant="fix"
              />
            </article>
          ))}
        </section>

        <section aria-labelledby="priorities-heading" className="mb-16">
          <h2 id="priorities-heading" className="text-3xl font-bold mb-8">
            Remediation priorities
          </h2>
          <ol className="space-y-4">
            {remediationPriorities.map((step) => (
              <li
                key={step.title}
                className="bg-seasalt text-raisin-black rounded-lg p-6 shadow-lg border-l-4 border-carrot-orange"
              >
                <h3 className="text-xl font-semibold mb-1">{step.title}</h3>
                <p className="leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="cta-heading"
          className="bg-seasalt text-raisin-black rounded-lg p-8 shadow-lg border-l-4 border-carrot-orange text-center mb-16"
        >
          <h2 id="cta-heading" className="text-2xl font-semibold mb-4">
            Need an accessibility audit for your website or web app?
          </h2>
          <p className="text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Let&apos;s talk about how we can make your product WCAG 2.2
            compliant — from a focused audit to hands-on remediation with your
            team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:contact@jadach.dev?subject=Accessibility%20audit"
              className="inline-flex items-center gap-2 bg-carrot-orange text-raisin-black font-semibold text-lg px-8 py-4 rounded-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-carrot-orange focus:ring-offset-2"
            >
              Get in touch
            </a>
            {reportPdfUrl && (
              <a
                href={reportPdfUrl}
                download
                className="inline-flex items-center gap-2 bg-raisin-black text-seasalt font-semibold text-lg px-8 py-4 rounded-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-raisin-black focus:ring-offset-2"
              >
                Download full sample report (tagged PDF)
              </a>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
