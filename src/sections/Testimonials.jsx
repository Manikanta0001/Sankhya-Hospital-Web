import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "From the moment I entered Sankhya, I felt like more than just a patient. The nurses held my hand before surgery, the doctor explained every step, and the recovery was faster than I imagined.",
    name: "Mrs. Anjali S, 58, Breast Cancer Surgery",
    rating: 4.5,
  },
  {
    quote:
      "This hospital changed my perception of what surgery means. It felt less like a hospital, more like a healing center.",
    name: "Mr. Ravi T, 42, Spine Surgery",
    rating: 4.5,
  },
  {
    quote:
      "The care coordinator answered my questions even at midnight. That's rare. That's Sankhya.",
    name: "Mrs. Fatima K., 64, Knee Replacement",
    rating: 4.5,
  },
];

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center mt-2 text-sm">
      {Array.from({ length: fullStars }).map((_, i) => (
        <img
          key={`full-${i}`}
          src="/Images/fullstar.png"
          alt="Full Star"
          className="w-5 h-5"
        />
      ))}
      {hasHalfStar && (
        <img src="/Images/halfstar.png" alt="Half Star" className="w-5 h-5" />
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <img
          key={`empty-${i}`}
          src="/images/star-empty.png"
          alt="Empty Star"
          className="w-5 h-5"
        />
      ))}
      <span className="text-gray-700 ml-2">{rating}/5</span>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section className="bg-[#f1f8fb] py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide">
            TESTIMONIALS
          </span>
          <span className="h-px w-[260px] bg-[#175F74] "></span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
          Words That Inspire Us Daily
        </h2>
        <p className="text-[#E59035] font-semibold mb-8">From Our Patients:</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl w-full max-w-[400px] mx-auto min-h-[300px] flex flex-col gap-3 shadow-md hover:shadow-lg transition-shadow"
            >
              <img
                src="/quote_6314351 1.png"
                alt="Quote"
                className="w-6 h-6"
                loading="lazy"
              />
              <p className="text-gray-800 text-sm leading-relaxed flex-grow">
                {t.quote}
              </p>
              <div>
                <StarRating rating={t.rating} />
                <p className="text-black font-semibold mt-2">{t.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-4">
          <button className="bg-orange-400 text-white px-6 py-2 rounded-full font-medium hover:bg-orange-500 transition-colors w-full sm:w-auto">
            Write Review
          </button>

          <div className="flex justify-center sm:justify-end gap-4 mt-4 sm:mt-10">
            <button className="flex items-center justify-center hover:bg-gray-200 p-2 rounded-full">
              <img
                src="/Images/leftarrow.png"
                alt="Previous"
                className="w-8 h-8"
              />
            </button>
            <button className="flex items-center justify-center hover:bg-gray-200 p-2 rounded-full">
              <img
                src="/Images/rightarrow.png"
                alt="Next"
                className="w-8 h-8"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
