import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "EduLife",
    description:
      "A smart learning platform that helps students access courses, notes, and educational resources easily.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/Medhaselvam/edulife",
    
  },

  {
    title: "BrewHeaven",
    description:
      "A modern coffee shop website with elegant UI, menu showcase, and responsive user experience.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "ContextAPI"],
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/Medhaselvam/BrewHeaven--React",
    demo: "https://brewheaven-react.netlify.app/",
  },

  {
  title: "Flower.",
  description:
    "A modern and responsive flower shop website with elegant UI design, smooth navigation, and attractive product showcase pages.",
  tech: ["HTML", "CSS", "JavaScript"],
  image:
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1200&auto=format&fit=crop",
  github: "https://github.com/Medhaselvam/flower.--website",
  demo: "https://flowernow.netlify.app",
},

  {
    title: "WeatherNow",
    description:
      "A real-time weather application that provides live weather updates using API integration.",
    tech: ["React.js", "REST API", "Tailwind CSS", "OpenWeatherMap"],
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/Medhaselvam/weathernow_react1",
    demo: "https://weathernowreact1.vercel.app",
  },

  {
    title: "VigilGI",
    description:
      "An AI-powered GI cancer prediction system with confidence-driven intelligent healthcare analysis.",
    tech: ["React.js", "Node.js","Express.js", "MongoDB", "Python", "TensorFlow"],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/yourusername/vigilgi",
  },

  
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#05010D] text-white px-6 sm:px-10 md:px-16 py-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-pink-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-purple-700 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-[#FF006E]">Projects</span>
          </h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Some of the projects I have built using modern web technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#120021] border border-[#1f0038] rounded-2xl overflow-hidden shadow-xl hover:-translate-y-2 hover:border-pink-500 transition duration-300 group"
            >

              {/* Project Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">

                {/* Title */}
                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-[#1f0038] border border-pink-500 text-pink-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 flex-wrap">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1f0038] hover:bg-pink-600 transition duration-300"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                 {/* Live Demo Button Only If Available */}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 transition duration-300"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;