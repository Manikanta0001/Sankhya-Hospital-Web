// src/sections/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="px-6 py-12 md:py-20 bg-[#F1F8F9] text-gray-800">
       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Text Content */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">ABOUT US</span>
            <span className="h-px w-[260px] bg-[#175F74] "></span>
          </div>
          <h2 className="font-semibold text-[41px] leading-[56px] tracking-[0] font-inter mb-4">
            Where <span className="text-[#175F74]">Compassion</span> Meets <br />
            Clinical <span className="text-[#E59035]">Excellence</span>
          </h2>

          <p className="font-medium text-[14px] leading-[24px] tracking-[0] font-inter mb-4 ">
            At Sankhya Hospital, we believe healthcare is not just about curing disease— it’s about treating people with empathy, dignity, and respect. Our philosophy, “Patient First. Always.”, is not just a slogan—it’s the foundation of everything we do.
          </p>

          <p className="font-medium text-[14px] leading-[24px] tracking-[0] font-inter mb-4">
            In a world where healthcare often feels overwhelming, impersonal, and transactional,
            we envisioned something different. We asked ourselves: What if a hospital could feel
            like a place of hope instead of fear? What if patients felt heard, not hurried? What if
            clinical excellence came hand-in-hand with emotional support?
          </p>

          <p className="font-medium text-[14px] leading-[24px] tracking-[0] font-inter mb-4">
            From that vision, Sankhya Hospital was born—a modern healthcare destination designed
            to elevate the patient experience at every level.
          </p>
        </div>

        {/* Right Image + Caption */}
        <div className="relative">
          <div className=" p-1 w-fit mx-auto">
            <img 
              src="/Images/Chairman.png" 
              alt="Doctor" 
              className=" h-auto object-cover"
            />
          </div>
          <div className="mt-4 text-center">
            <p className="font-semibold text-gray-800">Doctor Name</p>
            <p className="text-[#E59035]">Chairman</p>
          </div>
        </div>

      </div>

    </div>
    
  );
};

export default About;
