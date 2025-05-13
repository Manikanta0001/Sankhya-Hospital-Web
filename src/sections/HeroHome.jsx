// src/sections/Home.jsx
import React from 'react';
import { FaPhoneAlt, FaCalendarAlt, FaStethoscope, FaComments } from 'react-icons/fa';
import homeBgVideo from '../assets/homeBgImage.mp4'; // ✅ import the video
import DoctorImg from '../assets/female2.png'
// const iconActions = [
//   {
//     id: "phone",
//     icon: FaPhoneAlt,
//     type: "link",
//     href: "tel:+919876543210", // Replace with your phone number
//   },
//   {
//     id: "calendar",
//     icon: FaCalendarAlt,
//     type: "button",
//     action: () => window.open("https://yourdomain.com/appointment", "_blank"),
//   },
//   {
//     id: "doctor",
//     icon: FaStethoscope,
//     type: "button",
//     action: () => scrollToSection?.("doctors"),
//   },
//   {
//     id: "message",
//     icon: FaComments,
//     type: "link",
//     href: "https://wa.me/919876543210", // Replace with WhatsApp number
//   },
// ];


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
     <div className="relative h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* 🔁 Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src={homeBgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* 🔳 Overlay Content */}
      <div className="flex flex-row  relative z-10 max-w-8xl mx-auto w-full px-6 ml-24 ">
        <div className='pt-52'>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white text-stroke-orange drop-shadow-lg">
          Welcome to Sankhya <br />
          Hospital – Your <br />
          <span className="text-orange-500">Health</span>, Our{' '}
          <span className="text-green-800">Priority</span>
        </h1>
        <p className="text-sm md:text-base text-gray-800 mt-4 font-medium drop-shadow-md">
          Trusted care, expert doctors, advanced diagnostics
        </p>
        </div>
        <div className="w-[450px] ml-48 " ><img src={DoctorImg} /></div>
      </div>
      

      {/* 📍 Fixed Right Icon Bar */}
      <div className="fixed top-1/2 right-0 space-y-6 z-20">
  {iconActions.map(({ id, icon: Icon, type, href, action }) => (
    type === "link" ? (
      <a
        key={id}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-teal-700 p-3 rounded-l-full rounded-r-none text-white shadow-lg hover:bg-teal-600 cursor-pointer block"
      >
        <Icon />
      </a>
    ) : (
      <button
        key={id}
        onClick={action}
        className="bg-teal-700 p-3 rounded-l-full rounded-r-none text-white shadow-lg hover:bg-teal-600 cursor-pointer block"
      >
        <Icon />
      </button>
    )
  ))}
</div>

       {/* Right fixed icon bar */}
      <div className="fixed top-1/2 right-0 space-y-6 z-50">
        <div className="bg-teal-700 p-3 rounded-l-full rounded-r-none text-white shadow-lg hover:bg-teal-600 cursor-pointer">
          <FaPhoneAlt />
        </div>
        <div className="bg-teal-700 p-3 rounded-l-full rounded-r-none text-white shadow-lg hover:bg-teal-600 cursor-pointer">
          <FaCalendarAlt />
        </div>
        <div className="bg-teal-700 p-3 rounded-l-full rounded-r-none text-white shadow-lg hover:bg-teal-600 cursor-pointer">
          <FaStethoscope />
        </div>
        <div className="bg-teal-700 p-3 rounded-l-full rounded-r-none text-white shadow-lg hover:bg-teal-600 cursor-pointer">
          <FaComments />
        </div>
      </div>
    </div>
  );
};

export default Home;

