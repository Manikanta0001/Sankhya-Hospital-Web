import React, { useState } from 'react';

const faqs = [
  {
    question: 'What specialties are available at Sankhya Hospitals?',
    answer: (
      <>
        We offer a wide range of specialties including Cardiology, Neurology, Orthopedics, General Medicine, Pediatrics, Gynecology, ENT, and more.<br />
        Visit <a href="#" className="text-[#3C3586] underline font-semibold">Our Specialties</a> section to explore all departments.
      </>
    ),
  },
  {
    question: 'Are emergency services available 24/7?',
    answer: 'Yes, our emergency services are available round-the-clock, every day of the year.',
  },
  {
    question: 'What insurance plans do you accept?',
    answer: 'We accept a wide range of insurance providers. Please contact our billing department for details.',
  },
  {
    question: 'How can I access my test reports or medical records?',
    answer: 'You can access your test reports and medical records through our patient portal or by visiting the hospital records department.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0); // Open first question by default

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12 sm:py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 mt-2 sm:mt-4 text-sm sm:text-base">
          Everything you need to know about our services and billing.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-gray-200 pb-4">
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left font-semibold text-base sm:text-lg py-3 focus:outline-none"
            >
              <span>{faq.question}</span>
              <span className="ml-4 flex items-center justify-center w-6 h-6 rounded-full border border-gray-900 text-[#175F74] text-sm sm:text-base">
                {openIndex === index ? '−' : '+'}
              </span>
            </button>
            {openIndex === index && (
              <div className="text-gray-900 text-sm sm:text-base mt-2 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
