import React from 'react';
import BlogImage1 from '../assets/Frame 240.png';
import BlogImage2 from '../assets/Frame 240 (1).png';
import BlogImage3 from '../assets/Frame 240 (2).png';

const blogPosts = [
  {
    title: "Preventive Healthcare: Why Annual Checkups Matter",
    description:
      "Routine checkups help detect health issues early and keep chronic conditions in check. Learn how prevention is your first step to long-term wellness.",
    image: BlogImage1,
  },
  {
    title: "Managing Diabetes: Small Changes, Big Impact",
    description:
      "With the right lifestyle choices and medical guidance, diabetes can be managed effectively. Read how simple habits lead to major health improvements.",
    image: BlogImage2,
  },
  {
    title: "Children’s Health: Building Strong Immunity Naturally",
    description:
      "A balanced diet, good sleep, and regular vaccinations can build a child’s immunity. Here’s what every parent should know about raising healthy kids.",
    image: BlogImage3,
  },
];

const BlogSection = () => {
  return (
    <section className="bg-[#F8FAFB] py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide flex items-center gap-3">
          BLOG POSTS
          <span className="h-px w-[240px] bg-[#175F74]"></span>
        </span>

        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
          Health Insights from Sankhya
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl leading-relaxed">
          Stay informed with expert-backed articles on wellness, prevention, and recovery — because better knowledge leads to better health.
        </p>

        {/* Blog cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[200px] sm:h-[220px] md:h-[240px] object-cover"
              />
              <div className="p-4">
                <h3 className="text-[16px] font-semibold text-gray-900 mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-[14px] text-gray-600 leading-relaxed">
                  {post.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View More button */}
        <div className="flex justify-center mt-10">
          <button className="bg-[#E59138] text-white text-[15px] font-medium py-3 px-8 rounded-full hover:bg-[#d8802d] transition">
            View More
          </button>
        </div>
      </div>

      {/* Optional spacing */}
      <div className="mt-20 lg:mt-[350px]"></div>
    </section>
  );
};

export default BlogSection;
