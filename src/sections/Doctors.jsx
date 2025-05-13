import React from 'react';
import Doctor1 from '../assets/Frame 1597882655 (1).png';
import Doctor2 from '../assets/Frame 1597882655 (2).png';
import Doctor3 from '../assets/Frame 1597882655 (3).png';
import bgDoctors from '../assets/bg-doctors.jpg';
import ArrowPrev from '../assets/Vector (1).svg';
import ArrowNext from '../assets/Vector.svg';

const doctors = [
  {
    name: 'Dr. Maitrayee Chennu',
    specialty: 'Gynecologist and Laparoscopic Surgeon',
    image: '/Images/dr.maitrayee.png',
  },
  {
    name: 'Dr. Karanam Madhuri',
    specialty: 'General Physician',
    image: '/Images/dr.divya.png',
  },
  {
    name: 'Dr. Kallepalli Divya',
    specialty: 'ENT Specialist',
    image: '/Images/dr.maduri.png',
  },
];

const DoctorsSection = () => {
  return (
    <section className="relative bg-white py-16 px-4 md:px-20 overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: `url(${bgDoctors})` }}
      ></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">Our Doctors</span>
            <span className="h-px w-[260px] bg-[#175F74]"></span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Trusted <span className="text-[#175F74]">Experts</span><br />
            Personalized <span className="text-orange-500">Care</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed">
            At Sankya Hospitals, our team of highly qualified and compassionate doctors is the backbone of our commitment to exceptional healthcare.
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctors.map((doctor, index) => (
            <div key={index} className="bg-[#175F74] rounded-lg overflow-hidden shadow-lg">
              <img src={doctor.image} alt={doctor.name} className="w-full h-68 p-3 object-cover" />
              <div className="p-4 text-white">
                <h3 className="font-semibold text-lg mb-1">{doctor.name}</h3>
                <p className="text-sm italic mb-4">{doctor.specialty}</p>
                <button className="bg-[#F1A13C] hover:bg-[#d98e34] text-white font-semibold py-2 px-4 rounded">
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <div className="flex justify-center gap-3 mt-8">
          <button className="flex items-center justify-center hover:bg-gray-200 p-2 rounded-full">
            <img src={ArrowPrev} alt="Previous" className="w-8 h-8" />
          </button>
          <button className="flex items-center justify-center hover:bg-gray-200 p-2 rounded-full">
            <img src={ArrowNext} alt="Next" className="w-8 h-8" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
