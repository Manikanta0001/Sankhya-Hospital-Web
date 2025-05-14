// import React, { useRef } from "react";

// import Navbar from "./components/Navbar";
// import Home from "./sections/HeroHome";
// import About from "./sections/About";
// import Doctors from "./sections/Doctors";
// import Services from "./sections/Services";
// import Specialities from "./sections/Specialities";
// import Insurance from "./sections/Insurance";
// import InfrastructureSection from "./sections/InfrastructureSection";
// import FAQSection from "./sections/FAQSection";
// import HealthTalkSection from "./sections/HealthTalkSection";
// import BlogSection from "./sections/BlogSection";
// import Ourexpertus from "./sections/Ourexpertus";
// import Facilities from "./sections/Facilities";
// import Medicalopinion from "./sections/Medicalopinion";

// import Testimonials from "./sections/Testimonials";
// import Emergnecy from "./sections/Emergnecy";
// import Blogs from "./sections/Blogs";
// import Footer from "./components/Footer";
// import ContactUs from "./components/ContactUs";

// function App() {
//   const refs = {
//     home: useRef(null),
//     about: useRef(null),
//     doctors: useRef(null),
//     services: useRef(null),
//     specialities: useRef(null),
//     insurance: useRef(null),
//     blogs: useRef(null),
//   };

//   const scrollToSection = (section) => {
//     refs[section]?.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <div>
//       <Navbar scrollToSection={scrollToSection} />
//       <div className="pt-[120px]">
//         {" "}
//         {/* Offset to prevent nav overlap */}
//         <section ref={refs.home}>
//           <Home />
//         </section>
//         <section ref={refs.about}>
//           <About />
//         </section>
//         <section ref={refs.specialities}>
//           <Specialities />
//         </section>
//         <section id="doctors" ref={refs.doctors}>
//           <Doctors scrollToSection={scrollToSection} />
//         </section>
//         <section ref={refs.services}>
//           <Services />
//         </section>
//         {/* <section ref={refs.insurance}><Insurance /></section> */}
//         <section>
//           <InfrastructureSection />
//         </section>
//         <section>
//           <Testimonials />
//         </section>
//         <section>
//           <Emergnecy />{" "}
//         </section>
//         <section>
//           <Ourexpertus />
//         </section>
//         <section>
//           <HealthTalkSection />
//         </section>
//         <section>
//           <Facilities />
//         </section>
//         <section>
//           <Medicalopinion />
//         </section>
//         <section>
//           <FAQSection />
//         </section>
//         <section>
//           <BlogSection />
//         </section>
//         {/* <section ref={refs.blogs}><Blogs /></section> */}
//       </div>
//       <div className="relative">
//         {/* Contact Us Overlapping Box */}
//         <div className="absolute top-[-350px] left-1/2 transform -translate-x-1/2 w-full max-w-6xl z-20">
//           <ContactUs />
//         </div>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </div>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ContactUs from "./components/ContactUs";

// Landing page sections
import Home from "./sections/HeroHome";
import About from "./sections/About";
import Doctors from "./sections/Doctors";
import Services from "./sections/Services";
import Specialities from "./sections/Specialities";
import InfrastructureSection from "./sections/InfrastructureSection";
import FAQSection from "./sections/FAQSection";
import HealthTalkSection from "./sections/HealthTalkSection";
import BlogSection from "./sections/BlogSection";
import Ourexpertus from "./sections/Ourexpertus";
import Facilities from "./sections/Facilities";
import Medicalopinion from "./sections/Medicalopinion";
import Testimonials from "./sections/Testimonials";
import Emergnecy from "./sections/Emergnecy";

// Route pages
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import DoctorsPage from "./pages/DoctorsPage";
import ServicesPage from "./pages/ServicesPage";
import SpecialitiesPage from "./pages/SpecialitiesPage";
import InsurancePage from "./pages/InsurancePage";
import BlogsPage from "./pages/BlogsPage";
import NotFound from "./pages/NotFound";

function LandingPage() {
  return (
    <>
      <div className="pt-[120px]">
        <section><Home /></section>
        <section><About /></section>
        <section><Specialities /></section>
        <section><Doctors /></section>
        <section><Services /></section>
        <section><InfrastructureSection /></section>
        <section><Testimonials /></section>
        <section><Emergnecy /></section>
        <section><Ourexpertus /></section>
        <section><HealthTalkSection /></section>
        <section><Facilities /></section>
        <section><Medicalopinion /></section>
        <section><FAQSection /></section>
        <section><BlogSection /></section>
      </div>

      <div className="relative">
        <div className="absolute top-[-350px] left-1/2 transform -translate-x-1/2 w-full max-w-6xl z-20">
          <ContactUs />
        </div>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/home" element={<LandingPage />} />
        {/* <Route path="/home" element={<HomePage />} /> */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/specialities" element={<SpecialitiesPage />} />
        <Route path="/insurance" element={<InsurancePage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
