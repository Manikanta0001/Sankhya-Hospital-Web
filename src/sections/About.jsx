import React from 'react';

const About = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-12 md:py-20 bg-[#F1F8F9] text-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Text Content */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs sm:text-sm font-semibold text-[#175F74] uppercase tracking-wide">ABOUT US</span>
            <span className="h-px flex-1 bg-[#175F74]"></span>
          </div>
          <h2 className="font-semibold text-3xl sm:text-4xl md:text-[41px] leading-tight md:leading-[56px] tracking-tight font-inter mb-4">
            Where <span className="text-[#175F74]">Compassion</span> Meets <br className="hidden sm:block" />
            Clinical <span className="text-[#E59035]">Excellence</span>
          </h2>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed font-inter">
            <p>
              At Sankhya Hospital, we believe healthcare is not just about curing disease—it's about treating people with empathy, dignity, and respect. Our philosophy, “Patient First. Always.”, is not just a slogan—it’s the foundation of everything we do.
            </p>
            <p>
              In a world where healthcare often feels overwhelming, impersonal, and transactional,
              we envisioned something different. We asked ourselves: What if a hospital could feel
              like a place of hope instead of fear? What if patients felt heard, not hurried? What if
              clinical excellence came hand-in-hand with emotional support?
            </p>
            <p>
              From that vision, Sankhya Hospital was born—a modern healthcare destination designed
              to elevate the patient experience at every level.
            </p>
          </div>
        </div>

        {/* Right Image + Caption */}
        <div className="text-center">
          <div className="w-full max-w-sm mx-auto">
            <img 
              src="/Images/Chairman.png" 
              alt="Doctor" 
              className="w-full h-auto object-cover rounded-lg shadow-md"
            />
          </div>
          <div className="mt-4">
            <p className="font-semibold text-gray-800 text-base sm:text-lg">Doctor Name</p>
            <p className="text-[#E59035] text-sm sm:text-base">Chairman</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
