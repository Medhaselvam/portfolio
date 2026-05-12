import React from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

const skills = [
  {
    name: "HTML",
    icon: <FaHtml5 />,
    percentage: 95,
    color: "from-orange-500 to-red-500",
  },
  {
    name: "CSS",
    icon: <FaCss3Alt />,
    percentage: 90,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "JavaScript",
    icon: <FaJs />,
    percentage: 88,
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "React",
    icon: <FaReact />,
    percentage: 85,
    color: "from-cyan-400 to-blue-500",
  },
 
  {
    name: "Node.js",
    icon: <FaNodeJs />,
    percentage: 80,
    color: "from-green-400 to-green-600",
  },
  {
    name: "Express.js",
    icon: <SiExpress />,
    percentage: 75,
    color: "from-gray-300 to-gray-500",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    percentage: 78,
    color: "from-green-500 to-emerald-500",
  },
 
  {
    name: "GitHub",
    icon: <FaGithub />,
    percentage: 80,
    color: "from-gray-400 to-white",
  },
  {
    name: "VS Code",
    icon: <VscVscode />,
    percentage: 90,
    color: "from-blue-500 to-indigo-500",
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-[#05010D] text-white px-6 sm:px-10 md:px-16 py-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-pink-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-purple-700 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-[#FF006E]">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-[#120021] border border-[#1f0038] rounded-2xl p-5 shadow-xl hover:-translate-y-2 hover:border-pink-500 transition duration-300"
            >
              
              {/* Top Section */}
              <div className="flex items-center gap-4 mb-4">
                
                {/* Icon */}
                <div className="text-4xl text-[#FF006E] group-hover:scale-110 transition duration-300">
                  {skill.icon}
                </div>

                {/* Name + Percentage */}
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">
                      {skill.name}
                    </h3>

                    <span className="text-sm text-gray-300">
                      {skill.percentage}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Passionate about continuously learning modern technologies
            and building clean, responsive, and scalable web applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;