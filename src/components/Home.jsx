import React, { useEffect } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaXTwitter,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";
import Hero from "../assets/hero.webp";

const Home = ({ darkMode }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div
      className={`flex items-center justify-center h-screen w-full ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
      data-aos="fade-up"
    >
      <div className="max-w-3xl mx-auto text-center px-6 flex flex-col items-center space-y-6">
        {/* Profile Image */}
        <img
          src={Hero}
          alt="profile"
          className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover shadow-lg"
          data-aos="zoom-in"
        />

        {/* Title */}
        <h1
          className="text-3xl md:text-4xl font-bold"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Software Developer
        </h1>

        {/* Short Bio */}
        <p
          className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-xl"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          Aspiring Software Developer specializing in ReactJS, JavaScript, and
          database management, focused on building fast and scalable web
          applications.
        </p>

        {/* Location */}
        <div
          className="flex items-center space-x-2"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <span>Bangalore | Assam</span>
        </div>

        {/* Social Icons */}
        <div
          className="flex space-x-6 text-2xl mt-4"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          <a
            href="https://linkedin.com/in/bloggerkhurshid"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/bloggerkhurshid"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-500"
          >
            <FaGithub />
          </a>
          <a
            href="https://x.com/khurshid_io"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400"
          >
            <FaXTwitter />
          </a>
          <a
            href="https://www.instagram.com/khurshidalom.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.facebook.com/khurshid.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600"
          >
            <FaFacebook />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
