
// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { BsArrowLeft, BsArrowRight, BsGithub } from "react-icons/bs";
// // project images
// import chatapp from "../assets/Projects/chatapp.png";
// // import Bookstore from "../assets/Projects/Bookstore.png";
// // import dentice from "../assets/Projects/dentice.png";
// // import invoicemanagement from "../assets/Projects/invoicemanagement.png";
// // import jhEngine from "../assets/Projects/jhEngine.png";
// // import jobBoard from "../assets/Projects/jobBoard.png";
// // import todo from "../assets/Projects/todo.png";

// const Projects = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const projects = [
//     {
//       title: "Saint Antönien",
//       technologies: "React, Tailwind CSS, Framer Motion",
//       src: chatapp,
//       github: "https://github.com/yourusername/nagano-prefecture"
//     },
//     {
//       title: "Nagano Prefecture",
//       technologies: "Next.js, TypeScript, Tailwind",
//       // src:Bookstore,
//       github: "https://github.com/yourusername/nagano-prefecture"
//     },
//     {
//       title: "Marrakech Merzouga",
//       technologies: "Vue.js, SCSS, GSAP",
//       // src: dentice,
//       github: "https://github.com/yourusername/marrakech-merzouga"
//     },
//     {
//       title: "Yosemite National Park",
//       technologies: "React, Node.js, Express",
//       // src: invoicemanagement,
//       github: "https://github.com/yourusername/yosemite"
//     },
//     {
//       title: "Paris",
//       technologies: "Angular, Firebase, Tailwind",
//       // src:jhEngine,
//       github: "https://github.com/yourusername/paris"
//     },
//     {
//       title: "New York City",
//       technologies: "React Native, Expo, Redux",
//       // src: jobBoard,
//       github: "https://github.com/yourusername/newyork"
//     }
//     , {
//       title: "New York City",
//       technologies: "React Native, Expo, Redux",
//       // src: todo,
//       github: "https://github.com/yourusername/newyork"
//     }
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % projects.length);
//     }, 6000);
//     return () => clearInterval(interval);
//   }, [projects.length]);

//   const visibleCards = projects
//     .slice(activeIndex, activeIndex + 3)
//     .concat(
//       activeIndex + 3 > projects.length
//         ? projects.slice(0, (activeIndex + 3) % projects.length)
//         : []
//     );

//   return (
//     <section className="relative w-full h-[75vh] md:h-[70vh] overflow-hidden bg-black rounded-lg">
//       {/* Section Heading */}
//       <div className="absolute top-5 md:top-8 w-full text-center z-20">
//         <h2 className="text-white text-2xl md:text-4xl font-bold drop-shadow-lg">
//           My Projects
//         </h2>
//       </div>

//       {/* Background */}
//       <AnimatePresence mode="wait">
//         <motion.img
//           key={activeIndex}
//           src={projects[activeIndex].src}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 1 }}
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//       </AnimatePresence>

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/60"></div>

//       {/* Content Wrapper */}
//       <div className="relative z-10 w-full h-full flex flex-col justify-between p-5 md:p-10">
//         {/* Hero Text */}
//         <div className="max-w-xs md:max-w-md lg:max-w-lg mt-auto mb-auto">
//           <h3 className="text-xl md:text-3xl lg:text-4xl font-semibold text-white">
//             {projects[activeIndex].title}
//           </h3>
//           <p className="mt-2 md:mt-3 text-gray-200 text-sm md:text-base">
//             {projects[activeIndex].technologies}
//           </p>

//           {/* GitHub Button */}
//           <a
//             href={projects[activeIndex].github}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 mt-3 px-3 py-2 bg-white/20 hover:bg-white/40 rounded-lg text-white text-sm md:text-base"
//           >
//             <BsGithub className="text-lg md:text-xl" />
//             View Code
//           </a>
//         </div>

