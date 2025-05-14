import React from "react";

function Medicalopinion() {
  return (
    <div className="bg-[#175F74] py-12 px-4 sm:px-8 lg:px-16 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
      <h2 className="font-semibold text-[32px] sm:text-[40px] md:text-[44px] lg:text-[48px] leading-[40px] sm:leading-[48px] md:leading-[52px] lg:leading-[56px] tracking-[0] font-inter mb-4">
  Get a Second Medical Opinion
</h2>

          <p className="text-[#E59035] font-bold text-sm sm:text-base mb-4">
            Expert Guidance. Peace of Mind. No Delays.
          </p>

          <p className="text-white font-medium text-sm sm:text-base mb-6">
            At Sankhya Hospitals, we understand the importance of confidence in
            your medical decisions. Our senior specialists are here to review
            your case and offer an informed second opinion — within 48 hours.
          </p>

          <h3 className="font-semibold text-lg mb-4">How it works?</h3>

          <ul className="space-y-3 text-sm sm:text-base">
            <li>
              <span className="font-semibold text-white">• Upload Medical Documents</span> – Share your test results, scans, and reports securely.
            </li>
            <li>
              <span className="font-semibold text-white">• Select Concerned Department</span> – Choose the relevant specialty such as Cardiology, Oncology, Orthopedics, etc.
            </li>
            <li>
              <span className="font-semibold text-white">• Describe Your Condition</span> – Tell us your symptoms, diagnosis, and any treatment already received.
            </li>
            <li>
              <span className="font-semibold text-white">• Submit Your Request</span> – Our experts will review and respond with personalized guidance within 48 hours.
            </li>
          </ul>

          <button className="mt-6 bg-[#E59138] hover:bg-[#d17d2d] text-white font-semibold px-6 py-3 rounded-full transition duration-200">
            Request Opinion
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/Images/medical.png"
            alt="Doctor"
            className="w-full max-w-md h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Medicalopinion;
