import React from "react";

import {
  FaGoogle,
  FaTrophy,
  FaRobot,
  FaLaptopCode,
  FaCode,
  FaPalette,
  FaExternalLinkAlt,
} from "react-icons/fa";

import { motion } from "framer-motion";

// Images
import Certificate from "../assets/Certificate.jpeg";
import WorkshopImage from "../assets/Image.jpeg";

const featuredAchievement = {
  title: "Google Student Campus Ambassador",
  type: "Featured Achievement",
  icon: <FaGoogle />,

  image: WorkshopImage,

  certificate: Certificate,

  description:
    "Represented Google Gemini as a student ambassador by connecting with students, organizing workshops, and helping them explore AI tools effectively. Conducted an interactive workshop including presentations, Q&A sessions, hands-on tasks, and prize distribution.",

  workshop:
    "Workshop Title: Exploring Google Gemini",
};

const achievements = [
  {
    title: "MERN Stack Developer Intern",
    type: "Internship",
    icon: <FaLaptopCode />,
    description:
      "Developed responsive React components, integrated REST APIs, and implemented CRUD operations in Agile workflow environments.",
    conducted: "iNetz Technologies",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },

  {
    title: "Full Stack Developer Intern",
    type: "Internship",
    icon: <FaCode />,
    description:
      "Worked on secure full-stack web applications with API documentation using Swagger and API testing using Postman.",
    conducted: "Conprg Technologies",
    tech: [
      "Full Stack",
      "Swagger",
      "Postman",
      "REST APIs",
    ],
  },

  {
    title: "Front-End Developer Intern",
    type: "Internship",
    icon: <FaPalette />,
    description:
      "Built responsive mini projects using HTML, CSS, JavaScript, Flexbox, Grid, and form validations.",
    conducted: "Empower Guiding Centre",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
    ],
  },

  {
    title: "GET IT DONE Hackathon",
    type: "Hackathon",
    icon: <FaTrophy />,
    description:
      "Built EduLife, an educational platform helping students balance academics, emotional wellness, and career preparation.",
    conducted: "GIDY CStream Inc.",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
    ],
  },

  {
    title: "AGENTIC AI Hackathon",
    type: "Hackathon",
    icon: <FaRobot />,
    description:
      "Developed an AI Workflow Optimization Agent with dashboard UI and AI agent monitoring system.",
    conducted: "GIDY CStream Inc.",
    tech: [
      "React.js",
      "AI Integration",
      "Dashboard UI",
      "REST APIs",
    ],
  },
];

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="min-h-screen bg-[#05010D] text-white px-6 sm:px-10 md:px-16 py-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-pink-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-purple-700 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Achievements &{" "}
            <span className="text-[#FF006E]">Experience</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Leadership, internships, hackathons, and technical experiences.
          </p>
        </motion.div>

        {/* Featured Achievement */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{
            scale: 1.01,
            boxShadow: "0px 0px 30px rgba(255,0,110,0.3)",
          }}
          className="bg-[#120021] border border-pink-600 rounded-3xl overflow-hidden mb-16"
        >

          <div className="grid lg:grid-cols-2 gap-10 items-center p-8 md:p-12">

            {/* Left Content */}
            <div>

              {/* Badge */}
              <span className="inline-block px-4 py-2 rounded-full bg-pink-600 text-sm mb-6">
                Featured Achievement
              </span>

              {/* Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl text-pink-500">
                  {featuredAchievement.icon}
                </div>

                <div>
                  <h3 className="text-3xl font-bold">
                    {featuredAchievement.title}
                  </h3>

                  <p className="text-pink-400 mt-1">
                    {featuredAchievement.type}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                {featuredAchievement.description}
              </p>

              {/* Workshop Title */}
              <p className="font-semibold text-pink-400 mb-8 text-lg">
                📎{" "}
                <span className="font-bold">
                  {featuredAchievement.workshop}
                </span>
              </p>

              {/* Button */}
              <a
                href={featuredAchievement.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-pink-600 hover:bg-pink-700 transition duration-300 font-semibold"
              >
                <FaExternalLinkAlt />
                View Certificate
              </a>

            </div>

            {/* Right Image */}
            <div className="flex justify-center">

              <div className="overflow-hidden rounded-3xl border border-pink-500 shadow-2xl">

                <img
                  src={featuredAchievement.image}
                  alt={featuredAchievement.title}
                  className="w-full max-w-md object-contain hover:scale-105 transition duration-500"
                />

              </div>

            </div>
          </div>
        </motion.div>

        {/* Compact Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                boxShadow: "0px 0px 25px rgba(255,0,110,0.25)",
              }}
              className="bg-[#120021] border border-[#1f0038] rounded-3xl p-7 hover:border-pink-500 transition duration-300"
            >

              {/* Top */}
              <div className="flex items-start justify-between mb-5">

                <div className="flex items-center gap-4">

                  <div className="text-3xl text-pink-500">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-pink-400 text-sm mt-1">
                      {item.type}
                    </p>
                  </div>

                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed text-sm mb-6">
                {item.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">

                {item.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-xs bg-[#1f0038] border border-pink-500 text-pink-300 hover:bg-pink-600 hover:text-white transition duration-300"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              {/* Conducted */}
              <p className="text-gray-500 text-sm">
                {item.conducted}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Achievements;