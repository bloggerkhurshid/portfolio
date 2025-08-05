import React from "react";

const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`w-full py-6 text-center transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-300" : "bg-gray-100 text-gray-700"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-sm">
          © {new Date().getFullYear()} <b>Khurshid Alom.</b> All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
