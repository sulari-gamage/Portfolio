// All your personal details live here.
// Edit this file to update the text on your site.
import {
  SiJavascript, SiTypescript, SiC, SiPython, SiNextdotjs, SiReact, SiTailwindcss,
  SiHtml5, SiCss, SiExpo, SiNodedotjs, SiSpringboot, SiMongodb, SiMysql,
  SiPostgresql, SiFirebase, SiTensorflow, SiRaspberrypi, SiArduino,
  SiFigma, SiGit, SiGithub, SiPostman, SiLinux, SiDocker,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { TbApi, TbBrandReactNative } from "react-icons/tb";
import { LuGraduationCap, LuFlaskConical, LuBookOpen } from "react-icons/lu";

export const profile = {
  name: "Sulari Gamage",
  firstName: "Sulari",
  role: "Software Engineering Intern",
  // Typed one after another after "Aspiring" at the top of the page
  roles: ["Software Engineering Intern", "Full-Stack Developer", "Mobile App Developer", "UI/UX Designer"],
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
  { value: "25+", label: "Technologies", note: "languages, frameworks & tools" },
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
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "Python", icon: SiPython, color: "#3776ab" },
      { name: "C", icon: SiC, color: "#5c6bc0" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#149eca" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", icon: SiCss, color: "#1572b6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
    ],
  },
  {
    group: "Mobile",
    items: [
      { name: "React Native", icon: TbBrandReactNative, color: "#149eca" },
      { name: "Expo", icon: SiExpo, color: "currentColor" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "REST API", icon: TbApi, color: "#1d5fe0" },
    ],
  },
  {
    group: "Databases & Cloud",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
      { name: "MySQL", icon: SiMysql, color: "#00758f" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "Firebase", icon: SiFirebase, color: "#ffca28" },
    ],
  },
  {
    group: "AI & Hardware",
    items: [
      { name: "TensorFlow", icon: SiTensorflow, color: "#ff6f00" },
      { name: "Raspberry Pi", icon: SiRaspberrypi, color: "#c51a4a" },
      { name: "Arduino", icon: SiArduino, color: "#00878f" },
    ],
  },
  {
    group: "Tools & Platforms",
    items: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "currentColor" },
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
      { name: "Figma", icon: SiFigma, color: "#f24e1e" },
      { name: "Linux", icon: SiLinux, color: "currentColor" },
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
