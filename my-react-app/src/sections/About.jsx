// src/sections/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-white text-center">
      <h2 className="text-3xl font-semibold mb-4">About Us</h2>
      <p className="max-w-xl text-gray-700">
        Sankhya Hospital is committed to providing the highest quality healthcare services. We blend modern medicine with compassion to ensure the well-being of every patient.
      </p>
    </div>
  );
};

export default About;
