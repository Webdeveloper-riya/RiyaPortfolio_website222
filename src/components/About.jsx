
// About.jsx
import React, { useState } from "react";
import { Calendar } from "lucide-react";
import AboutImage from "../assets/aboutme-image.png";
import { experienceData, educationData, certificationData, tabs, skillsData } from "./aboutData";

const About = () => {
  const [activeTab, setActiveTab] = useState("experience");
  const [activeSkillsTab, setActiveSkillsTab] = useState("Frontend");

  const getData = () => {
    if (activeTab === "experience") return experienceData;
    if (activeTab === "education") return educationData;
    if (activeTab === "certifications") return certificationData;
    return [];
  };

  return (
    <div className="bg-black text-white py-20" id="about">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        {/* ----------------- About Me ----------------- */}
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>

        <div className="flex flex-col md:flex-row items-center md:space-x-12 mb-20">
          <img
            src={AboutImage}
            alt="About Me"
            className="w-72 h-80 rounded object-cover mb-8 md:mb-0"
          />
          <div className="flex-1">
            <p className="text-lg leading-relaxed">
              I am a passionate full-stack developer with a focus on building modern and
              responsive web applications. With a strong foundation in both frontend and
              backend technologies, I strive to create seamless and efficient user experiences.
            </p>
          </div>
        </div>

        {/* ----------------- Journey Section ----------------- */}
        <h2
          className="text-2xl md:text-3xl font-bold text-center mb-12 
            bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] 
            bg-clip-text text-transparent"
        >
          My Academic and Professional Journey
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <div className="space-y-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 w-full px-4 py-3 rounded-md font-semibold transition 
                  ${
                    activeTab === tab.key
                      ? "bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] text-black"
                      : "bg-[#1e1e2f] text-gray-400 hover:text-white"
                  }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right Side Content */}
          <div className="md:col-span-3 relative">
            <div className="bg-[#1e1e2f] border border-gray-600 rounded-md shadow-lg p-6">
              <div className="flex items-center gap-2 text-[#a259ff] font-bold uppercase mb-3">
                {tabs.find((tab) => tab.key === activeTab)?.icon}
                {tabs.find((tab) => tab.key === activeTab)?.label}
              </div>
              <hr className="border-gray-700 mb-4" />
              <div className="space-y-6">
                {getData().map((item, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-white text-lg hover:text-[#f86cf8] transition">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                      <Calendar className="w-4 h-4" /> {item.year}
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
                    {i !== getData().length - 1 && <hr className="border-gray-700 my-4" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ----------------- Skills Section ----------------- */}
        <h2
          className="text-2xl md:text-3xl font-bold text-center mt-20 mb-12 
          text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500"
        >
         Skills
        </h2>

        {/* Skills Tabs */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {Object.keys(skillsData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveSkillsTab(category)}
              className={`px-5 py-2 rounded-full text-sm md:text-base transition-all 
                ${
                  activeSkillsTab === category
                    ? "bg-gradient-to-r from-purple-400 to-pink-500 text-white"
                    : "bg-[#151030] hover:scale-105"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid gap-6 max-w-6xl mx-auto 
                        grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4">
          {skillsData[activeSkillsTab].map((skill, idx) => (
            <div
              key={idx}
              className="bg-[#1e1e2f] p-6 rounded-2xl flex flex-col items-center shadow-lg 
                         hover:scale-105 transition-transform duration-300"
            >
              {skill.logo ? (
                <img src={skill.logo} alt={skill.name} className="w-12 h-12 mb-4" />
              ) : (
                <div className="w-12 h-12 mb-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                  {skill.name.charAt(0)}
                </div>
              )}
              <h4 className="text-lg font-semibold mb-3">{skill.name}</h4>
              <div className="w-full bg-gray-800 rounded-full h-2.5 mb-3">
                <div
                  className={`bg-gradient-to-r from-purple-400 to-pink-500 h-2.5 rounded-full ${skill.width}`}
                ></div>
              </div>
              <span className="text-sm font-medium text-pink-400">{skill.percent}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
