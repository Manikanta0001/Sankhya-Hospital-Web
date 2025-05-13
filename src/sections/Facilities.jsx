import React from 'react'

const facilities = [
  {
    title: "75-Bed Modern Facility",
    description: "Spacious, well-equipped inpatient rooms for all levels of care.",
    icon: "/Images/hospital-bed.png", 
  },
  {
    title: "24/7 Emergency Services",
    description: "Round-the-clock emergency and trauma support with rapid response.",
    icon: "/Images/emergency-call.png",
  },
  {
    title: "2 Fully Equipped Ambulances",
    description: "Fast, safe, and reliable patient transport for critical needs.",
    icon: "Images/ambulance.png",
  },
  {
    title: "Zero-Infection Rate Protocols",
    description: "World-class hygiene standards and infection control practices.",
    icon: "/Images/stop.png",
  },
  {
    title: "100,000+ Successful Surgeries Performed",
    description: "A legacy of surgical excellence and patient trust.",
    icon: "/Images/surgery-room.png",
  },
];

function Facilities() {
  return (
    <div className="bg-white px-4 py-12 md:px-12 lg:px-20">
         <div className="mb-10 max-w-3xl">
        <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">Our Doctors</span>
            <span className="h-px w-[260px] bg-[#175F74] "></span>
          </div>
        <h2 className="font-semibold text-[41px] leading-[56px] tracking-[0px] font-inter">
          Built for Excellence. Trusted by Thousands.
        </h2>
      </div>

      {/* Facility Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {facilities.map((item, index) => (
          <div
            key={index}
            className="bg-[#F3F9FB] p-6 rounded-2xl shadow-sm flex flex-col items-center text-center "
          >
            <img src={item.icon} alt="" className="w-12 h-12 mb-4" />
            <h3 className="text-sm font-semibold text-[#175F74] mb-1">{item.title}</h3>
            <p className="text-[#000000]">{item.description}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Facilities