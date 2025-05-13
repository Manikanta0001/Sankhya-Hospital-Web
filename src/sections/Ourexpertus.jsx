import React from "react";

const testimonials = [
  {
    name: "Dr. Arvind Menon",
    title: "Consultant Neurosurgeon",
    message:
      "Here at Sankhya, I can truly practice patient-first care. Time is not rushed, support is constant, and we are encouraged to treat every case as unique.",
    image: "/Images/dr.aravind.png",
  },
  {
    name: "Dr. Shruti Desai",
    title: "GI & Laparoscopic Surgeon",
    message:
      "Unlike many hospitals, Sankhya believes outcomes come from teamwork. It’s not just the surgery—it’s the whole care ecosystem.",
    image: "/Images/dr.shruthi.png",
  },
];

function Ourexpertus() {
  return (
    <div className="bg-[#F5F5F1] px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-[#175F74] font-semibold text-sm tracking-wide  border-[#175F74]  pb-1 mb-4">
            OUR EXPERT VOICES
          </p>
          <h2 className="text-4xl font-bold mb-4">Voices of Care</h2>
          <p className="font-medium text-sm leading-6">
            At Sankhya Hospitals, our doctors don’t just provide exceptional
            care — they are passionate advocates for <br /> patient well-being. Hear
            directly from our medical experts as they share their experiences,
            values, and the <br />impact of compassionate care.
          </p>
        </div>

        <p className="text-[16px] font-semibold text-[#E59035] mb-6">
          From Our Doctors:
        </p>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {testimonials.map((testimonial, index) => (
            <div className="flex gap-4" key={index}>
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-[200px] h-[200px] object-cover "
              />
              <p className="font-normal text-[18px] leading-[30px] tracking-[0.01em] mb-4">
                {testimonial.message}
                <br />
                <span className="font-bold">
                  – {testimonial.name}, {testimonial.title}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <div className="flex justify-end gap-4 mt-10">
          <button className="w-10 h-10 border border-black rounded-full flex items-center justify-center">
            ←
          </button>
          <button className="w-10 h-10 border border-black rounded-full flex items-center justify-center">
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Ourexpertus;
