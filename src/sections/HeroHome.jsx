// src/sections/Home.jsx
import React from 'react';
import { FaPhoneAlt, FaCalendarAlt, FaStethoscope, FaComments } from 'react-icons/fa';


const Home = () => {
  return (
    <div className="h-screen  flex flex-col justify-center items-center  bg-[url('/src/assets/Home-bg.svg')] bg-cover bg-center ">
     {/* Left-aligned content */}
      <div className="max-w-6xl mx-auto w-full px-6">
        <div className="text-left max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-black">
            Welcome to Sankhya <br />
            Hospital – Your <br />
            <span className="text-blue-600">Health</span>, Our{' '}
            <span className="text-orange-500">Priority</span>
          </h1>
          <p className="text-sm md:text-base text-gray-700 mt-4">
            Trusted care, expert doctors, advanced diagnostics
          </p>
        </div>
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

