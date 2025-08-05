import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { MdDarkMode, MdOutlineDarkMode } from "react-icons/md";
import { Link } from "react-scroll";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const linkStyle = "cursor-pointer";
  const activeStyle = "font-bold underline";

  const sections = ["home", "skills", "projects",  "about"];

  return (
    <div
      className={`fixed top-0 left-0 w-full h-14 flex items-center justify-between px-6 z-50 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* LEFT SIDE */}
      <div className="flex items-center space-x-6">

        {/* Hamburger (mobile only) */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Menu Items (desktop only) */}
        <ul className="hidden md:flex space-x-6 font-medium">
          {sections.map((section) => (
            <li key={section}>
              <Link
                to={section}
                smooth={true}
                duration={500}
                offset={-56} // Adjust for navbar height
                spy={true}
                activeClass={activeStyle}
                className={linkStyle}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT SIDE */}
      <button onClick={toggleDarkMode} className="text-2xl cursor-pointer">
        {darkMode ? <MdDarkMode /> : <MdOutlineDarkMode />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className={`absolute top-14 left-0 w-full backdrop-blur-lg flex flex-col items-center space-y-6 py-6 md:hidden z-50 ${
            darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
          }`}
        >
          {sections.map((section) => (
            <Link
              key={section}
              to={section}
              smooth={true}
              duration={500}
              offset={-56}
              spy={true}
              activeClass={activeStyle}
              className={linkStyle}
              onClick={handleLinkClick}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
