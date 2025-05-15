// src/sections/Home.jsx
import React from 'react';
import { FaPhoneAlt, FaCalendarAlt, FaStethoscope, FaComments } from 'react-icons/fa';
import homeBgVideo from '../assets/bg-video.mp4';
import DoctorImg from '../assets/female2.png';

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
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src={homeBgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-10 md:mt-16">
        {/* Text Content */}
        <div className="text-center md:text-left mb-6 md:mb-0 max-w-md sm:max-w-lg md:max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-lg leading-snug">
            Welcome to Sankhya <br />
            Hospital – Your <br />
            <span className="text-white">Health</span>, Our <span className="text-white">Priority</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white mt-4 font-medium drop-shadow-md">
            Trusted care, expert doctors, advanced diagnostics
          </p>
        </div>

       {/* Doctor Image */}
<div className="w-[180px] sm:w-[220px] md:w-[400px] pt-12 md:mt-0 md:ml-12">
          <img src={DoctorImg} alt="Doctor" className="w-full h-auto mx-auto" />
        </div>
      

      </div>

      {/* Fixed Right Icon Bar */}
      <div className="fixed top-1/2 right-0 transform -translate-y-1/2 space-y-4 z-20 pr-1">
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
