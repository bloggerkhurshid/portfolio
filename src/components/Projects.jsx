import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiOpenai,
} from "react-icons/si";
import { MdApi } from "react-icons/md";

// Map tech stack names to icons
const techIcons = {
  HTML: <FaHtml5 className="text-orange-500" />,
  CSS: <FaCss3Alt className="text-blue-500" />,
  JavaScript: <FaJs className="text-yellow-400" />,
  ReactJS: <FaReact className="text-blue-400" />,
  "Tailwind CSS": <SiTailwindcss className="text-cyan-500" />,
  GSAP: <MdApi className="text-green-500" />,
  "OMDB API": <SiOpenai className="text-purple-500" />,
  "OpenWeather API": <SiOpenai className="text-purple-500" />,
};

const projects = [
  {
    title: "MoviesMirror",
    description:
      "MoviesMirror is a responsive movie browser built with React JS, Tailwind CSS, and the OMDB API. ",
    preview: "https://bloggerkhurshid.github.io/movies-mirror",
    tech: ["HTML", "CSS", "JavaScript", "ReactJS", "Tailwind CSS", "OMDB API"],
  },
  {
    title: "Tinder Clone",
    description:
      "A front-end Tinder clone with swipe animations using GSAP. Fully responsive UI built with HTML, CSS, JavaScript, and React.",
    preview: "https://bloggerkhurshid.github.io/tinder-clone",
    tech: ["HTML", "CSS", "JavaScript", "ReactJS", "GSAP"],
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio website showcasing projects, skills, and experience. Built with React and styled using Tailwind CSS for a modern design.",
    preview: "https://bloggerkhurshid.github.io/",
    tech: ["HTML", "CSS", "JavaScript", "ReactJS", "Tailwind CSS"],
  },
  {
    title: "Weather App",
    description:
      "Weather App fetching real-time weather data using OpenWeather API. Simple and user-friendly interface with responsive design.",
    preview: "https://bloggerkhurshid-weather-app.netlify.app/",
    tech: ["HTML", "CSS", "JavaScript", "ReactJS", "OpenWeather API"],
  },
];

const Projects = ({ darkMode }) => {
  return (
    <div
      className={`min-h-screen w-full py-16 px-6 transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2">
        {projects.map((project, idx) => (
          <div
            key={idx}
            onClick={() => window.open(project.preview, "_blank")}
            className={`cursor-pointer rounded-xl shadow-lg p-6 flex flex-col justify-between transition-transform transform hover:scale-[1.02] ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div>
              <h3 className="text-xl font-semibold mb-4">{project.title}</h3>
              <p className="text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className={`flex items-center gap-1 px-3 py-1 text-xs rounded-full border ${
                      darkMode
                        ? "border-gray-600 text-gray-300"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    {techIcons[tech] && (
                      <span className="text-lg">{techIcons[tech]}</span>
                    )}
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
