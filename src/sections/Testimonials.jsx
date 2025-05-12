import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    quote: "From the moment I entered Sankhya, I felt like more than just a patient. The nurses held my hand before surgery, the doctor explained every step, and the recovery was faster than I imagined.",
    name: "Mrs. Anjali S, 58, Breast Cancer Surgery",
    rating: 4.5,
  },
  {
    quote: "This hospital changed my perception of what surgery means. It felt less like a hospital, more like a healing center.",
    name: "Mr. Ravi T, 42, Spine Surgery",
    rating: 4.5,
  },
  {
    quote: "The care coordinator answered my questions even at midnight. That's rare. That's Sankhya.",
    name: "Mrs. Fatima K., 64, Knee Replacement",
    rating: 4.5,
  },
];

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const stars = Array.from({ length: 5 }, (_, i) => (
    <FaStar
      key={i}
      className={i < fullStars ? "text-yellow-400" : "text-gray-300"}
    />
  ));
  return (
    <div className="flex items-center mt-2 text-sm">
      {stars}
      <span className="text-gray-700 ml-2">{rating}/5</span>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section className="bg-[#f1f8fb] py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">TESTIMONIALS</span>
            <span className="h-px w-[260px] bg-[#175F74] "></span>
          </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Words That Inspire Us Daily</h2>
        <p className="text-[#E59035] font-semibold mb-8">From Our Patients:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl w-full max-w-[400px] mx-auto h-[300px] flex flex-col gap-3 shadow-md hover:shadow-lg transition-shadow"
            >
              <img 
                src="/quote_6314351 1.png" 
                alt="Quote" 
                className="w-6 h-6" 
                loading="lazy"
              />
              <p className="text-gray-800 text-sm leading-relaxed flex-grow">{t.quote}</p>
              <div>
                <StarRating rating={t.rating} />
                <p className="text-black font-semibold mt-2">{t.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <button className="bg-orange-400 text-white px-6 py-2 rounded-full font-medium hover:bg-orange-500 transition-colors w-full sm:w-auto">
            Write Review
          </button>
          <div className="flex gap-4">
            <button className="p-2 border rounded-full hover:bg-gray-100 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24" fill="#1f1f1f">
                <path d="m480-320 56-56-64-64h168v-80H472l64-64-56-56-160 160 160 160Zm0 240q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83 31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/>
              </svg>
            </button>
            <button className="p-2 border rounded-full hover:bg-gray-100 transition-colors">
              <img 
                src="/Vector.png" 
                alt="Next" 
                width="21" 
                height="24" 
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;