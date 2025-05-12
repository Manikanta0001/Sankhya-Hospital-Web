// import React from 'react';

// const Navbar = ({ scrollToSection }) => {
//   return (
//     <nav className="flex justify-between items-center p-4 shadow-md fixed w-full bg-white z-50">
//       <div className="font-bold text-xl text-green-600">Sankhya Hospitals</div>
//       <ul className="flex gap-6">
//         {["Home", "About", "Doctors", "Services", "Specialities", "Insurance"].map((section) => (
//           <li
//             key={section}
//             className="cursor-pointer hover:text-blue-600"
//             onClick={() => scrollToSection(section.toLowerCase())}
//           >
//             {section}
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;

// src/components/Navbar.jsx
// import React, { useState } from 'react';
// import { HiMenu, HiX } from 'react-icons/hi'; // Install react-icons if needed

// const Navbar = ({ scrollToSection }) => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleMenuToggle = () => setMenuOpen(!menuOpen);

//   const handleNavClick = (section) => {
//     scrollToSection(section);
//     setMenuOpen(false); // close mobile menu after click
//   };

//   const navItems = ["Home", "About", "Doctors", "Services", "Specialities", "Insurance"];

//   return (
//     <nav className="fixed w-full bg-white shadow-md z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
//         <div className="text-xl font-bold text-green-600">Sankhya Hospitals</div>

//         {/* Desktop Nav */}
//         <ul className="hidden md:flex gap-6">
//           {navItems.map((item) => (
//             <li
//               key={item}
//               className="cursor-pointer hover:text-blue-600"
//               onClick={() => handleNavClick(item.toLowerCase())}
//             >
//               {item}
//             </li>
//           ))}
//         </ul>

//         {/* Mobile Hamburger Icon */}
//         <div className="md:hidden">
//           <button onClick={handleMenuToggle} className="text-2xl text-gray-700 focus:outline-none">
//             {menuOpen ? <HiX /> : <HiMenu />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {menuOpen && (
//         <ul className="md:hidden px-4 pb-4 bg-white space-y-2">
//           {navItems.map((item) => (
//             <li
//               key={item}
//               className="cursor-pointer hover:text-blue-600"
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

const Navbar = ({ scrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen(!menuOpen);

  const handleNavClick = (section) => {
    scrollToSection(section);
    setMenuOpen(false); // Close mobile menu
  };

  const navItems = ["Home", "About", "Doctors", "Services", "Specialities", "Insurance"];

  return (
    <nav className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold text-green-600">Sankhya Hospitals</div>

        {/* Desktop Nav Links (visible from md and up) */}
        <ul className="hidden md:flex gap-6">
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
