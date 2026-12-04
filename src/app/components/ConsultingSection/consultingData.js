/**
 * Consulting services data
 * Externalized for better maintainability
 */

export const consultingServices = [
  {
    title: "Frontend development & UX",
    points: [
      "Build responsive, accessible web applications using React, and modern frontend frameworks",
      "Design and implement intuitive user interfaces that prioritize user experience and accessibility",
      "Collaborate with product teams to define feature specifications and technical requirements",
      "Optimize application performance and ensure cross-browser compatibility",
    ],
  },
  {
    title: "Accessibility & Quality",
    points: [
      "Ensure WCAG compliance and implement accessibility best practices across all user interfaces",
      "Establish automated testing strategies and continuous integration workflows",
      {
        text: "Conduct accessibility audits and provide actionable recommendations",
        link: {
          href: "/projects/wcag-audit-case-study",
          label: "View sample audit report",
        },
      },
      "Support teams with sprint planning, risk identification, and technical documentation",
    ],
  },
];

export const additionalInfo = {
  title: "Flexible engagement & Collaboration",
  description:
    "Available for both short-term projects and ongoing engagements. Open to exploring opportunities in frontend development, UX design, accessibility consulting, and technical documentation.",
};
