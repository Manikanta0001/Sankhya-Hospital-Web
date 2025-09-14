import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

const services = [
  { title: "24/7 Emergency Care", description: "Round-the-clock emergency and trauma services." },
  { title: "Advanced Diagnostics", description: "Fully equipped labs and imaging services." },
  { title: "Inpatient & ICU", description: "Modern wards and intensive care units." },
  { title: "Outpatient Clinics", description: "Specialist consultations across disciplines." },
  { title: "Surgical Services", description: "State-of-the-art operation theatres." },
];

const ServicesPage = () => (
    <>
  <div className="pt-40 min-h-screen max-w-7xl mx-auto p-6">
    <h1 className="text-4xl font-bold text-center text-blue-900 mb-12">Our Services</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <div key={index} className="bg-white shadow-md rounded-lg p-8 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-blue-800">{service.title}</h2>
          <p className="text-gray-600 mt-3">{service.description}</p>
        </div>
      ))}
    </div>
  </div>
  <div className="relative mt-80">
        <div className="absolute top-[-350px] left-1/2 transform -translate-x-1/2 w-full max-w-6xl z-20">
          <ContactUs />
        </div>
        <Footer />
      </div>
      </>
);

export default ServicesPage;
