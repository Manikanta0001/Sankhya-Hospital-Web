// src/sections/Home.jsx
import React from 'react';

const Home = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-blue-500 text-center ">
      <h1 className="text-4xl font-bold mb-4 ">Welcome to Sankhya Hospital</h1>
      <p className="text-lg text-gray-600">Trusted care, expert doctors, advanced diagnostics</p>
      <div className="hidden lg:hidden text-green-500">Desktop View</div>
      <div className="block md:block text-red-500">Mobile View</div>


    </div>
  );
};

export default Home;

