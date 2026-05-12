import React from "react";

import about1 from "../assets/pic.png";
import {
  FaCode,
  FaLaptopCode,
  FaLayerGroup,
  FaRocket,
} from "react-icons/fa";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#05010D] text-white px-6 sm:px-10 md:px-16 py-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-pink-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-purple-700 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* TOP → Heading */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-[#FF006E]">Me</span>
          </h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Get to know more about me and my journey in web development.
          </p>
        </motion.div>

        {/* MIDDLE → Illustration + About Text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
          
          {/* Left Side Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center relative"
          >
            {/* Glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>

            
{/* Illustration Image */}
<img
  src={about1}
  alt="Developer Illustration"
  className="
    relative
    z-10
    w-[300px]
    sm:w-[400px]
    md:w-[450px]
    drop-shadow-[0_0_40px_rgba(255,0,110,0.5)]
    hover:scale-105
    transition
    duration-500
  "
/>
          </motion.div>

          {/* Right Side Text */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h3 className="text-3xl sm:text-4xl font-bold mb-6">
              MERN Stack Developer
            </h3>

            <p className="text-gray-400 leading-relaxed mb-6 text-sm sm:text-base">
                Passionate and creative Computer Science Engineering student with
  hands-on experience in Full Stack Web Development and modern web
  technologies. Skilled in building responsive, user-friendly, and
  scalable applications using React, Node.js, Express.js, and MongoDB.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6 text-sm sm:text-base">
  Strong problem-solving abilities with a fast-learning mindset,
  always eager to explore new technologies and improve development
  skills. Experienced in developing real-world projects including
  AI-powered healthcare systems, educational platforms, weather
  applications, and modern business websites
            </p>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              Passionate about creating clean, responsive and scalable web
              applications while continuously learning and improving my skills.
            </p>
          </motion.div>
        </div>

        {/* BOTTOM → Skill Cards / Stats */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          
          {/* Card 1 */}
          <div className="bg-[#120021] border border-[#1f0038] p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <FaCode className="text-[#FF006E] text-3xl mb-4" />

            <h4 className="text-xl font-semibold mb-2">
              Frontend
            </h4>

            <p className="text-gray-400 text-sm">
              Responsive and interactive user interfaces.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#120021] border border-[#1f0038] p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <FaLaptopCode className="text-[#FF006E] text-3xl mb-4" />

            <h4 className="text-xl font-semibold mb-2">
              Backend
            </h4>

            <p className="text-gray-400 text-sm">
              REST APIs and scalable server-side applications.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#120021] border border-[#1f0038] p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <FaLayerGroup className="text-[#FF006E] text-3xl mb-4" />

            <h4 className="text-xl font-semibold mb-2">
              MERN Stack
            </h4>

            <p className="text-gray-400 text-sm">
              Full stack development using MERN technologies.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#120021] border border-[#1f0038] p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <FaRocket className="text-[#FF006E] text-3xl mb-4" />

            <h4 className="text-xl font-semibold mb-2">
              Growth
            </h4>

            <p className="text-gray-400 text-sm">
              Passionate about learning and improving every day.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;