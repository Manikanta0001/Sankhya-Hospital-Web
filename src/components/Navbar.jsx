
// import React, { useState } from 'react';
// import { HiMenu, HiX } from 'react-icons/hi';
// import TopBar from './Topbar';
// import Logo from "../assets/Logo.svg"

// const Navbar = ({ scrollToSection }) => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleMenuToggle = () => setMenuOpen(!menuOpen);

//   const handleNavClick = (section) => {
//     scrollToSection(section);
//     setMenuOpen(false); // Close mobile menu
//   };

//   const navItems = ["Home", "About", "Doctors", "Services", "Specialities", "Insurance", "Blogs"];

//   return (
//     <nav className="fixed w-full  bg-white shadow-md z-50">
//       <TopBar />
//       <div className="max-w-7xl mx-6 h-[80px] flex justify-between items-center">
//         {/* Logo */}
//         <div className="text-xl  font-bold text-green-600">
//           <img src={Logo} alt="Sankhya Hospitals" className="h-14" />
//           </div>

//         {/* Desktop Nav Links (visible from md and up) */}
//         <ul className="hidden md:flex gap-12">
//           {navItems.map((item) => (
//             <li
//               key={item}
//               className=" text-lg font-medium hover:scale-110 hover:text-orange-400 hover:drop-shadow-lg transition duration-300 ease-in-out cursor-pointer"
//               onClick={() => handleNavClick(item.toLowerCase())}
//             >
//               {item}
//             </li>
//           ))}
//         </ul>

//         <buttton className="hidden md:inline-block bg-[#E59035] px-6 py-3 rounded-full text-white  hover:shadow-2xl hover:bg-[#ecaf6d]  ">Book Appointment</buttton>

//         {/* Hamburger Icon (visible below md only) */}
//         <div className="md:hidden">
//           <button
//             onClick={handleMenuToggle}
//             className="text-2xl text-gray-700 focus:outline-none"
//           >
//             {menuOpen ? <HiX /> : <HiMenu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Dropdown Nav (shown when hamburger is clicked) */}
//       {menuOpen && (
//         <ul className="md:hidden bg-white px-4 pb-4 space-y-2 ">
//           {navItems.map((item) => (
//             <li
//               key={item}
//               className="hover:scale-55 hover:text-orange-400 hover:drop-shadow-lg transition duration-300 ease-in-out cursor-pointer"
//               onClick={() => handleNavClick(item.toLowerCase())}
//             >
//               {item}
//             </li>
//           ))}
//         </ul>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { Link } from "react-router-dom";
import TopBar from './Topbar';
import Logo from "../assets/Logo.svg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleMenuToggle = () => setMenuOpen(!menuOpen);

  const navItems = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    { name: "Doctors", path: "/doctors" },
    { name: "Services", path: "/services" },
    { name: "Specialities", path: "/specialities" },
    { name: "Insurance", path: "/insurance" },
    { name: "Blogs", path: "/blogs" },
  ];

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <TopBar />
      <div className="max-w-7xl mx-6 h-[80px] flex justify-between items-center">
        <div className="text-xl font-bold text-green-600">
          <img src={Logo} alt="Sankhya Hospitals" className="h-14" />
        </div>

        <ul className="hidden md:flex gap-12">
          {navItems.map(({ name, path }) => (
            <li key={name} className="text-lg font-medium hover:scale-110 hover:text-orange-400 hover:drop-shadow-lg transition duration-300 ease-in-out cursor-pointer">
              <Link to={path}>{name}</Link>
            </li>
          ))}
        </ul>

        <button className="hidden md:inline-block bg-[#E59035] px-6 py-3 rounded-full text-white hover:shadow-2xl hover:bg-[#ecaf6d]">Book Appointment</button>

        <div className="md:hidden">
          <button onClick={handleMenuToggle} className="text-2xl text-gray-700 focus:outline-none">
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <ul className="md:hidden bg-white px-4 pb-4 space-y-2">
          {navItems.map(({ name, path }) => (
            <li key={name} className="hover:scale-105 hover:text-orange-400 hover:drop-shadow-lg transition duration-300 ease-in-out cursor-pointer">
              <Link to={path} onClick={() => setMenuOpen(false)}>{name}</Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
