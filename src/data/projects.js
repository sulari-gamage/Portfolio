// Add, remove or edit projects here. Each object becomes one slide.
// Leave github or live as "" to hide that button.
// Photos go in public/projects/ and are listed in "slides" (they play as a slideshow):
//   screen("/projects/x.jpg", "label")  a website screenshot in a browser window
//   phones("/projects/a.jpg", ...)       1 to 3 phone screenshots side by side
//   photo("/projects/x.jpg")             a real-life photo or poster, shown whole
// A project with no slides shows a coloured placeholder card.
import { LuGlobe, LuSmartphone, LuScissors, LuCpu, LuPackage, LuTrophy, LuFilm } from "react-icons/lu";

const screen = (src, label) => ({ type: "screen", src, label });
const phones = (...srcs) => ({ type: "phones", srcs });
const photo = (src) => ({ type: "photo", src });

export const projects = [
  {
    short: "SwiftDrop",
    title: "SwiftDrop",
    subtitle: "Parcel Delivery & Courier Management System",
    kind: "Full-stack web app · Team Byte Blasters",
    icon: LuPackage,
    gradient: "linear-gradient(135deg, #1d5fe0, #2fa8f5)",
    description:
      "A parcel delivery and courier management system for Sri Lanka, with separate areas for customers, merchants, couriers and admins. The backend is a Spring Boot modular monolith with a PostgreSQL database, and the web app is built with Next.js.",
    contribution:
      "Built the admin dashboard and the Zones & Pricing, Delivery Rates and Reports & Analytics pages, together with their admin-only REST endpoints. Also added the endpoint that emails merchants when an admin approves or rejects their registration.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "JWT"],
    slides: [
      // AI-generated posters first, then the customer journey, then the admin pages
      photo("/projects/swiftdrop-poster-doorstep.jpg"),
      photo("/projects/swiftdrop-poster-journey.jpg"),
      photo("/projects/swiftdrop-poster-shop.jpg"),
      photo("/projects/swiftdrop-poster-inside.jpg"),
      screen("/projects/swiftdrop-customer-overview.jpg", "swiftdrop · home"),
      screen("/projects/swiftdrop-create-delivery.jpg", "swiftdrop · create delivery"),
      screen("/projects/swiftdrop-tracking.jpg", "swiftdrop · track a parcel"),
      screen("/projects/swiftdrop-merchant-orders.jpg", "swiftdrop · merchant orders"),
      screen("/projects/swiftdrop-admin-overview.jpg", "swiftdrop · admin overview"),
      screen("/projects/swiftdrop-admin-reports.jpg", "swiftdrop · reports & analytics"),
    ],
    github: "https://github.com/SwiftDrop-Project/swiftdrop-frontend",
    live: "https://swiftdrop-uom.duckdns.org",
    liveLabel: "Visit site",
    status: "Ongoing",
  },
  {
    short: "School LMS",
    title: "School Management System",
    subtitle: "Learning Management System for Schools",
    kind: "Full-stack web app · Team project",
    icon: LuGlobe,
    gradient: "linear-gradient(135deg, #0b3a8f, #1d7fe0)",
    description:
      "A full-stack platform for student enrollment, academic records, attendance, fee management and AI-powered quiz generation with role-based access control.",
    contribution:
      "Developed the Admissions & Applicant Management module (Kanban-based status tracking) and the Parent Portal dashboards.",
    tech: ["React.js", "TypeScript", "Node.js/Deno", "MongoDB Atlas", "JWT", "Tailwind CSS"],
    slides: [
      // Login first, then the Parent Portal pages in sidebar order
      screen("/projects/lms-login.jpg", "school lms · login"),
      screen("/projects/lms-dashboard.jpg", "school lms · parent dashboard"),
      screen("/projects/lms-my-children.jpg", "school lms · my children"),
      screen("/projects/lms-enrollment.jpg", "school lms · enrollment"),
      screen("/projects/lms-application-tracking.jpg", "school lms · application tracking"),
      screen("/projects/lms-attendance.jpg", "school lms · attendance"),
      screen("/projects/lms-fees.jpg", "school lms · fees & payments"),
      screen("/projects/lms-announcements.jpg", "school lms · announcements"),
      screen("/projects/lms-timetable.jpg", "school lms · timetable"),
    ],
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
    slides: [
      // The first screen of each slide is shown in the middle, largest
      phones("/projects/boardinghub-login.jpg", "/projects/boardinghub-home.jpg", "/projects/boardinghub-search.jpg"),
      phones("/projects/boardinghub-favourites.jpg", "/projects/boardinghub-details.jpg", "/projects/boardinghub-properties.jpg"),
      phones("/projects/boardinghub-profile.jpg"),
    ],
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
    slides: [
      phones("/projects/scoreline-league.jpg", "/projects/scoreline-home.jpg", "/projects/scoreline-teams.jpg"),
      phones("/projects/scoreline-details.jpg", "/projects/scoreline-player.jpg", "/projects/scoreline-favourites.jpg"),
      phones("/projects/scoreline-home-2.jpg"),
    ],
    github: "https://github.com/sulari-gamage/Scoreline",
    live: "https://github.com/sulari-gamage/Scoreline/releases/latest",
    liveLabel: "Download APK",
    status: "",
  },
  {
    short: "CineNest",
    title: "CineNest",
    subtitle: "Film & Series Search Website",
    kind: "Web app · Individual project",
    icon: LuFilm,
    gradient: "linear-gradient(135deg, #0f2a4a, #1d6fb8)",
    screenBg: "#0d1f1a",
    description:
      "A website for finding films and series. Search with live suggestions, browse by genre, filter by type, genre, year and rating, open a details view with the plot, cast and an in-site trailer player, and save titles to a watchlist that stays in the browser.",
    contribution:
      "Built it on my own with plain HTML, CSS and JavaScript, using the OMDb API for film data and YouTube embeds for trailers.",
    tech: ["HTML", "CSS", "JavaScript", "OMDb API", "LocalStorage"],
    slides: [
      screen("/projects/cinenest-home.jpg", "cinenest · home"),
      screen("/projects/cinenest-explore.jpg", "cinenest · films to explore"),
      screen("/projects/cinenest-search.jpg", "cinenest · browse & search"),
      screen("/projects/cinenest.jpg", "cinenest · film details"),
      photo("/projects/cinenest-trailer.jpg"),
    ],
    github: "",
    live: "https://film-searcher-film-searcher.vercel.app",
    liveLabel: "Live demo",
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
    slides: [],
    github: "",
    live: "",
    liveLabel: "",
    status: "Ongoing",
  },
  {
    short: "CashMaster",
    title: "CashMaster 6688",
    subtitle: "AI-Powered Currency Recognition & Sorting System",
    kind: "AI + embedded hardware · Team project",
    icon: LuCpu,
    gradient: "linear-gradient(135deg, #0e5fb5, #22c1e8)",
    description:
      "An AI-powered system that recognizes banknotes in real time and automatically sorts notes and coins using computer vision and embedded hardware. Exhibited at FIT Expo 2025, University of Moratuwa.",
    contribution: "",
    tech: ["Python", "C/C++", "MobileNetV2", "TensorFlow Lite", "Raspberry Pi 4", "Arduino Uno", "IR Sensors", "Firebase"],
    slides: [
      photo("/projects/cashmaster.jpg"),
      photo("/projects/cashmaster-expo.jpg"),
      photo("/projects/cashmaster-sorter.jpg"),
      photo("/projects/cashmaster-wiring.jpg"),
      photo("/projects/cashmaster-team.jpg"),
    ],
    github: "",
    live: "",
    liveLabel: "",
    status: "",
  },
];
