const folder = "/assets/projects/agent-tracker/";
export const projects = [
  {
    slug: "ford-digital-academy",
    title: "Ford Digital Academy",
    category: "School payments",
    image: "/ford-academy.svg",
    description:
      "A monthly tuition payment system for SMA Ford Digital Academy.",
    story:
      "At SMA Ford Digital Academy, tuition payments follow a monthly cycle. I built this project around that routine, focusing on how the school handles recurring student fees, known in Indonesia as SPP.",
    screenshots: [] as string[],
    github: "https://github.com/senzxc/company-profile",
  },
  {
    slug: "agent-intelligence-tracker",
    title: "Agent Intelligence Tracker",
    category: "Mobile app",
    image: folder + "ait1.jpeg",
    description:
      "A mobile app for tracking agents at PT Asuransi Jiwa Syariah Bumiputera.",
    story:
      "I developed Agent Intelligence Tracker during my internship at PT Asuransi Jiwa Syariah Bumiputera. The app brings task schedules, agent profiles and a map into one mobile workspace. Building it gave me my first experience with Oracle Database and a chance to explore Flutter in depth.",
    screenshots: [2, 3, 4].map((i) => folder + "screenshot/ait" + i + ".jpeg"),
    github: "https://github.com/senzxc/agent-inteligence",
  },
];
