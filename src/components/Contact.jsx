import React from "react";

const Contact = ({ darkMode }) => {
  return (
    <div
      className={`min-h-screen w-full py-20 px-4 sm:px-6 transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        {/* About Me Section */}
        <div
          className={`p-6 rounded-2xl shadow-md ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <p className="text-justify leading-relaxed text-base">
            I’m a Frontend Developer specializing in <strong>ReactJS</strong>, <strong>JavaScript</strong>, and <strong>Tailwind CSS</strong>.
            I enjoy building clean, responsive user interfaces with a strong focus on performance
            and accessibility. With experience in working on diverse projects, I’m always eager to
            learn new technologies and improve my craft. Outside of coding, I enjoy exploring new tools,
            building side projects, and sharing knowledge through my platform{" "}
            <a
              href="https://codingkeeda.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              CodingKeeda
            </a>.
          </p>
        </div>

        {/* Contact Info */}
        <div
          className={`p-6 rounded-2xl shadow-md ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <p className="mb-3 leading-relaxed">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>
          <div className="space-y-1 text-base">
            <div>
              <p className="font-semibold">📍 Address:</p>
              <p>Bangalore, Karnataka, India</p>
            </div>
            <div>
              <p className="font-semibold">📧 Email:</p>
              <a
                href="mailto:khurshidalom.me@gmail.com"
                className="text-blue-500 hover:underline"
              >
                khurshidalom.me@gmail.com
              </a>
            </div>
            <div>
              <p className="font-semibold">📞 Phone:</p>
              <a
                href="tel:7086205604"
                className="text-blue-500 hover:underline"
              >
                7086205604
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
