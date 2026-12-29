import type { CvFile, Profile, Role, SkillGroup, Work } from "./types";

// All the words on the site live here. Edit this file to update it.

export const profile: Profile = {
  name: "Idunah Araneta",
  headline: "I’m Idunah, a frontend engineer building learning products, shops and internal tools",
  intro: "I work in React, TypeScript and Next.js, and I’m a Senior Software Engineer at Thrive Learning in the UK.",
  about: [
    "I’m the main frontend engineer in the Content squad at Thrive Learning, a learning platform used by enterprise organisations. I own frontend delivery, look after a legacy application and build internal tools.",
    "Before that I built headless commerce at DeeperThanBlue, and a component library at Simwood, where I worked fully remotely from Asia during UK hours.",
    "I care about clean architecture, good test setup and user experience. I also enjoy mentoring: I’ve supported a new junior developer and coached a QA engineer moving into frontend development.",
  ],
  email: "jojoannaraneta@gmail.com",
  linkedin: "linkedin.com/in/idunaharaneta",
  github: "github.com/ijoannaraneta",
  location: "United Kingdom, remote or hybrid",
};

// The first item is shown large on the home page.
export const work: Work[] = [
  {
    slug: "quizzes",
    title: "Quizzes and assessments for a learning platform",
    context: "Thrive Learning",
    teaser: "I led the frontend of a new feature for a major enterprise client, from research to release.",
    brief:
      "Thrive is a learning platform used by enterprise organisations. This feature brought quizzes and assessments to a major client.",
    contribution: [
      "Led the frontend work from start to finish.",
      "Took part in the research and made UX decisions before the build.",
      "Built the feature and saw it through to release.",
    ],
    tech: ["React", "TypeScript"],
    art: "quiz",
    tone: "pink",
  },
  {
    slug: "flight-tracker",
    title: "Philippines flight tracker",
    context: "Personal project",
    teaser: "A dashboard that records flight prices from the UK to Manila and Cebu every two days.",
    brief:
      "Flight prices change all the time, and a single search doesn’t show whether today’s price is a good one. I built a tracker that keeps the history.",
    contribution: [
      "Set up a scheduled GitHub Actions job that collects live prices every two days.",
      "Built a React dashboard with price charts, and filters for stops, airline and price.",
      "Added a safety rating for each airline.",
    ],
    tech: ["React", "TypeScript", "Vite", "Recharts", "GitHub Actions"],
    art: "flights",
    tone: "plum",
    codeUrl: "https://github.com/ijoannaraneta/philippines-flight-tracker",
  },
  {
    slug: "component-library",
    title: "A shared component library",
    context: "Simwood",
    teaser: "Reusable React components, documented in Storybook and used across internal apps.",
    brief: "Simwood’s teams rely on several internal apps. A shared library means each part is built once and reused.",
    contribution: [
      "Built the reusable components in React and TypeScript.",
      "Documented them in Storybook.",
      "Moved a PHP application to React, making it easier to maintain and extend.",
    ],
    tech: ["React", "TypeScript", "Storybook"],
    art: "library",
    tone: "blue",
  },
  {
    slug: "status-bot",
    title: "Calendar to Slack status bot",
    context: "Personal project",
    teaser: "Reads my calendar and sets my Slack status, so I don’t have to remember to.",
    brief: "Keeping a Slack status up to date by hand is easy to forget. My calendar already knows what I’m doing.",
    contribution: [
      "Matches the current calendar event to a status and emoji, and clears it afterwards.",
      "Turns on Do Not Disturb during focus time, meetings and interviews.",
      "Sends me the day’s schedule on weekday mornings.",
    ],
    tech: ["Next.js", "TypeScript", "Slack API", "Google Calendar API"],
    art: "status",
    tone: "yellow",
    codeUrl: "https://github.com/ijoannaraneta/joanna-slack-bot",
  },
  {
    slug: "headless-shop",
    title: "A headless online shop",
    context: "DeeperThanBlue",
    teaser: "The first version of a shop with a Next.js frontend and BigCommerce behind it.",
    brief:
      "In a headless shop, the frontend is separate from the commerce platform. This project was a first version (MVP) built that way.",
    contribution: [
      "Worked as a key developer on the build.",
      "Built the frontend with Next.js and Redux, on top of BigCommerce.",
      "Worked with design, back-end and project management to turn requirements into tested features.",
    ],
    tech: ["Next.js", "React", "Redux", "BigCommerce"],
    art: "shop",
    tone: "red",
  },
];

export const roles: Role[] = [
  { dates: "2024 to now", title: "Senior Software Engineer", organisation: "Thrive Learning" },
  { dates: "2022 to 2023", title: "Front End Developer", organisation: "DeeperThanBlue" },
  { dates: "2020 to 2022", title: "Junior Web Developer", organisation: "Simwood" },
];

export const skillGroups: SkillGroup[] = [
  { name: "Frontend", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Redux", "Storybook"] },
  { name: "Testing and tooling", skills: ["Jest", "React Testing Library", "API mocking", "Node.js", "Git", "CI/CD"] },
  { name: "APIs and platforms", skills: ["GraphQL", "REST", "BigCommerce", "Slack API"] },
];

// To update the CV, replace these files in public/files and keep the names.
export const cvFiles: CvFile[] = [
  { format: "PDF", description: "Best for reading and printing", path: "/files/Idunah-Araneta-CV.pdf" },
  { format: "Word", description: "Editable .docx", path: "/files/Idunah-Araneta-CV.docx" },
  { format: "plain text", description: "For application forms", path: "/files/Idunah-Araneta-CV.txt" },
];
