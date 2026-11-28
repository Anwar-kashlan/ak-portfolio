import type { Content } from "./types";

// Shown until you save from /admin, and used by `npm run seed`. Based on the CV.
export const defaults: Content = {
  settings: {
    name: "Mohammed Anwar Kashlan", role: "Software Developer",
    headlineMain: "I build the software business", headlineAccent: "runs on.",
    intro: "ERP, POS and real-time platforms in React, Next.js and TypeScript. I turn complex business workflows into clean, fast interfaces and take them through production deployment.",
    location: "Damascus, Syria", email: "anwar98.kn@gmail.com", phone: "+963 947 143 283",
    github: "", linkedin: "https://www.linkedin.com/in/mohammed-anwar-kashlan", cvUrl: "",
    avatar: "", openToWork: true, yearsExperience: 3,
    nowBuilding: "Sahlisoft ERP Cloud, multi-tenant ERP interfaces", nowStudying: "Master's in Computer Science",
    theme: "blue", accent: "",
    seoDescription: "Mohammed Anwar Kashlan, software developer in Damascus building ERP, POS and real-time web platforms with React, Next.js and TypeScript.",
  },
  projects: [
    { id: "p1", title: "Sahlisoft POS", kind: "Desktop", summary: "Next.js point-of-sale packaged with Electron (Tauri supported): product browsing, cart, ticket/session management and checkout, with an offline workflow that syncs when the connection returns.", tags: "Next.js, Electron, TypeScript", year: "", link: "", featured: true,
      role: "Frontend developer", company: "Sahlisoft Company", timeline: "2025 –",
      approach: "Built the point-of-sale app with Next.js, packaged for desktop with Electron (Tauri is also supported).\nProduct browsing, cart, ticket/session management and checkout workflows.\nAn offline workflow keeps sales running without internet and syncs the data once the connection returns." },
    { id: "p2", title: "Sahlisoft ERP Cloud", kind: "ERP", summary: "Multi-tenant cloud ERP for sales, purchases, inventory, accounting, customers, suppliers and users.", tags: "React, React Query, TypeScript", year: "2025", link: "", featured: false,
      role: "Frontend developer", company: "Sahlisoft Company", timeline: "2025 – present",
      approach: "Contributed to the interfaces and workflows used to manage sales, purchases, inventory, accounting, customers, suppliers and users: complex forms, data tables and CRUD operations." },
    { id: "p3", title: "Sahlisoft Online", kind: "ERP", summary: "Web business management connected to Sahlisoft Accounting Desktop, syncing invoices, products, accounts and customers.", tags: "React, REST APIs", year: "", link: "", featured: false },
    { id: "p4", title: "Sard Platform", kind: "Real-time", summary: "Social platform with blogs, podcasts, voice-chat rooms and live streaming.", tags: "Socket.IO, WebRTC, React", year: "2024", link: "", featured: false,
      role: "Frontend developer", company: "Focus Digital Solutions", timeline: "2024",
      approach: "Implemented the interactive communication features, voice-chat rooms and live streaming, using Socket.IO and WebRTC." },
    { id: "p5", title: "EduST", kind: "Education", summary: "Learning platform connecting students and teachers in one place.", tags: "React, REST APIs", year: "", link: "", featured: false },
    { id: "p6", title: "Do-Calculate", kind: "Web", summary: "Added and tested new calculators on an existing Arabic online calculator platform.", tags: "JavaScript, HTML, CSS", year: "2023", link: "https://do-calculate.com", featured: false },
  ],
  experience: [
    { id: "e1", kind: "Job", role: "Web Developer", company: "Sahlisoft Company", start: "2025-01", end: "", summary: "ERP Cloud, POS and Sahlisoft Online." },
    { id: "e2", kind: "Education", role: "Master's in Computer Science", company: "Syrian Virtual University", start: "2024-10", end: "", summary: "In progress." },
    { id: "e3", kind: "Job", role: "Frontend Developer", company: "Focus Digital Solutions", start: "2024-01", end: "2024-11", summary: "Education, social and real-time communication platforms." },
    { id: "e4", kind: "Education", role: "B.Sc. Computer Technologies", company: "Damascus University", start: "", end: "2024-06", summary: "Applied Faculty." },
    { id: "e5", kind: "Job", role: "Frontend Developer (Remote)", company: "Do-Calculate", start: "2023-11", end: "2024-02", summary: "Added and tested calculators." },
  ],
  skills: [
    { id: "s1", name: "React.js", level: "Core" }, { id: "s2", name: "Next.js", level: "Core" },
    { id: "s3", name: "TypeScript", level: "Core" }, { id: "s4", name: "JavaScript", level: "Core" },
    { id: "s5", name: "Tailwind CSS", level: "Strong" }, { id: "s6", name: "React Query", level: "Strong" },
    { id: "s7", name: "Electron", level: "Strong" }, { id: "s8", name: "Socket.IO", level: "Strong" },
    { id: "s9", name: "WebRTC", level: "Strong" }, { id: "s10", name: "REST APIs", level: "Strong" },
    { id: "s11", name: "Git", level: "Strong" }, { id: "s12", name: "Linux / VPS", level: "Familiar" },
    { id: "s13", name: "Laravel", level: "Familiar" }, { id: "s14", name: "Figma", level: "Familiar" },
  ],
};
