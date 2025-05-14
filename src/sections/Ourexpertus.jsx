import React from "react";

const testimonials = [
  {
    name: "Dr. Lakshmi Suchitra",
    title: "General Surgeon",
    message:
      "Here at Sankhya, I can truly practice patient-first care. Time is not rushed, support is constant, and we are encouraged to treat every case as unique.",
    image: "/Images/dr.suchaitra.png",
  },
  {
    name: "Dr. Anjani Kumar",
    title: "Orthopaedic Surgeon",
    message:
      "Unlike many hospitals, Sankhya believes outcomes come from teamwork. It’s not just the surgery—it’s the whole care ecosystem.",
    image: "/Images/dr.anjanikumar.png",
  },
];

function Ourexpertus() {
  return (
    <div className="bg-[#F5F5F1] px-4 sm:px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">
              OUR EXPERT VOICES
            </span>
            <span className="h-px flex-1 max-w-[260px] bg-[#175F74]"></span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Voices of Care
          </h2>
          <p className="font-medium text-sm sm:text-base leading-6 text-gray-800">
            At Sankhya Hospitals, our doctors don’t just provide exceptional
            care — they are passionate advocates for patient well-being. Hear
            directly from our medical experts as they share their experiences,
            values, and the impact of compassionate care.
          </p>
        </div>

        <p className="text-base sm:text-lg font-semibold text-[#E59035] mb-6">
          From Our Doctors:
        </p>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {testimonials.map((testimonial, index) => (
            <div
              className="flex flex-col sm:flex-row gap-4 items-start"
              key={index}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full max-w-[200px] h-[200px] object-cover rounded-lg"
              />
              <p className="font-normal text-sm sm:text-base md:text-lg leading-relaxed tracking-[0.01em]">
                {testimonial.message}
                <br />
                <span className="font-bold block mt-2">
                  – {testimonial.name}, {testimonial.title}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <div className="flex justify-end gap-4 mt-10">
          <button className="flex items-center justify-center hover:bg-gray-200 p-2 rounded-full">
            <img src="/Images/leftarrow.png" alt="Previous" className="w-8 h-8" />
          </button>
          <button className="flex items-center justify-center hover:bg-gray-200 p-2 rounded-full">
            <img src="/Images/rightarrow.png" alt="Next" className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Ourexpertus;
