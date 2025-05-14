import { FaPhoneAlt, FaGlobeAsia } from "react-icons/fa";
import Location from "../assets/Location-Vector.svg";
import PhoneTop from "../assets/Icon.svg";
import Globe from "../assets/globe.svg"
import Youtube from "../assets/Youtube.svg";
import Facebook from "../assets/2023_Facebook_icon.svg";
import LinkedIn from "../assets/linkedIn.svg";
import Twitter from "../assets/x.svg";
import Instagram from "../assets/Instagram_logo_2022.svg";

export default function TopBar() {
  return (
    <div className="bg-[#175F74] text-white text-sm h-[50px] px-4 flex justify-between items-center">
      {/* Left: Location */}
      <div className="flex items-center gap-2 ml-2 sm:ml-8">
        <img src={Location} alt="Location" className="w-4 h-4" />
        <span>Kukatpally, Telangana</span>
      </div>

      {/* Center: Phone Numbers (only on larger screens) */}
      <div className="hidden lg:flex items-center gap-2 text-xs">
        <img src={PhoneTop} alt="phone" className="w-4 h-4" />
        <span>040-67044444,</span>
        <span>040-67044446,</span>
        <span>9908537777,</span>
        <span>9998108108</span>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-4 mr-2 sm:mr-8">
        {/* Only show call + globe on mobile */}
        <a href="tel:+919908537777" className="block sm:hidden">
           <img src={PhoneTop} alt="phone" className="w-4 h-4" />
        </a>
         <img src={Globe} alt="globe" className="w-4 h-4 block sm:hidden" />

        {/* Full social icons on larger screens */}
        <div className="hidden sm:flex gap-3">
          <a href="https://www.youtube.com/@sankhyahospitals" aria-label="YouTube">
            <img src={Youtube} alt="YouTube" className="w-5 h-5" />
          </a>
          <a href="https://www.facebook.com/sankhyahospitalshyd" aria-label="Facebook">
            <img src={Facebook} alt="Facebook" className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/company/sankhyahospitals/" aria-label="LinkedIn">
            <img src={LinkedIn} alt="LinkedIn" className="w-5 h-5" />
          </a>
          <a href="https://x.com/SankhyaH99913" aria-label="Twitter">
            <img src={Twitter} alt="Twitter" className="w-5 h-5" />
          </a>
          <a href="https://www.instagram.com/sankhyahospitals/" aria-label="Instagram">
            <img src={Instagram} alt="Instagram" className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
