import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

const insurancePartners = [
  "Star Health Insurance",
  "HDFC Ergo",
  "ICICI Lombard",
  "New India Assurance",
  "Religare Health Insurance",
];

const InsurancePage = () => (
    <>
  <div className="pt-40 min-h-screen max-w-6xl mx-auto p-6">
    <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">
      Insurance & Cashless Facility
    </h1>
    <p className="text-lg text-gray-700 leading-relaxed text-center mb-12">
      Sankhya Hospital partners with leading insurance providers to offer hassle-free,
      cashless hospitalization. Our dedicated insurance helpdesk assists patients
      throughout the claim process.
    </p>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {insurancePartners.map((partner, index) => (
        <div
          key={index}
          className="bg-white shadow-md rounded-lg p-8 text-center hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-blue-800">{partner}</h2>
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

export default InsurancePage;
