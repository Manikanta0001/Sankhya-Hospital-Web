import React from 'react';
 
const ContactSection = () => {
  return (
    <section className=" bg-white py-16 rounded-3xl shadow-md shadow-white px-4 sm:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto rounded-lg p-8 shadow-sm">
 
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          Contact Us
        </h2>
 
        {/* Address */}
        <h3 className="text-[15px] font-semibold text-gray-800 mb-1 uppercase">
          Address:
        </h3>
        <p className="text-gray-700 text-[15px] leading-relaxed mb-6">
          Beside BSNL Office, Towards Temple Bus Stop Road, Phase 3, KPHB Colony,
          Hyderabad - 500072
        </p>
 
        {/* Embedded Google Map */}
        <div className="w-full h-64 sm:h-80 rounded-lg overflow-hidden border">
          <iframe
            title="Sankhya Hospitals Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.012379451707!2d78.39157027491827!3d17.456722683562322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93fb02443ef1%3A0x468bdf6f2d6ed84c!2sSankhya%20Hospitals%20Multispeciality!5e0!3m2!1sen!2sin!4v1683882825632!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
 
      </div>
    </section>
  );
};
 
export default ContactSection;
 