//         {/* Bottom Row: Cards + Arrows */}
//         <div className="flex justify-between items-end">
//           {/* Navigation Arrows */}
//           <div className="flex gap-3">
//             <button
//               onClick={() =>
//                 setActiveIndex(
//                   (activeIndex - 1 + projects.length) % projects.length
//                 )
//               }
//               className="p-2 md:p-3 bg-white/20 hover:bg-white/40 rounded-full text-white"
//             >
//               <BsArrowLeft />
//             </button>
//             <button
//               onClick={() => setActiveIndex((activeIndex + 1) % projects.length)}
//               className="p-2 md:p-3 bg-white/20 hover:bg-white/40 rounded-full text-white"
//             >
//               <BsArrowRight />
//             </button>
//           </div>

//           {/* Cards */}
//           <motion.div
//             className="flex gap-2 md:gap-3"
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: { transition: { staggerChildren: 0.2 } }
//             }}
//           >
//             {visibleCards.map((proj, i) => {
//               const realIndex = (activeIndex + i) % projects.length;
//               return (
//                 <motion.div
//                   key={realIndex}
//                   className={`w-[90px] h-[130px] sm:w-[120px] sm:h-[170px] md:w-[130px] md:h-[190px] lg:w-[140px] lg:h-[200px] overflow-hidden rounded-lg shadow-lg cursor-pointer ${
//                     realIndex === activeIndex
//                       ? "ring-2 md:ring-4 ring-white scale-105 md:scale-110"
//                       : "opacity-70"
//                   }`}
//                   onClick={() => setActiveIndex(realIndex)}
//                   initial={{ y: 30, opacity: 0 }}
//                   animate={{ y: 0, opacity: 1 }}
//                   transition={{ duration: 0.8 }}
//                 >
//                   <img
//                     src={proj.src}
//                     alt={proj.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;


// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ArrowUpRight, Search, ChevronLeft, ChevronRight } from "lucide-react";
// import chatapp from "../assets/Projects/chatapp.png";
// import Bookstore from "../assets/Projects/Bookstore.png";
// import denticeimg from "../assets/Projects/dentice.png";
// import invoice from "../assets/Projects/invoicemanagement.png";

// const projects = [
//   {
//     title: "Portfolio Website",
//     src: chatapp,
//     link: "#",
//     gradient: "from-pink-500 via-purple-500 to-indigo-500",
//   },
//   {
//     title: "Landing Page",
//     src: Bookstore,
//     link: "#",
//     gradient: "from-orange-400 via-red-500 to-pink-600",
//   },
//   {
//     title: "Dashboard App",
//     src: denticeimg,
//     link: "#",
//     gradient: "from-green-400 via-emerald-500 to-teal-600",
//   },
//   {
//     title: "E-commerce UI",
//     src: invoice,
//     link: "#",
//     gradient: "from-blue-400 via-cyan-500 to-blue-600",
//   },
//   {
//     title: "Social Media App",
//     src: chatapp,
//     link: "#",
//     gradient: "from-yellow-400 via-orange-500 to-red-500",
//   },
// ];

// const Projects = () => {
//   const [page, setPage] = useState(0);
//   const itemsPerPage = 2; // show 2 cards at a time

//   const startIndex = page * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const visibleProjects = projects.slice(startIndex, endIndex);

//   const nextPage = () => {
//     if (endIndex < projects.length) setPage(page + 1);
//   };

//   const prevPage = () => {
//     if (page > 0) setPage(page - 1);
//   };

//   return (
//     <section
//       id="projects"
//       className="py-16 px-6 md:px-12 lg:px-20 bg-[#0b0c10] text-white"
//     >
//       {/* Section Heading */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
//         <div>
//           <h2 className="text-3xl md:text-4xl font-bold">
//             My <span className="text-orange-400">Projects</span>
//           </h2>
//           <p className="text-gray-400 mt-3 max-w-2xl">
//             A collection of my latest projects showcasing modern design and
//             development skills. Explore featured projects on the left and
//             detailed cards on the right.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="mt-4 md:mt-0 flex items-center bg-white/10 rounded-lg px-3 py-2 w-full md:w-72">
//           <Search className="w-5 h-5 text-gray-400 mr-2" />
//           <input
//             type="text"
//             placeholder="Search projects..."
//             className="bg-transparent outline-none w-full text-sm"
//           />
//         </div>
//       </div>

