/**
 * Projects data for portfolio
 * Externalized for better maintainability and reusability
 */

export const projectsData = [
  {
    title: "Accessibility Audit (Case Study)",
    description:
      "An accessibility conformance audit of an online assessment platform against WCAG 2.2 Level AA, covering anonymous, candidate and assessor views. Combined keyboard-only testing with Accessibility Insights, Lighthouse, WAVE and axe DevTools to uncover critical contrast, focus-visibility and semantic structure barriers. Delivered a prioritised remediation plan with code-level recommendations.",
    url: "/projects/wcag-audit-case-study",
    internal: true,
    ctaLabel: "Read Case Study",
    imageUrl: "/projects/wcag-audit.svg",
    imageFit: "contain",
    imageBg: "#2E2836",
    imageAlt: "Accessibility audit summary graphic: WCAG 2.2 AA findings grouped as Perceivable, Operable, Understandable and Robust",
  },
  {
    title: "Flufi",
    description:
      "Flufi connects people who want to help animals with concrete opportunities to get involved, shared by animal shelters, charities and community organisations. Developed as part of a Living Lab process at Jagiellonian University, it started as research and Figma prototyping with people working in animal welfare, then grew into a standalone web application that was deployed and iterated on based on volunteer feedback.",
    url: "https://flufi.pl",
    repoUrl: "https://github.com/magdalenajadach/flufi",
    imageUrl: "/projects/flufi.png",
    imageFit: "contain",
    imageBg: "#f0ebe2",
    imageAlt: "Flufi logo: a hand-drawn dog with the word flufi",
  },
  {
    title: "Medical Tracker",
    description:
      "The Medical Tracker is a web application designed to help users manage their health data effectively. Built with React and Node.js, it offers features like medication tracking, appointment scheduling, and health reminders.",
    url: "https://www.medicaltracker.co.uk/",
    imageUrl: "/projects/mt2.png",
    imageAlt: "Screenshot of Medical Tracker application showing user dashboard",
  },
  {
    title: "Code Editor",
    description:
      "The Raspberry Pi Code Editor is a browser-based platform designed to help young learners explore coding in an intuitive and interactive environment. Built with React for a responsive user interface and CodeMirror for powerful code editing functionality, it supports HTML and Python projects.",
    url: "https://editor.raspberrypi.org/en",
    imageUrl: "/projects/editor.png",
    imageAlt: "Screenshot of Raspberry Pi Code Editor interface showing code editing capabilities",
  },
  // {
  //   title: "Weather App",
  //   description:
  //     "Real-time weather forecasts using React and OpenWeatherMap API. Provides current conditions, hourly and 5-day forecasts, with an intuitive and responsive design.",
  //   url: "https://www.weather.jadach.dev",
  //   imageUrl: "/projects/weather.png",
  //   imageAlt: "Screenshot of Weather App displaying current weather conditions and forecast",
  // },
  {
    title: "Projects Site",
    description:
      "The Raspberry Pi Foundation's Projects site offers a wide range of free, accessible resources to help people learn coding, electronics, and digital making. As part of the team, I focused on enhancing accessibility for translations and ensuring seamless support for right-to-left languages, enabling a more inclusive experience for global users.",
    url: "https://projects.raspberrypi.org/en",
    imageUrl: "/projects/projects.png",
    imageAlt: "Screenshot of Raspberry Pi Projects site homepage showing learning resources",
  },
];
