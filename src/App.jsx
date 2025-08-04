import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Skills } from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { Element } from "react-scroll";
import Footer from "./components/Footer.jsx";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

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
