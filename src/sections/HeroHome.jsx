// src/sections/Home.jsx
import React from 'react';
import { FaPhoneAlt, FaCalendarAlt, FaStethoscope, FaComments } from 'react-icons/fa';
import homeBgVideo from '../assets/homeBgVideo.mp4';
import DoctorImg from '../assets/female2.png';
import { motion } from 'framer-motion'; // Add this at the top

const Home = ({ scrollToSection }) => {
  const iconActions = [
    {
      id: "phone",
      icon: FaPhoneAlt,
      type: "link",
      href: "tel:+919876543210",
    },
    {
      id: "calendar",
      icon: FaCalendarAlt,
      type: "button",
      action: () => window.open("https://yourdomain.com/appointment", "_blank"),
    },
    {
      id: "doctor",
      icon: FaStethoscope,
      type: "button",
      action: () => scrollToSection?.("doctors"),
    },
    {
      id: "message",
      icon: FaComments,
      type: "link",
      href: "https://wa.me/919876543210",
    },
  ];

  return (
    <div className="relative w-full h-screen">
      {/* Background video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src={homeBgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-70 z-10" />

      {/* Content on top */}
      <div className="relative z-20 flex flex-col justify-center h-full text-white px-6 sm:px-10 lg:px-16">
  <motion.div
    initial={{ opacity: 0, x: -100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 3, ease: "easeOut" }}
    className="max-w-xl transform -translate-y-10"
  >
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight sm:leading-[3.5rem] md:leading-[4rem]">
      Welcome to <br />
      <span className="bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
        Sankhya Hospital
      </span><br />
      Your Health, Our Priority
    </h1>
    <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-200 font-medium">
      Trusted care, expert doctors, advanced diagnostics
    </p>
  </motion.div>
</div> 

      {/* Fixed Right Icon Bar */}
      <div className="fixed top-1/2 right-0 transform -translate-y-1/2 space-y-4 z-20 ">
        {iconActions.map(({ id, icon: Icon, type, href, action }) =>
          type === "link" ? (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal-700 p-3 rounded-l-full text-white shadow-lg hover:bg-teal-600 block"
            >
              <Icon />
            </a>
          ) : (
            <button
              key={id}
              onClick={action}
              className="bg-teal-700 p-3 rounded-l-full text-white shadow-lg hover:bg-teal-600 block"
            >
              <Icon />
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default Home;
