

import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 md:px-16 lg:px-24">
      <div className="container py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold">Riya</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-gray-400">
            Home
          </a>
          <a href="#about" className="hover:text-gray-400">
            About Me
          </a>
          <a href="#projects" className="hover:text-gray-400">
            Projects
          </a>
        
        </div>

        {/* Desktop Button */}
        <button
          className="bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] 
          text-white hidden md:inline transform transition-transform 
          duration-300 hover:scale-105 px-4 py-2 rounded-full"
        >
           <a href="#contact" className="hover:text-gray-400">
            Contact
          </a>
        </button>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 py-4 bg-black border-t border-gray-800">
          <a href="#home" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>
            Home
          </a>
          <a href="#about" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>
            About Me
          </a>
          <a href="#projects" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>
            Projects
          </a>
          <a href="#contact" className="hover:text-gray-400" onClick={() => setIsOpen(false)}>
            Contact
          </a>
          <button
            className="bg-gradient-to-r from-[#a259ff] via-[#f86cf8] to-[#ff8d6c] 
            text-white transform transition-transform duration-300 hover:scale-105 
            px-4 py-2 rounded-full"
          >
            Connect Me
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
