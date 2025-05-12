import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Home from './sections/HeroHome';
import About from './sections/About';
import Doctors from './sections/Doctors';
import Services from './sections/Services';
import Specialities from './sections/Specialities';
import Insurance from './sections/Insurance';
import InfrastructureSection from './sections/InfrastructureSection';
import FAQSection from './sections/FAQSection';
import HealthTalkSection from './sections/HealthTalkSection';
import BlogSection from './sections/BlogSection';
import Ourexpertus from './sections/Ourexpertus';
import Facilities from './sections/Facilities';
import Medicalopinion from './sections/Medicalopinion';


import Testimonials from './sections/Testimonials';
import Emergnecy from './sections/Emergnecy';

function App() {
  const refs = {
    home: useRef(null),
    about: useRef(null),
    doctors: useRef(null),
    services: useRef(null),
    specialities: useRef(null),
    insurance: useRef(null),
  };

  const scrollToSection = (section) => {
    refs[section]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <Navbar scrollToSection={scrollToSection} />
      <div className="pt-20"> {/* Offset to prevent nav overlap */}
        <section ref={refs.home}><Home /></section>
        <section ref={refs.about}><About /></section>
        <section ref={refs.doctors}><Doctors /></section>
        <section ref={refs.services}><Services /></section>
        <section ref={refs.specialities}><Specialities /></section>
        <section ref={refs.insurance}><Insurance /></section>
         <section ref={refs.insurance}><InfrastructureSection/></section>
          <section ref={refs.insurance}><FAQSection/></section>
           <section ref={refs.insurance}><HealthTalkSection/></section>
            <section ref={refs.insurance}><BlogSection/></section>
            
        <section ref={refs.insurance}><Ourexpertus/></section>
        <section ref={refs.insurance}><Facilities/></section>
         <section ref={refs.insurance}><Medicalopinion/></section>
      
        
        <section ref={refs.Testimonials}><Testimonials /></section>
        <section ref={refs.Emergnecy}><Emergnecy /> </section>
      </div>
    </div>
  );
}

export default App;
