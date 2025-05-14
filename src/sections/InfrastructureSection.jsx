import React from 'react';
import TickIcon from '../assets/diamond 1.png';
import HospitalVideo from '../assets/3197638-hd_1920_1080_25fps.mp4';

const InfrastructureSection = () => {
  const features = [
    "Private patient rooms with calming interiors and family accommodation",
    "Day-care surgical units for quicker, less disruptive procedures",
    "ICU and step-down units with round-the-clock monitoring",
    "Modular, infection-controlled operation theatres with laminar airflow",
    "Digitized patient records and real-time access for families",
    "Concierge and care coordinators to manage appointments, queries, and follow-ups",
    "Even small details—like natural lighting, noise reduction, and personalized meal plans—are tailored to support your recovery",
  ];

  return (
    <section className="relative bg-white py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide flex items-center gap-3 mb-4">
            OUR INFRASTRUCTURE
            <span className="h-px w-24 bg-[#175F74]"></span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            Infrastructure Designed Around the Patient
          </h2>
          <p className="text-gray-700 mt-4 max-w-2xl text-sm sm:text-base">
            We believe the environment you heal in matters just as much as the treatment you receive. That’s why Sankhya Hospital offers:
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Features List */}
          <ul className="space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <img
                  src={TickIcon}
                  alt="Tick mark"
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <span className="text-gray-800 text-[15px] leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Video Box */}
          <div className="w-full">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="rounded-lg w-full h-auto shadow-md"
            >
              <source src={HospitalVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfrastructureSection;