//       {/* Grid Layout */}
//       <div className="grid lg:grid-cols-3 gap-10">
//         {/* Left - Featured List */}
//         <div className="lg:col-span-1 space-y-4">
//           <h3 className="text-lg font-semibold mb-4">Featured Projects</h3>
//           <ul className="space-y-3">
//             {projects.map((project, i) => (
//               <li
//                 key={i}
//                 className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
//               >
//                 <span className="text-sm">{project.title}</span>
//                 <ArrowUpRight className="w-4 h-4 text-gray-400" />
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Right - Project Cards with Slider */}
//         <div className="lg:col-span-2 relative">
//           <div className="grid sm:grid-cols-2 gap-6">
//             <AnimatePresence mode="wait">
//               {visibleProjects.map((project, i) => (
//                 <motion.a
//                   key={project.title}
//                   href={project.link}
//                   initial={{ opacity: 0, x: 50 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -50 }}
//                   transition={{ duration: 0.4 }}
//                   className={`p-6 rounded-2xl shadow-lg bg-gradient-to-r ${project.gradient} text-white`}
//                 >
//                   <h4 className="text-xl font-bold mb-2">{project.title}</h4>
//                   <div className="w-full h-40 overflow-hidden rounded-lg mb-4">
//                     <img
//                       src={project.src}
//                       alt={project.title}
//                       className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
//                     />
//                   </div>
//                   <span className="flex items-center gap-2 text-sm">
//                     View Project <ArrowUpRight className="w-4 h-4" />
//                   </span>
//                 </motion.a>
//               ))}
//             </AnimatePresence>
//           </div>

//           {/* Slider Controls */}
//           <div className="flex justify-center gap-4 mt-6">
//             <button
//               onClick={prevPage}
//               disabled={page === 0}
//               className={`p-2 rounded-full ${
//                 page === 0 ? "bg-gray-600 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"
//               }`}
//             >
//               <ChevronLeft className="w-5 h-5 text-white" />
//             </button>
//             <button
//               onClick={nextPage}
//               disabled={endIndex >= projects.length}
//               className={`p-2 rounded-full ${
//                 endIndex >= projects.length
//                   ? "bg-gray-600 cursor-not-allowed"
//                   : "bg-orange-500 hover:bg-orange-600"
//               }`}
//             >
//               <ChevronRight className="w-5 h-5 text-white" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;
// UI 2

// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ArrowUpRight, Search, ChevronLeft, ChevronRight } from "lucide-react";
// import chatapp from "../assets/Projects/chatapp.png";
// import Bookstore from "../assets/Projects/Bookstore.png";
// import denticeimg from "../assets/Projects/dentice.png";
// import invoice from "../assets/Projects/invoicemanagement.png";

// const projects = [
//   {
//     title: "Portfolio Website",
//     src: chatapp,
//     link: "#",
//     gradient: "from-pink-500 via-purple-500 to-indigo-500",
//     description: "A personal portfolio website showcasing my skills, projects, and resume.",
//     technologies: ["React", "TailwindCSS", "Framer Motion"],
//     features: ["Responsive Design", "Smooth Animations", "Projects Showcase"],
//   },
//   {
//     title: "Landing Page",
//     src: Bookstore,
//     link: "#",
//     gradient: "from-orange-400 via-red-500 to-pink-600",
//     description: "A landing page built for a bookstore with modern UI/UX.",
//     technologies: ["Next.js", "TailwindCSS"],
//     features: ["SEO Optimized", "Fast Performance", "Clean Design"],
//   },
//   {
//     title: "Dashboard App",
//     src: denticeimg,
//     link: "#",
//     gradient: "from-green-400 via-emerald-500 to-teal-600",
//     description: "An admin dashboard for managing users, sales, and analytics.",
//     technologies: ["React", "Redux", "Chart.js"],
//     features: ["Real-time Charts", "User Management", "Dark Mode"],
//   },
//   {
//     title: "E-commerce UI",
//     src: invoice,
//     link: "#",
//     gradient: "from-blue-400 via-cyan-500 to-blue-600",
//     description: "Frontend UI for an e-commerce platform.",
//     technologies: ["Vue.js", "TailwindCSS"],
//     features: ["Product Catalog", "Shopping Cart", "Checkout Flow"],
//   },
//   {
//     title: "Social Media App",
//     src: chatapp,
//     link: "#",
//     gradient: "from-yellow-400 via-orange-500 to-red-500",
//     description: "A social media platform to connect with friends.",
//     technologies: ["React Native", "Firebase"],
//     features: ["Real-time Chat", "Profile System", "Image Sharing"],
//   },
// ];

