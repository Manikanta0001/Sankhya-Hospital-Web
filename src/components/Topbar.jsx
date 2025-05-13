import { FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FaYoutube, FaFacebookF, FaLinkedinIn, FaXTwitter, FaInstagram } from "react-icons/fa6";
import Location from "../assets/Location-Vector.svg";
import PhoneTop from "../assets/Icon.svg";
import Youtube from "../assets/Youtube.svg";
import Facebook from "../assets/2023_Facebook_icon.svg";
import LinkedIn from "../assets/linkedIn.svg";
import Twitter from "../assets/x.svg";
import Instagram from "../assets/Instagram_logo_2022.svg";


export default function TopBar() {
  return (
    <div className="bg-[#175F74] text-white text-sm h-[50px] px-4 flex justify-between items-center">
      {/* Left: Location and Contact */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
        <div className="flex items-center ml-8 gap-1">
          {/* <FaMapMarkerAlt className="text-white" /> */}
          <img src={Location} alt="Location" className="w-4 h-4" />
          <span>Kukatpally, </span>
          <span>Telangana</span>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6" >
        <div className="flex items-center gap-2">
          {/* <FaPhoneAlt className="text-white" /> */}
          <img src={PhoneTop} alt="phone" className="w-4 h-4" />
          <span>
            040-67044444, </span>
          <span> 040-67044446,</span>
          <span> 9908537777,</span>
          <span> 9998108108</span>
        </div>
      </div>

      {/* Right: Social Icons */}
      <div className="flex gap-4 mr-8 text-white text-lg">
        <a href="https://www.youtube.com/@sankhyahospitals" aria-label="YouTube"><img src={Youtube} alt="YouTube" className="w-6 h-6" /></a>
        <a href="https://www.facebook.com/sankhyahospitalshyd" aria-label="Facebook"><img src={Facebook} alt="Facebook" className="w-6 h-6" /></a>
        <a href="https://www.linkedin.com/company/sankhyahospitals/" aria-label="LinkedIn"><img src={LinkedIn} alt="LinkedIn" className="w-6 h-6" /></a>
        <a href="https://x.com/SankhyaH99913" aria-label="Twitter"><img src={Twitter} alt="Twitter" className="w-6 h-6" /></a>
        <a href="https://www.instagram.com/sankhyahospitals/" aria-label="Instagram"><img src={Instagram} alt="Instagram" className="w-6 h-6" /></a>
      </div>
    </div>
  );
}
