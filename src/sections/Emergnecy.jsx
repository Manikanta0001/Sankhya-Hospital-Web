import React from "react";

const Emergency = () => {
  return (
    <div className="bg-[#175F74] w-full h-auto flex flex-col md:flex-row justify-between items-center px-6 md:px-0 py-10 gap-8">
      
      {/* Text Section */}
      <div className="w-full md:w-1/2 md:pl-40">
        <h1 className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl mb-4">
          24/7 Emergency Care
        </h1>

        <p className="text-[#E59035] font-bold mb-4 text-base sm:text-lg">
          Rapid Response. Critical Expertise. Life-Saving Support.
        </p>

        <p className="text-white text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
          When every second counts, trust Sankhya Hospitals for immediate and
          expert emergency medical attention — available 24/7. Our fully
          equipped ambulance services, trauma units, and critical care teams are
          always on standby to handle any medical crisis with speed, precision,
          and compassion.
        </p>

        <button className="bg-[#E59035] rounded-full text-white px-6 py-3 text-base sm:text-lg font-bold hover:bg-red-700 transition-colors">
          Call Emergency
        </button>
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end px-4 md:px-0">
        <img
          src="/Ellipse 3.svg"
          alt="Emergency care team at Sankhya Hospitals"
          className="w-full max-w-[400px] sm:max-w-[450px] h-auto object-contain rounded-lg"
        />
      </div>

    </div>
  );
};

export default Emergency;
