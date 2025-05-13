// src/components/Footer.jsx
// import { FaFacebookF, FaYoutube, FaLinkedinIn, FaXTwitter, FaInstagram } from 'react-icons/fa6';
import ContactUs from "../components/ContactUs"
import Location from "../assets/Location-Vector.svg";
import PhoneTop from "../assets/Icon.svg";
import Youtube from "../assets/Youtube.svg";
import Facebook from "../assets/2023_Facebook_icon.svg";
import LinkedIn from "../assets/linkedIn.svg";
import Twitter from "../assets/x.svg";
import Instagram from "../assets/Instagram_logo_2022.svg";

const Footer = () => {
  return (
   <footer className="bg-[#155c6c] text-white h-[700px] py-10 px-4 flex flex-col justify-end">
  <div className=" max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-72">
    {/* Left Links */}
    <div className="space-y-6">
      <p>About Us</p>
      <p>Our Doctors</p>
      <p>Our Services</p>
      <p>Blog</p>
      <p>FAQ’s</p>
      <p>Privacy Policy</p>
    </div>

    {/* Spacer or Logo */}
    <div></div>

    {/* Contact & Socials */}
    <div className="space-y-4">
      <div>
        <p className="font-bold space-y-2">PHONE:</p>
        <p>040-67044444</p>
        <p>040-67044446</p>
        <p>9908537777</p>
        <p>9998108108</p>
      </div>
      <div>
        <p className="font-bold mb-2">Follow Us On:</p>
        <div className="flex gap-4 text-2xl">
          {/* <img src={Youtube} alt="Youtube" className="w-6 h-6" />
           <img src={Facebook} alt="Faceboo" className="w-6 h-6" />
          <img src={LinkedIn} alt="LinkedIn" className="w-6 h-6" />
          <img src={Twitter} alt="Twitter" className="w-6 h-6" />
          <img src={Instagram} alt="Instagram" className="w-6 h-6" /> */}
           <a href="https://www.youtube.com/@sankhyahospitals" aria-label="YouTube"><img src={Youtube} alt="YouTube" className="w-6 h-6" /></a>
                  <a href="https://www.facebook.com/sankhyahospitalshyd" aria-label="Facebook"><img src={Facebook} alt="Facebook" className="w-6 h-6" /></a>
                  <a href="https://www.linkedin.com/company/sankhyahospitals/" aria-label="LinkedIn"><img src={LinkedIn} alt="LinkedIn" className="w-6 h-6" /></a>
                  <a href="https://x.com/SankhyaH99913" aria-label="Twitter"><img src={Twitter} alt="Twitter" className="w-6 h-6" /></a>
                  <a href="https://www.instagram.com/sankhyahospitals/" aria-label="Instagram"><img src={Instagram} alt="Instagram" className="w-6 h-6" /></a>
        </div>
      </div>
    </div>
  </div>

  <div className="text-center text-sm mt-8">
    <p>Copyright © 2025 All Rights Reserved</p>
  </div>
</footer>
  );
};

export default Footer;
