import React from "react";

const specialties = [
  { title: "Cardiology", image: "/Images/cardiology.png" },
  { title: "Neurology", image: "/Images/neurology.png" },
  { title: "Orthopedics", image: "/Images/orthopedics.png" },
  { title: "Gynecology & Obstetrics", image: "/Images/gynecology.png" },
  { title: "Pediatrics", image: "/Images/pediatrics.png" },
  { title: "Dermatology", image: "/Images/dermatology (2).svg" },
  { title: "Oncology", image: "/Images/cancer-cell.svg" },
  { title: "Urology", image: "/Images/urology.svg" },
  { title: "Pulmonology", image: "/Images/pulmonology.svg" },
  { title: "General Surgery", image: "/Images/anesthesia.svg" },
];

const Specialities = () => {
  return (
    <div className="bg-[#F5F5F1] px-4 sm:px-6 md:px-12 lg:px-20 py-12">
      {/* Header Section */}
      <div className="mb-10 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
          <span className="text-xs sm:text-sm font-semibold text-[#175F74] uppercase tracking-wide">
            OUR SPECIALITIES
          </span>
          <span className="h-px w-[180px] sm:w-[260px] bg-[#175F74]"></span>
        </div>

        <h2 className="font-semibold text-3xl sm:text-4xl md:text-[41px] leading-snug md:leading-[56px] tracking-tight font-inter mb-4">
          Comprehensive Medical <span className="text-[#175F74]">Care</span>
          <br className="hidden sm:block" />
          Under <span className="text-[#E59035]">One Roof</span>
        </h2>

        <p className="font-medium text-sm sm:text-base leading-relaxed font-inter text-gray-700">
          At Sankhya Hospital, we offer a wide range of specialized departments
          led by highly qualified doctors.
          <br className="hidden sm:block" />
          Here are some of our key specialties:
        </p>
      </div>

      {/* Specialties Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {specialties.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-sm p-4 flex flex-col justify-between items-center text-center hover:shadow-lg transition-shadow h-60"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-24 sm:h-24 object-contain mb-4"
            />
            <div className="min-h-[48px] flex items-center justify-center px-2">
              <p className="font-bold text-sm sm:text-base md:text-lg text-[#175F74] font-inter text-center leading-tight mb-6">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Specialities;
