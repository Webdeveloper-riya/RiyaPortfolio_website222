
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
