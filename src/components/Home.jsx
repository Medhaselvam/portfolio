import React from "react";
import myPhoto from "../assets/myphoto.jpeg";

import {
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <section id="home" className="min-h-screen bg-[#05010D] text-white flex items-center justify-center px-6 sm:px-10 md:px-16 py-16 overflow-hidden relative">
      
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-56 h-56 sm:w-72 sm:h-72 bg-pink-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-0 w-56 h-56 sm:w-72 sm:h-72 bg-purple-700 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-14 items-center relative z-10">
        
        {/* Left Section */}
        <div className="text-center md:text-left order-2 md:order-1">
          
          <p className="text-gray-400 text-base sm:text-lg mb-2">
            Hello, My Name is
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 leading-tight">
            Medha <span className="text-[#FF006E]">Selvam</span>
          </h1>

          {/* Typing Effect */}
          <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold mb-6 h-16">
            I'm a{" "}
            <span className="text-[#FF006E]">
              <Typewriter
                words={[
                  "MERN Stack Developer",
                  "React Developer",
                  "Web Designer",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>

          {/* Tagline */}
          <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0 mb-8">
            Passionate about creating clean, responsive and scalable
            web applications.
          </p>

          {/* Resume Button */}
      <a
  href="/resume/Medha_S Resume.pdf"
  download="Medha_Resume.pdf"
>
  <div className="flex justify-center md:justify-start mb-8">
    <button className="flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 rounded-full text-sm sm:text-base font-semibold hover:scale-105 transition duration-300 shadow-lg">
      <FaDownload />
      Download Resume
    </button>
  </div>
</a>
            
          {/* Social Icons */}
          <div className="flex justify-center md:justify-start gap-6 text-2xl">
            <a
              href="https://github.com/Medhaselvam"
              className="hover:text-[#FF006E] transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/medhaselvam"
              className="hover:text-[#FF006E] transition duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/"
              className="hover:text-[#FF006E] transition duration-300"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center order-1 md:order-2 relative">
          
          {/* Glow */}
          <div className="absolute w-52 h-52 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>

          {/* Image */}
          <img
            src={myPhoto}
            alt="Medha"
            className="relative w-52 h-52 sm:w-72 sm:h-72 md:w-[400px] md:h-[400px] object-cover rounded-full border-4 border-[#FF006E] shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;