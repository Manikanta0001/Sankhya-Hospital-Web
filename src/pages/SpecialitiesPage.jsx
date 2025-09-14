import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

const specialities = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Gynecology",
  "Oncology",
  "Gastroenterology",
  "Urology",
];

const SpecialitiesPage = () => (
    <>
  <div className="pt-40 min-h-screen max-w-7xl mx-auto p-6">
    <h1 className="text-4xl font-bold text-center text-blue-900 mb-12">Our Specialities</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {specialities.map((spec, index) => (
        <div
          key={index}
          className="bg-white shadow-md rounded-lg p-8 text-center hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-blue-800">{spec}</h2>
          <p className="text-gray-600 mt-3">
            Comprehensive care in {spec}, led by experienced specialists.
          </p>
        </div>
      ))}
    </div>
  </div>
  <div className="relative mt-96">
        <div className="absolute top-[-350px] left-1/2 transform -translate-x-1/2 w-full max-w-6xl z-20">
          <ContactUs />
        </div>
        <Footer />
      </div>
      </>
);

export default SpecialitiesPage;
