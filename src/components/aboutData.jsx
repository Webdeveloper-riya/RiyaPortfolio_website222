
import { Briefcase, GraduationCap, Award } from "lucide-react";
// logos frontend technology
import HTML from "../assets/logos/HTML.png";
import ReactLogo from "../assets/logos/React.png";
import CSS from "../assets/logos/CSS3_logo.svg";
import TailwindLogo from "../assets/logos/Tailwind_CSS_Logo.svg.png";
// logos backend technology
import ExpressLogo from "../assets/logos/express-js.png";
import MongoLogo from "../assets/logos/Mongodb.png";
import NodeLogo from "../assets/logos/nodejs.jpg";
import SQLLogo from "../assets/logos/SQL.png";
// logos programming languages
import JSLogo from "../assets/logos/JS.png";
import CPluseLogo from "../assets/logos/C++.png";
import C_Logo from "../assets/logos/C_Logo.png";
// Tools and Skills
import VSCodeLogo from "../assets/logos/VSlogo.png";
import GitLogo from "../assets/logos/Git.jpg";
import GitHubLogo from "../assets/logos/gitHub.png";
import FigmaLogo from "../assets/logos/Figma.png";
import CanvaLogo from "../assets/logos/Canva.jpg";

/* ----------------- Experience Data ----------------- */
export const experienceData = [
  {
    title: "Web Development Intern - OctaNet Services Pvt. Ltd.",
    year: "2024",
    desc: "Worked on web development projects, gaining hands-on experience in front-end and back-end technologies.",
  },
  {
    title: "Web Development Intern - Encryptix",
    year: "Jun 2024 - Jul 2024",
    desc: "Completed a 4-week virtual internship focused on building and optimizing web applications.",
  },
  {
  title: "Web Development Intern - Manasavi Technologies Pvt. Ltd, Bhopal",
  year: "Oct 2024 - Dec 2024",
  desc: "Worked as a React Developer intern for 2 months, where I contributed to building and optimizing web applications. Primarily focused on frontend development using React, while also assisting with backend tasks when needed to support full-stack development.",
}

];

/* ----------------- Education Data ----------------- */
export const educationData = [
  {
    title: "BTech in Computer Science - SRK University Bhopal",
    year: "2021-2025",
    desc: "Specialized in software engineering concepts with a focus on accessibility and inclusive practices.",
  },
];

/* ----------------- Certifications Data ----------------- */
export const certificationData = [
  {
  title: "C & C++ Programming Languages",
  year: "2023",
  desc: "Demonstrated strong foundations in problem-solving, data structures, and system-level programming using C and C++."
},
{
  title: "Full Stack Development (MERN Stack)",
  year: "2024",
  desc: "Gained expertise in building dynamic, scalable web applications using MongoDB, Express.js, React, and Node.js."
}

];

/* ----------------- Tabs ----------------- */
export const tabs = [
  { key: "experience", label: "Experience", icon: <Briefcase className="w-5 h-5" /> },
  { key: "education", label: "Education", icon: <GraduationCap className="w-5 h-5" /> },
  { key: "certifications", label: "Certifications", icon: <Award className="w-5 h-5" /> },
];

/* ----------------- Skills Data ----------------- */
export const skillsData = {
  Frontend: [
    { name: "HTML", percent: "90%", width: "w-[90%]", logo:HTML  },
    { name: "React", percent: "90%", width: "w-[90%]", logo: ReactLogo },
    { name: "CSS", percent: "85%", width: "w-[85%]", logo: CSS },
    { name: "Tailwind CSS", percent: "95%", width: "w-[95%]", logo: TailwindLogo },
  ],
  Backend: [
    { name: "Node.js", percent: "88%", width: "w-[88%]", logo: NodeLogo },
    { name: "Express.js", percent: "85%", width: "w-[85%]", logo: ExpressLogo },
    { name: "MongoDB", percent: "82%", width: "w-[82%]", logo: MongoLogo },
    { name: "SQL", percent: "78%", width: "w-[78%]", logo: SQLLogo },
  ],
  "Programming Languages": [
    { name: "JavaScript", percent: "70%", width: "w-[70%]", logo: JSLogo },
    { name: "C", percent: "50%", width: "w-[50%]", logo: C_Logo },
    { name: "C++", percent: "60%", width: "w-[60%]", logo: CPluseLogo },
  ],
  Tools: [
    { name: "Visual Studio Code", percent: "95%", width: "w-[95%]", logo: VSCodeLogo },
    { name: "Git", percent: "90%", width: "w-[90%]", logo: GitLogo },
    { name: "GitHub", percent: "92%", width: "w-[92%]", logo: GitHubLogo },
    { name: "Figma", percent: "85%", width: "w-[85%]", logo: FigmaLogo },
    { name: "Canva", percent: "85%", width: "w-[85%]", logo: CanvaLogo },
  ],
  "Languages": [
    { name: "Hindi", percent: "native", width: "w-[90%]",  },
    { name: "English", percent: "intermediate", width: "w-[50%]",  },
    { name: "Marathi", percent: "native", width: "w-[90%]",  },
     { name: "Japanese", percent: "Beginner", width: "w-[10%]", },
  ],
};
