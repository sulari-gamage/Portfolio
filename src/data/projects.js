// Add, remove or edit projects here. Each object becomes one slide.
// Leave github or live as "" to hide that button.
// Screenshots go in public/projects/:
//   image:  one wide screenshot (web apps), e.g. "/projects/name.jpg"
//   phones: up to 3 tall phone screenshots (mobile apps)
import { LuGlobe, LuSmartphone, LuScissors, LuCpu, LuPackage, LuTrophy } from "react-icons/lu";

export const projects = [
  {
    short: "SwiftDrop",
    title: "SwiftDrop",
    subtitle: "Parcel Delivery & Courier Management System",
    kind: "Full-stack web app · Team project",
    icon: LuPackage,
    gradient: "linear-gradient(135deg, #1d5fe0, #2fa8f5)",
    description:
      "A parcel delivery and courier management system for Sri Lanka, with separate areas for customers, merchants, couriers and admins. The backend is a Spring Boot modular monolith with a PostgreSQL database, and the web app is built with Next.js.",
    contribution:
      "Built the admin dashboard and the Zones & Pricing, Delivery Rates and Reports & Analytics pages, together with their admin-only REST endpoints. Also added the endpoint that emails merchants when an admin approves or rejects their registration.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "JWT"],
    image: "/projects/swiftdrop.jpg",
    phones: [],
    github: "https://github.com/SwiftDrop-Project/swiftdrop-frontend",
    live: "",
    liveLabel: "",
    status: "Ongoing",
  },
  {
    short: "School MS",
    title: "School Management System",
    subtitle: "Web-Based Education Platform",
    kind: "Full-stack web app · Team project",
    icon: LuGlobe,
    gradient: "linear-gradient(135deg, #0b3a8f, #1d7fe0)",
    description:
      "A full-stack platform for student enrollment, academic records, attendance, fee management and AI-powered quiz generation with role-based access control.",
    contribution:
      "Developed the Admissions & Applicant Management module (Kanban-based status tracking) and the Parent Portal dashboards.",
    tech: ["React.js", "TypeScript", "Node.js/Deno", "MongoDB Atlas", "JWT", "Tailwind CSS"],
    image: "",
    phones: [],
    github: "",
    live: "",
    liveLabel: "",
    status: "",
  },
  {
    short: "BoardingHub",
    title: "BoardingHub",
    subtitle: "Boarding Place Finder & Booking App",
    kind: "Mobile app",
    icon: LuSmartphone,
    gradient: "linear-gradient(135deg, #2f6bff, #6fb8ff)",
    description:
      "A mobile platform where seekers search, filter and book boarding places, owners manage listings, rooms and booking requests, and admins approve listings and manage users. Seekers can contact owners directly by WhatsApp or phone.",
    contribution:
      "Built the React Native frontend and integrated Spring Boot REST APIs secured with JWT and role-based access control.",
    tech: ["React Native", "Expo", "Spring Boot", "Spring Security", "PostgreSQL", "JWT", "Cloudinary"],
    image: "",
    phones: [],
    github: "https://github.com/sulari-gamage/BoardingHub",
    live: "",
    liveLabel: "",
    status: "",
  },
  {
    short: "Scoreline",
    title: "Scoreline",
    subtitle: "Sports Discovery Mobile App",
    kind: "Android app · Individual project",
    icon: LuTrophy,
    gradient: "linear-gradient(135deg, #1d4ed8, #60a5fa)",
    description:
      "A React Native app for discovering sports, leagues, teams and players across six sports. Users sign in, browse leagues, follow live league tables, save favourites, and add personal notes and a photo to anything they've saved. Includes dark mode.",
    contribution:
      "Built it on my own. Stored the login token securely in the device Keychain, kept the app within the sports API's rate limit with request queuing, caching and automatic retries, and cut image data by about two thirds by loading smaller images.",
    tech: ["React Native", "TypeScript", "Redux Toolkit", "RTK Query", "React Navigation", "React Hook Form", "Zod"],
    image: "",
    phones: ["/projects/scoreline-league.jpg", "/projects/scoreline-home.jpg", "/projects/scoreline-details.jpg"],
    github: "https://github.com/sulari-gamage/Scoreline",
    live: "https://github.com/sulari-gamage/Scoreline/releases/latest",
    liveLabel: "Download APK",
    status: "",
  },
  {
    short: "Saloon Muthu",
    title: "Saloon Muthu",
    subtitle: "Web-Based Saloon Management System",
    kind: "Full-stack web app",
    icon: LuScissors,
    gradient: "linear-gradient(135deg, #1e40af, #38bdf8)",
    description:
      "A full-stack web application for online appointment booking, service and product catalogues, shopping cart and order management, staff management, and an admin dashboard for monitoring business performance.",
    contribution: "",
    tech: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
    image: "",
    phones: [],
    github: "",
    live: "",
    liveLabel: "",
    status: "Ongoing",
  },
  {
    short: "CashMaster",
    title: "CashMaster 6688",
    subtitle: "AI-Powered Currency Recognition & Sorting System",
    kind: "AI + embedded hardware",
    icon: LuCpu,
    gradient: "linear-gradient(135deg, #0e5fb5, #22c1e8)",
    description:
      "An AI-powered system that recognizes banknotes in real time and automatically sorts notes and coins using computer vision and embedded hardware.",
    contribution: "",
    tech: ["Python", "C/C++", "MobileNetV2", "TensorFlow Lite", "Raspberry Pi 4", "Arduino Uno", "IR Sensors", "Firebase"],
    image: "",
    phones: [],
    github: "",
    live: "",
    liveLabel: "",
    status: "",
  },
];
