/**
 * Accessibility audit case study content, based on the anonymized
 * "Accessibility conformance report" (initial evaluation, March 2026).
 * Kept separate from the page so copy can be edited without touching layout.
 */

export const caseStudyMeta = {
  title: "Accessibility Conformance Audit",
  subtitle: "Online assessment platform — anonymized case study",
  intro:
    "An initial accessibility evaluation of a web application against WCAG 2.2 Level AA. I tested three role-based views of the product — anonymous, candidate and assessor — combining keyboard-only testing, assistive technology checks and automated tooling to find the barriers that stop people from completing their tasks.",
};

export const executiveSummary = [
  { label: "Standard", value: "WCAG 2.2 Level AA" },
  { label: "Audit type", value: "Initial accessibility evaluation" },
  { label: "Date", value: "March 2026" },
  {
    label: "Scope",
    value: "Three versions of the application: anonymous, candidate and assessor views",
  },
  {
    label: "Focus areas",
    value:
      "Keyboard accessibility, screen reader compatibility, semantic structure & ARIA usage, visual accessibility (contrast, focus indicators)",
  },
  {
    label: "Tools",
    value:
      "Keyboard-only testing, Accessibility Insights for Web, Lighthouse, WAVE, axe DevTools",
  },
  {
    label: "Outcome",
    value:
      "Critical and serious barriers found in colour contrast, keyboard focus visibility and semantic structure, with a prioritised remediation plan",
  },
];

export const methodology = [
  {
    title: "Manual keyboard testing",
    description:
      "Keyboard-only navigation to simulate real-world use: logical focus order, visible focus indicators, access to every interactive element, Enter/Space operability and keyboard traps. This uncovers the usability issues automated tools cannot detect.",
  },
  {
    title: "Accessibility Insights for Web",
    description:
      "FastPass checks for a quick baseline, plus Tab Stops visualisation to map the real focus path through each view.",
  },
  {
    title: "Lighthouse (Chrome DevTools)",
    description:
      "Structural and ARIA validation alongside colour contrast analysis.",
  },
  {
    title: "WAVE & axe DevTools",
    description:
      "Labelling, structural and contrast errors (WAVE), and ARIA misuse and common WCAG violations (axe), cross-checked against the manual results.",
  },
];

export const principleFindings = [
  {
    principle: "Perceivable",
    points: [
      "Contrast ratios below 4.5:1 for normal text and 3:1 for large text",
      "Information conveyed by colour alone, without a text alternative",
    ],
  },
  {
    principle: "Operable",
    points: [
      "Interactive elements without a visible focus indicator",
      "Keyboard traps and components that cannot be reached by keyboard",
      "Missing skip links and landmark regions for efficient navigation",
    ],
  },
  {
    principle: "Understandable",
    points: [
      "Inconsistent labelling of form controls",
      "Missing or unclear error identification",
    ],
  },
  {
    principle: "Robust",
    points: [
      "ARIA attributes used incorrectly or missing required values",
      "Buttons, links and icons without an accessible name",
    ],
  },
];

/**
 * Code snippets are representative, anonymized patterns written for this
 * case study — not copied from the client codebase.
 */
export const findings = [
  {
    id: "focus-indicator",
    title: "Button has no visible focus indicator",
    criteria: [
      "2.4.7 Focus Visible (Level AA)",
      "1.4.11 Non-text Contrast (Level AA)",
    ],
    severity: "Critical",
    impact:
      "Keyboard users cannot tell where they are in the interface. With the focus outline removed, they lose their place when they tab to the button, which leads to navigation errors and tasks left unfinished.",
    problemCode: `.btn:focus {
  outline: none;
}`,
    fixCode: `/* Keep a clear indicator for keyboard users only */
.btn:focus-visible {
  outline: 3px solid #1d4ed8; /* at least 3:1 against adjacent colours */
  outline-offset: 2px;
}`,
  },
  {
    id: "colour-contrast",
    title: "Insufficient colour contrast in standard UI and error states",
    criteria: [
      "1.4.3 Contrast (Minimum) (Level AA)",
      "1.4.1 Use of Color (Level A)",
      "3.3.1 Error Identification (Level A)",
    ],
    severity: "Serious",
    impact:
      "Low-contrast text and red-only error styling make content hard to read for users with low vision and impossible to interpret for people with colour vision deficiencies — they cannot identify interactive elements or understand validation feedback.",
    problemCode: `<input class="input input--error" />
<span class="error" style="color: #ff8a8a">Invalid</span>`,
    fixCode: `<input
  id="email"
  aria-invalid="true"
  aria-describedby="email-error"
/>
<p id="email-error" class="error"><!-- #b91c1c: 6.5:1 on white -->
  <span aria-hidden="true">⚠</span>
  Enter an email address in the correct format, like name@example.com
</p>`,
  },
  {
    id: "form-labels",
    title: "Form labels are not associated with their inputs",
    criteria: [
      "1.3.1 Info and Relationships (Level A)",
      "3.3.2 Labels or Instructions (Level A)",
      "4.1.2 Name, Role, Value (Level A)",
    ],
    severity: "Serious",
    impact:
      "Screen readers announce the fields without a name, so users cannot tell what information each input expects. Clicking the visible label also does not move focus to the field.",
    problemCode: `<div class="label">Full name</div>
<input type="text" />`,
    fixCode: `<label for="full-name">Full name</label>
<input id="full-name" type="text" autocomplete="name" />`,
  },
  {
    id: "heading-structure",
    title: "No proper heading hierarchy or landmark structure",
    criteria: [
      "1.3.1 Info and Relationships (Level A)",
      "2.4.1 Bypass Blocks (Level A)",
      "2.4.6 Headings and Labels (Level AA)",
    ],
    severity: "Serious",
    impact:
      "Without headings and landmarks, screen reader users cannot get an overview of the page or jump to the content they need. They have to move through everything line by line, which makes navigation slow and, in places, unusable.",
    problemCode: `<div class="page-title">Assessment overview</div>
<div class="section-title">Your submissions</div>`,
    fixCode: `<a class="skip-link" href="#main">Skip to main content</a>
<header>…</header>
<main id="main">
  <h1>Assessment overview</h1>
  <section aria-labelledby="submissions-heading">
    <h2 id="submissions-heading">Your submissions</h2>
  </section>
</main>`,
  },
];

export const remediationPriorities = [
  {
    title: "Immediate",
    description:
      "Fix colour contrast and keyboard focus visibility — the barriers with the highest impact on low-vision and keyboard users.",
  },
  {
    title: "Next",
    description:
      "Improve semantic markup and document structure: associate labels, add a heading hierarchy, landmarks and skip links, and correct ARIA usage.",
  },
];

/**
 * Set to a path in /public (e.g. "/reports/accessibility-audit-sample.pdf")
 * once a tagged, anonymized PDF is ready. The download button is hidden while null.
 */
export const reportPdfUrl = null;
