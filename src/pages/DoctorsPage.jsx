import { useState } from "react";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

const doctors = [
  { name: "Dr. Ramesh Kumar", speciality: "Cardiologist", experience: "15 years" },
  { name: "Dr. Anjali Mehta", speciality: "Pediatrician", experience: "10 years" },
  { name: "Dr. Vinod Sharma", speciality: "Orthopedic Surgeon", experience: "12 years" },
  { name: "Dr. Neha Patel", speciality: "Gynecologist", experience: "8 years" },
];

const DoctorsPage = () => {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.speciality.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <div className="pt-40 min-h-screen max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-8">Our Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or speciality..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg px-4 py-3 mb-8 focus:ring-2 focus:ring-blue-500"
      />
      <div className="grid md:grid-cols-2 gap-8">
        {filteredDoctors.map((doc, index) => (
          <div key={index} className="bg-white shadow-md rounded-lg p-8">
            <h2 className="text-xl font-semibold text-blue-800">{doc.name}</h2>
            <p className="text-gray-600">{doc.speciality}</p>
            <p className="text-gray-500">Experience: {doc.experience}</p>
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
};

export default DoctorsPage;