// const Projects = () => {
//   const [page, setPage] = useState(0);
//   const [selectedProject, setSelectedProject] = useState(null); // NEW STATE for details
//   const itemsPerPage = 2;

//   const startIndex = page * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const visibleProjects = projects.slice(startIndex, endIndex);

//   const nextPage = () => {
//     if (endIndex < projects.length) setPage(page + 1);
//   };

//   const prevPage = () => {
//     if (page > 0) setPage(page - 1);
//   };

//   return (
//     <section
//       id="projects"
//       className="py-16 px-6 md:px-12 lg:px-20 bg-[#0b0c10] text-white"
//     >
//       {/* Section Heading */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
//         <div>
//           <h2 className="text-3xl md:text-4xl font-bold">
//             My <span className="text-orange-400">Projects</span>
//           </h2>
//           <p className="text-gray-400 mt-3 max-w-2xl">
//             A collection of my latest projects showcasing modern design and
//             development skills. Explore featured projects on the left and
//             detailed cards on the right.
//           </p>
//         </div>

//         {/* Search Bar */}
//         <div className="mt-4 md:mt-0 flex items-center bg-white/10 rounded-lg px-3 py-2 w-full md:w-72">
//           <Search className="w-5 h-5 text-gray-400 mr-2" />
//           <input
//             type="text"
//             placeholder="Search projects..."
//             className="bg-transparent outline-none w-full text-sm"
//           />
//         </div>
//       </div>

//       {/* Grid Layout */}
//       <div className="grid lg:grid-cols-3 gap-10">
//         {/* Left - Featured List */}
//         <div className="lg:col-span-1 space-y-4">
//           <h3 className="text-lg font-semibold mb-4">Featured Projects</h3>
//           <ul className="space-y-3">
//             {projects.map((project, i) => (
//               <li
//                 key={i}
//                 className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition cursor-pointer"
//                 onClick={() =>
//                   setSelectedProject(
//                     selectedProject?.title === project.title ? null : project
//                   )
//                 }
//               >
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm">{project.title}</span>
//                   <ArrowUpRight className="w-4 h-4 text-gray-400" />
//                 </div>

//                 {/* Expandable Details */}
//                 <AnimatePresence>
//                   {selectedProject?.title === project.title && (
//                     <motion.div
//                       initial={{ opacity: 0, height: 0 }}
//                       animate={{ opacity: 1, height: "auto" }}
//                       exit={{ opacity: 0, height: 0 }}
//                       transition={{ duration: 0.3 }}
//                       className="mt-3 text-gray-300 text-sm space-y-2"
//                     >
//                       <p>{project.description}</p>
//                       <div>
//                         <span className="font-semibold text-white">Tech:</span>{" "}
//                         {project.technologies.join(", ")}
//                       </div>
//                       <div>
//                         <span className="font-semibold text-white">Features:</span>
//                         <ul className="list-disc list-inside text-gray-400">
//                           {project.features.map((f, idx) => (
//                             <li key={idx}>{f}</li>
//                           ))}
//                         </ul>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Right - Project Cards with Slider */}
//         <div className="lg:col-span-2 relative">
//           <div className="grid sm:grid-cols-2 gap-6">
//             <AnimatePresence mode="wait">
//               {visibleProjects.map((project) => (
//                 <motion.a
//                   key={project.title}
//                   href={project.link}
//                   initial={{ opacity: 0, x: 50 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -50 }}
//                   transition={{ duration: 0.4 }}
//                   className={`p-6 rounded-2xl shadow-lg bg-gradient-to-r ${project.gradient} text-white`}
//                 >
//                   <h4 className="text-xl font-bold mb-2">{project.title}</h4>
//                   <div className="w-full h-40 overflow-hidden rounded-lg mb-4">
//                     <img
//                       src={project.src}
//                       alt={project.title}
//                       className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
//                     />
//                   </div>
//                   <span className="flex items-center gap-2 text-sm">
//                     View Project <ArrowUpRight className="w-4 h-4" />
//                   </span>
//                 </motion.a>
//               ))}
//             </AnimatePresence>
//           </div>

