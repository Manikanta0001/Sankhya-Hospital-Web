// src/components/BlogArticle.jsx
import React from "react";
import blogImage from "../assets/tensiometer-bp.svg"; // Replace with your image
import Footer from "../components/Footer";
import ContactUs from "../components/ContactUs";

const BlogArticle = () => {
  const blogData = [
    {
      id: "preventive-healthcare",
      title: "Preventive Healthcare: Why Annual Checkups Matter",
      author: "Naina",
      date: "10 May 2025",
      image: blogImage,
      highlight: "Because early detection saves lives, not just costs.",
      content: [
        "In today’s fast-paced world, we often prioritize everything but our health—until a serious issue demands our attention. But what if the key to long-term wellness isn’t just treating illness, but preventing it altogether?",
        "Annual health checkups are not just for the elderly or those with existing conditions. They are essential for everyone, regardless of age or their “healthy” self-assessment. Routine checkups can detect silent illnesses that go unnoticed, ensure early care, even short-circuit complex problems before they arise."
      ],
      subheading: "Key Benefits of Annual Checkups:",
      bullets: [
        { title: "Early Diagnosis", text: "Timely detection improves the success rate of treatment." },
        { title: "Preventive Measures", text: "Stop diseases before they take hold." },
        { title: "Lifestyle Guidance", text: "Personalized advice to help live healthier." },
        { title: "Vaccinations & Screenings", text: "Stay protected with up-to-date medical checks." }
      ],
      summary: "At Sankhya Hospital, our preventive care packages are designed to guide you on the proactive path of your health—empowering you to live stress-free and make smart health decisions.",
      cta: "Book your Annual Health Checkup today — because prevention is always better than cure."
    }
    // Add more blog objects here if needed
  ];

  return (
    <>
    <div className="max-w-6xl mx-auto py-10 px-4">
      {blogData.map((article) => (
        <div key={article.id} className="mb-16">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 mt-28">
            {article.title}
          </h1>

          {/* Meta Info */}
          <p className="text-sm text-gray-600 mb-6">
            <span className="text-blue-600 font-semibold">{article.author}</span> • {article.date}
          </p>

          {/* Image */}
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-auto rounded-lg mb-8"
          />

          {/* Highlight */}
          <p className="text-orange-600 font-semibold mb-4">
            {article.highlight}
          </p>

          {/* Paragraphs */}
          {article.content.map((paragraph, index) => (
            <p key={index} className="text-gray-800 mb-4 leading-relaxed">
              {paragraph}
            </p>
          ))}

          {/* Subheading */}
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {article.subheading}
          </h2>

          {/* Bullet Points */}
          <ul className="list-disc list-inside text-gray-800 space-y-2 mb-6">
            {article.bullets.map((point, idx) => (
              <li key={idx}>
                <span className="font-medium text-blue-600">{point.title}:</span> {point.text}
              </li>
            ))}
          </ul>

          {/* Summary */}
          <p className="text-gray-800 mb-4 leading-relaxed">{article.summary}</p>

          {/* CTA */}
          <p className="text-blue-600 font-semibold underline cursor-pointer hover:text-blue-800 transition">
            {article.cta}
          </p>
        </div>
      ))}
    </div>
    <div className="relative mt-80">
        <div className="absolute top-[-350px] left-1/2 transform -translate-x-1/2 w-full max-w-6xl z-20">
          <ContactUs />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default BlogArticle;
