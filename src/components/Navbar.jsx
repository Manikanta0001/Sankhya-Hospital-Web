
import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import TopBar from './Topbar';
import Logo from "../assets/Logo.svg"

const Navbar = ({ scrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen(!menuOpen);

  const handleNavClick = (section) => {
    scrollToSection(section);
    setMenuOpen(false); // Close mobile menu
  };

  const navItems = ["Home", "About", "Doctors", "Services", "Specialities", "Insurance", "Blogs"];

  return (
    <nav className="fixed w-full  bg-white shadow-md z-50">
      <TopBar />
      <div className="max-w-7xl mx-auto h-[80px] flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold text-green-600">
          <img src={Logo} alt="Sankhya Hospitals" className="h-14" />
          </div>

        {/* Desktop Nav Links (visible from md and up) */}
        <ul className="hidden md:flex gap-12">
          {navItems.map((item) => (
            <li
              key={item}
              className=" text-lg font-medium hover:scale-110 hover:text-orange-400 hover:drop-shadow-lg transition duration-300 ease-in-out cursor-pointer"
              onClick={() => handleNavClick(item.toLowerCase())}
            >
              {item}
            </li>
          ))}
        </ul>

        <buttton className="bg-[#E59035] px-6 py-3 rounded-full text-white  hover:shadow-2xl hover:bg-[#ecaf6d]  ">Book Appointment</buttton>

        {/* Hamburger Icon (visible below md only) */}
        <div className="md:hidden">
          <button
            onClick={handleMenuToggle}
            className="text-2xl text-gray-700 focus:outline-none"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav (shown when hamburger is clicked) */}
      {menuOpen && (
        <ul className="md:hidden bg-white px-4 pb-4 space-y-2">
          {navItems.map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-blue-600 transition"
              onClick={() => handleNavClick(item.toLowerCase())}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
