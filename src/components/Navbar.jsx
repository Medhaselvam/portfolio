import React, { useState } from "react";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  const [active, setActive] = useState("home");

  const navItems = [
    "home",
    "about",
    "skills",
    "projects",
    "achievements",
    "contact",
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-[#120021]/80 backdrop-blur-md shadow-lg">

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          Medha<span className="text-[#FF006E]">.</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-white font-medium">

          {navItems.map((item) => (

            <li key={item}>

              <a
                href={`#${item}`}
                onClick={() => setActive(item)}
                className={`
                  capitalize
                  transition
                  duration-300
                  relative
                  pb-1
                  
                  ${
                    active === item
                      ? "text-[#FF006E]"
                      : "hover:text-[#FF006E]"
                  }
                `}
              >
                {item}

                {/* Active Underline */}
                {active === item && (
                  <span
                    className="
                    absolute
                    left-0
                    bottom-0
                    w-full
                    h-[2px]
                    bg-[#FF006E]
                    rounded-full
                    "
                  ></span>
                )}

              </a>

            </li>

          ))}

        </ul>

        {/* Resume Button */}
        <a
          href="/resume/Medha_S Resume.pdf"
          download="Medha_Resume.pdf"
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2 rounded-full text-white font-semibold hover:scale-105 transition duration-300 shadow-lg"
        >
          <FaDownload />
          Resume
        </a>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden bg-[#120021] px-6 py-6 space-y-5 text-white font-medium">

          {navItems.map((item) => (

            <a
              key={item}
              href={`#${item}`}
              onClick={() => {
                setActive(item);
                setMenuOpen(false);
              }}
              className={`
                block
                capitalize
                transition
                duration-300
                
                ${
                  active === item
                    ? "text-[#FF006E]"
                    : "hover:text-[#FF006E]"
                }
              `}
            >
              {item}
            </a>

          ))}

          {/* Mobile Resume Button */}
          <a
            href="/resume.pdf"
            download
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 rounded-full text-white font-semibold mt-4"
          >
            <FaDownload />
            Resume
          </a>

        </div>

      )}

    </nav>
  );
};

export default Navbar;