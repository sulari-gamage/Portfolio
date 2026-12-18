// All your personal details live here.
// Edit this file to update the text on your site.
import {
  SiJavascript, SiC, SiPython, SiNextdotjs, SiReact, SiTailwindcss, SiHtml5,
  SiSpringboot, SiMongodb, SiMysql, SiPostgresql, SiFigma, SiGit, SiGithub,
  SiPostman, SiLinux, SiDocker, SiPrisma,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { TbApi, TbBrandVscode, TbBox } from "react-icons/tb";
import { LuGraduationCap, LuFlaskConical, LuBookOpen } from "react-icons/lu";

export const profile = {
  name: "Sulari Gamage",
  firstName: "Sulari",
  role: "Software Engineering Intern",
  focus: "Full-Stack · UI/UX · Problem Solving",
  location: "Colombo, Sri Lanka",
  email: "shamindigamage2@gmail.com",
  github: "https://github.com/sulari-gamage",
  linkedin: "https://www.linkedin.com/in/sulari-gamage-1845a8384/",
  // Put your photo in the public/ folder and write its name here, e.g. "/photo.jpg"
  photo: "/photo.jpg",
  // Put a resume PDF in the public/ folder and write its name here, e.g. "/Sulari-Gamage-CV.pdf"
  resume: "",
  intro:
    "Third-year IT undergraduate at the University of Moratuwa. I enjoy building full-stack web and mobile apps, from clean UI/UX to secure REST APIs, and turning ideas into real-world projects with my team.",
};

// The numbers shown under the hero
export const stats = [
  { value: "3.42", label: "CGPA", note: "out of 4.00" },
  { value: "7", label: "Projects", note: "web, mobile, AI & IoT" },
  { value: "20+", label: "Technologies", note: "languages, frameworks & tools" },
  { value: "5", label: "Certifications", note: "Coursera & CODL" },
];

export const education = [
  {
    icon: LuGraduationCap,
    level: "University",
    period: "2023 – Present",
    now: true,
    title: "University of Moratuwa",
    subtitle: "BSc (Hons.) in Information Technology",
    note: "3rd year · still learning",
    big: "3.42",
    bigLabel: "CGPA / 4.00",
  },
  {
    icon: LuFlaskConical,
    level: "Advanced Level",
    period: "2022 (2023)",
    title: "GCE Advanced Level",
    subtitle: "Physical Science Stream",
    big: "1.8441",
    bigLabel: "Z-score",
  },
  {
    icon: LuBookOpen,
    level: "Ordinary Level",
    period: "2017",
    title: "GCE Ordinary Level",
    subtitle: "Passed with Distinction",
    big: "9 A",
    bigLabel: "grades",
  },
];

export const skills = [
  {
    group: "Languages",
    items: [
      { name: "Java", icon: FaJava, color: "#e76f00" },
      { name: "JavaScript", icon: SiJavascript, color: "#e8c400" },
      { name: "Python", icon: SiPython, color: "#3776ab" },
      { name: "C", icon: SiC, color: "#5c6bc0" },
    ],
  },
  {
    group: "Web & Frameworks",
    items: [
      { name: "React", icon: SiReact, color: "#149eca" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "MySQL", icon: SiMysql, color: "#00758f" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
      { name: "Prisma ORM", icon: SiPrisma, color: "currentColor" },
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "currentColor" },
      { name: "Figma", icon: SiFigma, color: "#f24e1e" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
      { name: "VS Code", icon: TbBrandVscode, color: "#007acc" },
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Linux", icon: SiLinux, color: "currentColor" },
    ],
  },
  {
    group: "Concepts",
    items: [
      { name: "REST API", icon: TbApi, color: "#1d5fe0" },
      { name: "OOP", icon: TbBox, color: "#1d5fe0" },
    ],
  },
];

export const softSkills = ["Problem Solving", "Analytical Thinking", "Teamwork", "Leadership"];
export const spokenLanguages = ["English (Fluent)", "Sinhala (Native)"];

export const achievements = [
  {
    badge: "Finalist",
    title: "HaXtreme 5.0",
    org: "Faculty of Engineering, University of Ruhuna",
    type: "Hackathon",
  },
];

export const leadership = [
  {
    title: "Events Committee Member",
    org: "IEEE Computer Society Student Branch Chapter, University of Moratuwa",
  },
  { title: "Member", org: "Sasnaka Sansada Foundation, Hambantota District" },
];

export const certifications = [
  { title: "Linux Commands and Shell Scripting", org: "Coursera (IBM)" },
  { title: "Linear Data Structures and Trees", org: "Coursera (Codio)" },
  { title: "Git & GitHub", org: "Coursera" },
  { title: "Web Design for Beginners", org: "CODL, University of Moratuwa" },
  { title: "Python for Beginners", org: "CODL, University of Moratuwa" },
];
