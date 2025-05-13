import React from 'react';
import TalkImage from '../assets/Group 3.png';
import TickIcon from '../assets/diamond 1.png';

const topics = [
  "How to Prepare for Surgery",
  "Recognizing Early Signs of Stroke, Cancer, Heart Attack",
  "Post-Surgical Lifestyle Changes",
  "Pain Management and Mobility",
  "Men’s & Women’s Surgical Health",
  "Mental Well-being Before and After Surgery",
];

const HealthTalkSection = () => {
  return (
    <section className="bg-[#F8FAFB] py-12 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-2 items-center">

        {/* Left Images Stack */}
        <div className="relative space-y-8">
          <div className="relative z-10">
            <img
              src={TalkImage}
              alt="Health Talk 1"
              className="rounded-lg w-full md:w-[70%]"
            />
          </div>
        </div>

        {/* Right Content */}
        <div>
          <span className="text-sm font-semibold text-[#175F74] uppercase tracking-wide flex items-center gap-3">
            HEALTH TALK
            <span className="h-px w-[260px] bg-[#175F74] "></span>
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            Knowledge is Preventive Power
          </h2>

          <p className="text-gray-600 mt-4 leading-relaxed">
            At Sankhya Hospitals, we believe that informed patients lead healthier lives.
            That’s why we regularly host community-focused health talks, interactive webinars,
            and in-hospital education sessions designed to empower individuals and families
            with practical health knowledge.
          </p>

          <h3 className="text-[#E59138] font-semibold mt-6 mb-4">
            Topics We Cover Include:
          </h3>

          <ul className="space-y-4">
            {topics.map((topic, index) => (
              <li key={index} className="flex items-start gap-3">
                <img
                  src={TickIcon}
                  alt="Tick mark"
                  className="w-5 h-5 mt-1 flex-shrink-0"
                />
                <span className="text-gray-700 text-[15px] leading-relaxed">{topic}</span>
              </li>
            ))}
          </ul>

          <p className="text-gray-600 mt-6 text-[15px] leading-relaxed">
            Speakers include our specialists, senior nurses, physiotherapists, and psychologists.
            Because informed patients make healthier choices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HealthTalkSection;
