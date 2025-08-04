import React from "react";
import { FaHtml5 } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaPhp,
  FaNodeJs,
  FaJava,
  FaChartBar,
} from "react-icons/fa";
import {
  SiMysql,
  SiMongodb,
  SiExpress,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiAdobephotoshop,
} from "react-icons/si";

export const Skills = ({ darkMode }) => {
  const categories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
        { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
        { name: "ReactJS", icon: <FaReact className="text-blue-400" /> },
        { name: "Redux", icon: <SiRedux className="text-purple-500" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
        { name: "Bootstrap", icon: <SiBootstrap className="text-indigo-500" /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
        { name: "ExpressJS", icon: <SiExpress className="text-gray-400" /> },
        { name: "Core Java", icon: <FaJava className="text-red-500" /> },
        { name: "PHP", icon: <FaPhp className="text-indigo-600" /> },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
        { name: "VS Code", icon: <VscVscode className="text-blue-500" /> },
        { name: "Power BI", icon: <FaChartBar className="text-yellow-500" /> },
        { name: "Photoshop", icon: <SiAdobephotoshop className="text-blue-400" /> },
      ],
    },
  ];

  return (
    <div
      className={`min-h-screen w-full py-16 px-6 transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>

      <div className="max-w-5xl mx-auto space-y-12">
        {categories.map((category, idx) => (
          <div key={idx}>
            <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
            <ul className="flex flex-wrap gap-6">
              {category.skills.map((skill, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-lg hover:opacity-80 transition"
                >
                  <span className="text-2xl">{skill.icon}</span>
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
