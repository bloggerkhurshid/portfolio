import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Skills } from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { Element } from "react-scroll";
import Footer from "./components/Foot";
import AOS from "aos";
import "aos/dist/aos.css";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    AOS.init({
      duration: 800, // animation duration in ms
      once: true, // animate only once
      offset: 100, // offset (in px) from the original trigger point
      easing: "ease-in-out", // animation easing
    });
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <Element name="home">
        <Home darkMode={darkMode} />
      </Element>

      <Element name="skills">
        <Skills darkMode={darkMode} />
      </Element>

      <Element name="projects">
        <Projects darkMode={darkMode} />
      </Element>

      <Element name="about">
        <Contact darkMode={darkMode} />
      </Element>

      <Footer darkMode={darkMode} />
    </div>
  );
};

export default App;
