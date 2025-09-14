import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

const AboutPage = () => (
    <>
  <div className="pt-40 min-h-screen max-w-6xl mx-auto p-6 flex flex-col justify-start mb-60">
    <h1 className="text-4xl font-bold text-center text-blue-900 mb-6">About Sankhya Hospital</h1>
    <p className="text-lg text-gray-700 leading-relaxed mb-12 text-center">
      Sankhya Hospital has been at the forefront of quality healthcare, combining modern
      medical technology with compassionate patient care. Our mission is to deliver
      accessible, affordable, and advanced healthcare services to every individual.
    </p>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white shadow-md rounded-lg p-8">
        <h2 className="text-xl font-semibold text-blue-800">Our Mission</h2>
        <p className="text-gray-600 mt-3">
          To provide excellent, affordable, and patient-centric healthcare with
          world-class infrastructure.
        </p>
      </div>
      <div className="bg-white shadow-md rounded-lg p-8">
        <h2 className="text-xl font-semibold text-blue-800">Our Vision</h2>
        <p className="text-gray-600 mt-3">
          To be the most trusted healthcare partner, known for innovation, ethics,
          and excellence in clinical outcomes.
        </p>
      </div>
    </div>
  </div>
  <div className="relative">
        <div className="absolute top-[-350px] left-1/2 transform -translate-x-1/2 w-full max-w-6xl z-20">
          <ContactUs />
        </div>
        <Footer />
      </div>
  </>
);

export default AboutPage;
