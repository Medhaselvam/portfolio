import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#05010D] text-white px-6 sm:px-10 md:px-16 py-20 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-pink-600 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-purple-700 opacity-20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-[#FF006E]">Me</span>
          </h2>

          <p className="text-gray-400 mt-4 text-sm sm:text-base">
            Feel free to reach out for collaborations, projects, or opportunities.
          </p>
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <h3 className="text-3xl font-bold mb-6 leading-snug">
              Let’s Build Something Amazing Together 
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              I’m passionate about building modern, responsive, and user-friendly
              web applications. Whether you have a project idea, internship
              opportunity, or collaboration proposal — feel free to connect with me.
            </p>

            {/* Contact Info */}
            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <div className="bg-pink-600 p-4 rounded-xl text-xl">
                  <FaEnvelope />
                </div>

                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-gray-400 text-sm">
                    medhaselvam@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-pink-600 p-4 rounded-xl text-xl">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-gray-400 text-sm">
                    +91 93451 53316
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-pink-600 p-4 rounded-xl text-xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-gray-400 text-sm">
                    Chennai, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/Medhaselvam"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#120021] border border-[#1f0038] p-4 rounded-xl text-2xl hover:bg-pink-600 transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/medhaselvam"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#120021] border border-[#1f0038] p-4 rounded-xl text-2xl hover:bg-pink-600 transition duration-300"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-[#120021] border border-[#1f0038] rounded-3xl p-8 shadow-2xl">

            <form className="space-y-6">

              {/* Name */}
              <div>
                <label className="block mb-2 text-sm text-gray-300">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#1b012f] border border-[#2d014d] focus:border-pink-500 outline-none transition duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-sm text-gray-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-[#1b012f] border border-[#2d014d] focus:border-pink-500 outline-none transition duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 text-sm text-gray-300">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-xl bg-[#1b012f] border border-[#2d014d] focus:border-pink-500 outline-none transition duration-300 resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-pink-600 hover:bg-pink-700 py-3 rounded-xl font-semibold text-lg transition duration-300"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;