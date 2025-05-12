// src/sections/Specialities.jsx
import React from "react";
const specialties = [
  {
    title: "Cardiology",
    image: "/Images/cardiology.png", 
  },
  {
    title: "Neurology",
    image: "/Images/neurology.png",
  },
  {
    title: "Orthopedics",
    image: "/Images/orthopedics.png",
  },
  {
    title: "Gynecology & Obstetrics",
    image: "/Images/gynecology.png",
  },
  {
    title: "Pediatrics",
    image: "/Images/pediatrics.png",
  },
];

const Specialities = () => {
  return (
    <div className="bg-[#F5F5F1] px-4 py-12 md:px-20">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <h4 className="font-semibold text-[16px] leading-[24px] tracking-[0]  text-[#175F74] font-inter uppercase tracking-small">
            Our Specialities
          </h4>
          <div className="flex-grow h-px bg-[#175F74]"></div>
        </div>

        <h2 className="font-semibold text-[41px] leading-[56px] tracking-[0] font-inter">
          Comprehensive Medical <span className="text-[#175F74]">Care</span>
          <br />
          Under <span className="text-[#E59035]">One Roof</span>
        </h2>

        <p className="font-medium text-[14px] leading-[24px] tracking-[0] font-inter">
          At Sankhya Hospital, we offer a wide range of specialized departments
          led by highly qualified doctors. Here <br /> are some of our key
          specialties:
        </p>
      </div>

      {/* Specialties Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {specialties.map((item, index) => (
          <div
            key={index}
            className="bg-white   rounded-[48px]  shadow-sm p-4 text-center hover:shadow-md transition-shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              className="mx-auto   mb-4 h-40 w-20 object-contain"
            />
            <p className="font-bold text-[20px] leading-[24px] tracking-[0] text-center font-inter text-[#175F74]">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Specialities;
