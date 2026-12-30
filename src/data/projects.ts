export type TechId =
  | "flutter"
  | "dart"
  | "nodejs"
  | "express"
  | "oracle"
  | "firebase";

export type ProjectTech = {
  id: TechId;
  name: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectMeta = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  date: string;
  badges?: string[];
  achievements?: string[];
  image: string;
  cover?: "full" | "framed";
  description: string;
  story: string | string[];
  meta?: ProjectMeta[];
  stack?: ProjectTech[];
  features?: ProjectFeature[];
  screenshots: string[];
  github?: string;
};

const folder = "/assets/projects/agent-tracker/";

// Urutkan dari project terbaru (paling atas) ke project terlama (paling bawah).
// Ubah field `date` pada tiap project sesuai tanggal/periode aslinya.
export const projects: Project[] = [
  {
    slug: "agent-intelligence-tracker",
    title: "Agent Intelligence Tracker",
    category: "Mobile app",
    year: "2026",
    date: "Oct 2026 — Present",
    badges: ["Internship"],
    achievements: [
      "First hands-on experience integrating enterprise Oracle Database master records through a Node.js & Express REST API.",
      "Deepened Flutter & Dart skills by implementing persistent Android background GPS tracking with adaptive movement sampling.",
      "Built interactive ArcGIS street maps, role-based hierarchy dashboards, and Firebase Cloud Messaging (FCM) notifications.",
    ],
    image: folder + "ait1.jpeg",
    cover: "full",
    description:
      "Agent Intelligence Tracker is an Android mobile application for PT Asuransi Jiwa Syariah Bumiputera that enables management to monitor agents' field locations in real time while managing self-assigned daily tasks and the branch office directory all in one place.",
    story: [
      "Developed during my internship at PT Asuransi Jiwa Syariah Bumiputera, Agent Intelligence Tracker is an Android application built to help marketing leadership monitor field agents and coordinate daily operations in one unified mobile workspace.",
      "In day-to-day insurance marketing, field coordination often relies on scattered chat updates. The app brings together the three signals supervisors need most when reviewing field activity, an agent’s latest GPS position, live tracking connection status, and daily task punctuality, while giving agents a dedicated tool to manage their own schedules and branch contacts.",
      "I built the mobile client with Flutter and Dart alongside a Node.js and Express REST API integrated with the company’s existing Oracle Database master records for agents and Sharia branch offices. Building it gave me my first hands-on experience with enterprise Oracle schemas, persistent Android background location services, and interactive ArcGIS map layers.",
    ],
    meta: [
      {
        label: "Context",
        value: "Internship — PT Asuransi Jiwa Syariah Bumiputera",
      },
      {
        label: "Platform",
        value: "Android Mobile App",
      },
    ],
    stack: [
      { id: "flutter", name: "Flutter" },
      { id: "dart", name: "Dart" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express" },
      { id: "oracle", name: "Oracle Database" },
      { id: "firebase", name: "Firebase (FCM)" },
    ],
    features: [
      {
        title: "Adaptive Background GPS Tracking",
        description:
          "Starts automatically after login via a persistent Android foreground service. Sampling intervals adapt dynamically to movement mode (stationary, walking, or driving), marking agents offline after two minutes without updates and flagging mock locations or implausible speed jumps.",
      },
      {
        title: "Role-Based Dashboards & Team Scope",
        description:
          "Tailors menus and monitoring visibility to the agency hierarchy—from field agents (Wakil Agen) managing personal tasks to supervisors, managers, directors, and marketing heads overseeing agents within their branch scope.",
      },
      {
        title: "Live Agent & Branch Office Map",
        description:
          "Displays active agents and Sharia branch offices on an interactive ArcGIS street map with custom presence markers, reverse-geocoded location details, and quick camera centering.",
      },
      {
        title: "Daily Task Scheduling & Punctuality Timeline",
        description:
          "Lets agents organize daily tasks on a calendar, filter by period, and track progress on a creation-to-completion timeline with color-coded deadline indicators, while supervisors inspect team tasks in read-only mode.",
      },
      {
        title: "Agent & Branch Directory with WhatsApp Follow-Up",
        description:
          "Connects to Oracle master data to search and filter registered agents (by online presence or role) and branch offices, complete with one-tap WhatsApp shortcuts for quick field follow-up.",
      },
      {
        title: "Profile Management & Photo Cropping",
        description:
          "Allows agents to update their profile details and upload profile photos using an in-app image cropper validated and stored by the backend service.",
      },
      {
        title: "Push Notifications & In-App Release Notes",
        description:
          "Integrates Firebase Cloud Messaging (FCM) with Android local notifications for foreground and background alerts, alongside a version-aware changelog dialog accessible from the dashboard.",
      },
    ],
    screenshots: [2, 3, 4].map((i) => folder + "screenshot/ait" + i + ".jpeg"),
    github: "https://github.com/senzxc/agent-inteligence",
  },
  {
    slug: "ford-digital-academy",
    title: "Ford Digital Academy",
    category: "Website",
    year: "2025",
    date: "Jul 2025 - May 2026",
    badges: ["Education", "Student"],
    achievements: [
      "Designed a structured monthly tuition (SPP) billing workflow tailored to school administrative routines.",
      "Practiced clean frontend architecture and responsive interface design for everyday academic operations.",
    ],
    image: "/ford-academy.svg",
    description:
      "A monthly tuition payment system for SMA Ford Digital Academy.",
    story:
      "At SMA Ford Digital Academy, tuition payments follow a monthly cycle. I built this project around that routine, focusing on how the school handles recurring student fees, known in Indonesia as SPP.",
    screenshots: [],
    github: "https://github.com/senzxc/company-profile",
  },
];
