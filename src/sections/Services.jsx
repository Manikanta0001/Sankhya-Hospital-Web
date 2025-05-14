import React from 'react';

const services = [
  {
    title: 'Elective & Emergency Surgeries',
    desc: 'Skilled surgical teams equipped for urgent and planned procedures.',
  },
  {
    title: 'Day-care & Minimally Invasive Procedures',
    desc: 'Faster recovery, less pain, and reduced hospital stays.',
  },
  {
    title: 'ICU & Post-operative Critical Care',
    desc: 'Round-the-clock expert monitoring for optimal recovery.',
  },
  {
    title: 'ICU & Post-operative Critical Care',
    desc: 'Round-the-clock expert monitoring for optimal recovery.',
  },
  {
    title: 'Pain Management & Rehabilitation',
    desc: 'Comprehensive care plans for effective healing and comfort.',
  },
  {
    title: 'Integrated Pre & Post-Surgical Programs',
    desc: 'Personalized guidance before, during, and after surgery.',
  },
  {
    title: 'Patient Education & Surgery Prep Classes',
    desc: 'Empowering patients with knowledge and confidence.',
  },
  {
    title: 'Dedicated Patient Navigators',
    desc: 'Personalized assistance to guide your entire journey.',
  },
  {
    title: '24×7 Emergency Response Teams',
    desc: 'Immediate intervention when seconds matter.',
  },
  {
    title: 'International Patient Services',
    desc: 'From visas to recovery — full support for overseas patients.',
  },
  {
    title: 'Insurance, Second Opinions & Concierge Assistance',
    desc: 'Hassle-free processes for claims, expert reviews, and travel coordination.',
  },
];

const OurServices = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
      {/* Top section */}
      <div className="mb-10">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">Our Services</span>
          <span className="h-px w-[260px] bg-[#175F74] "></span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold mt-4 leading-tight text-gray-900">
          World-Class <span className="text-[#175F74]">Infrastructure</span> for <br /> Better <span className="text-[#D89229]">Healing</span>
        </h2>
        <p className="mt-4 max-w-3xl text-sm sm:text-base">
          At Sankhya Hospitals, we combine advanced technology, expert surgical teams, and holistic support systems to deliver seamless care that drives results. Whether you're undergoing an elective procedure or facing an emergency, we're with you every step of the way.
        </p>
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {services.map((service, index) => (
          <div key={index} className="bg-[#F1F8F9] rounded-lg p-4 hover:shadow-md transition">
            <h3 className="font-semibold text-gray-900">{service.title}</h3>
            <p className="text-sm text-gray-700 mt-1">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurServices;