//           {/* Slider Controls */}
//           <div className="flex justify-center gap-4 mt-6">
//             <button
//               onClick={prevPage}
//               disabled={page === 0}
//               className={`p-2 rounded-full ${
//                 page === 0
//                   ? "bg-gray-600 cursor-not-allowed"
//                   : "bg-orange-500 hover:bg-orange-600"
//               }`}
//             >
//               <ChevronLeft className="w-5 h-5 text-white" />
//             </button>
//             <button
//               onClick={nextPage}
//               disabled={endIndex >= projects.length}
//               className={`p-2 rounded-full ${
//                 endIndex >= projects.length
//                   ? "bg-gray-600 cursor-not-allowed"
//                   : "bg-orange-500 hover:bg-orange-600"
//               }`}
//             >
//               <ChevronRight className="w-5 h-5 text-white" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Projects;
//  UI 3
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, ChevronLeft, ChevronRight } from "lucide-react";
import chatapp from "../assets/Projects/chatapp.png";
import Bookstore from "../assets/Projects/Bookstore.png";
import denticeimg from "../assets/Projects/dentice.png";
import invoice from "../assets/Projects/invoicemanagement.png";
import jboboard from "../assets/Projects/jobBoardWebsite.png";
import jhEngine from "../assets/Projects/jhEngine.png";
import todo from "../assets/Projects/todo.png";

const projects = [
  {
    title: "Job Portal",
    src: jboboard,
    link: "https://github.com/Webdeveloper-riya",
    gradient: "from-green-200 via-emerald-300 to-teal-400",
    description: "A job portal platform where users can search and apply for jobs, while admins can manage job postings and applicants.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
    features: ["Job Search & Filtering", "User Authentication", "Admin Dashboard", "Application Tracking"],
  },
  {
    title: "Invoice Management System",
    src: invoice,
    link: "https://github.com/Webdeveloper-riya",
    gradient: "from-blue-200 via-cyan-300 to-sky-400",
    description: "A system to create, manage, and track invoices with client and payment details.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "CSS"],
    features: ["Invoice Generation", "Client Management", "Download as PDF"],
  },
  {
    title: "Chat App",
    src: chatapp,
    link: "https://github.com/Webdeveloper-riya",
    gradient: "from-pink-200 via-purple-300 to-indigo-400",
    description: "A real-time chat application enabling users to communicate instantly with a modern UI.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "TailwindCSS", "Socket.io"],
    features: ["Real-time Messaging", "User Authentication", "Group Chat", "Typing Indicators"],
  },
  {
    title: "Book Store Landing Page",
    src: Bookstore,
    link: "#",
    gradient: "from-orange-200 via-rose-300 to-pink-400",
    description: "A modern and responsive landing page for an online bookstore with a clean UI.",
    technologies: ["React", "CSS"],
    features: ["Responsive Layout", "SEO Optimized", "Attractive UI", "Fast Performance"],
  },
  {
    title: "JH Energy Landing Page",
    src: jhEngine,
    link: "#",
    gradient: "from-yellow-200 via-orange-300 to-red-400",
    description: "A corporate landing page designed for JH Energy to showcase services and client engagement.",
    technologies: ["React", "TailwindCSS"],
    features: ["Company Overview Section", "Services Showcase", "Contact Form", "Responsive Design"],
  },
  {
    title: "Todo App",
    src: todo,
    link: "https://github.com/Webdeveloper-riya",
    gradient: "from-teal-200 via-cyan-300 to-blue-400",
    description: "A full-stack todo application that allows users to manage daily tasks efficiently.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "CSS"],
    features: ["Add, Edit & Delete Tasks", "Mark as Completed",  "Persistent Storage"],
  },
  {
    title: "Dentice Landing Page",
    src: denticeimg,
    link: "#",
    gradient: "from-lime-200 via-green-300 to-emerald-400",
    description: "A responsive landing page for a dental clinic, highlighting services and appointment booking.",
    technologies: ["React", "TailwindCSS"],
    features: ["Service Showcase", "Appointment Booking", "Testimonials Section", "Mobile Friendly"],
  },
];

