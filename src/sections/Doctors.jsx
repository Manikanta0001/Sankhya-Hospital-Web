import React from 'react';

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
      <div className="absolute inset-0 bg-[url('src/assets/bg-doctors.jpg')] opacity-20 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">Our Doctors</span>
            <span className="h-px w-[260px] bg-[#175F74] "></span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            Trusted <span className="text-[#175F74]">Experts</span> Personalized <span className="text-orange-500">Care</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed">
            At Sankya Hospitals, our team of highly qualified and compassionate doctors is the backbone of our commitment to exceptional healthcare.
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {doctors.map((doctor, index) => (
            <div key={index} className="bg-[#175F74] rounded-lg overflow-hidden shadow-lg">
              <img src={doctor.image} alt={doctor.name} className="w-full h-64 sm:h-72 object-cover p-3" />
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

        <div className="flex justify-center gap-3 mt-8">
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-200 transition">
            <img src="/Images/leftarrow.png" alt="Previous" className="w-8 h-8" />
          </button>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-200 transition">
            <img src="/Images/rightarrow.png" alt="Next" className="w-8 h-8" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