const Projects = () => {
  const [page, setPage] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // NEW search state
  const itemsPerPage = 2;

  // Filter projects based on search query
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startIndex = page * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const visibleProjects = filteredProjects.slice(startIndex, endIndex);

  const nextPage = () => {
    if (endIndex < filteredProjects.length) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 0) setPage(page - 1);
  };

  return (
    <section
      id="projects"
      className="py-16 px-6 md:px-12 lg:px-20 bg-black text-white"
    >
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className=" bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] 
            bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-100 mt-3 max-w-2xl">
            A collection of my latest projects showcasing modern design and
            development skills. Explore featured projects on the left and
            detailed cards on the right.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mt-4 md:mt-0 flex items-center bg-white/30 rounded-lg px-3 py-2 w-full md:w-72">
          <Search className="w-5 h-5 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(0); // reset to first page after search
            }}
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid lg:grid-cols-3 gap-10">
        {/* Left - Featured List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold mb-4">Featured Projects</h3>
          <ul className="space-y-3">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, i) => (
                <li
                  key={i}
                  className="p-3 rounded-lg bg-white/30 hover:bg-white/10 transition cursor-pointer"
                  onClick={() =>
                    setSelectedProject(
                      selectedProject?.title === project.title ? null : project
                    )
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm">{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-gray-400" />
                  </div>

                  {/* Expandable Details */}
                  <AnimatePresence>
                    {selectedProject?.title === project.title && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 text-gray-300 text-sm space-y-2"
                      >
                        <p>{project.description}</p>
                        <div>
                          <span className="font-semibold text-white">Tech:</span>{" "}
                          {project.technologies.join(", ")}
                        </div>
                        <div>
                          <span className="font-semibold text-white">Features:</span>
                          <ul className="list-disc list-inside text-gray-400">
                            {project.features.map((f, idx) => (
                              <li key={idx}>{f}</li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No projects found</p>
            )}
          </ul>
        </div>

       {/* Right - Project Cards with Slider */}
<div className="lg:col-span-2 relative">
  <div className="grid sm:grid-cols-2 gap-6">
    <AnimatePresence mode="wait">
      {visibleProjects.length > 0 ? (
        visibleProjects.map((project) => (
          <motion.a
            key={project.title}
            href={project.link}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className={`p-4 rounded-2xl shadow-lg bg-gradient-to-r ${project.gradient} text-black`}
          >
            <h4 className="text-lg font-bold mb-3">{project.title}</h4>
            <div className="w-full h-56 overflow-hidden rounded-lg mb-3">
              <img
                src={project.src}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <span className="flex items-center gap-2 text-sm">
              View Project <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.a>
        ))
      ) : (
        <p className="text-gray-500 text-sm col-span-2">No projects found</p>
      )}
    </AnimatePresence>
  </div>

          {/* Slider Controls */}
          {filteredProjects.length > itemsPerPage && (
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={prevPage}
                disabled={page === 0}
                className={`p-2 rounded-full ${
                  page === 0
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-[#f86cf8] hover:bg-[#a259ff]"
                }`}
              >
               
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={nextPage}
                disabled={endIndex >= filteredProjects.length}
                className={`p-2 rounded-full ${
                  endIndex >= filteredProjects.length
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-[#a259ff] hover:bg-[#f86cf8]"
                }`}
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
