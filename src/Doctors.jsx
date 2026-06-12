import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import doctorImage from "./assets/drimg.jpg";


export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  const specializations = [
    "Cardiologist",
    "Dermatologist",
    "Neurologist",
    "Pediatrician",
    "Orthopedic",
    "Gynecologist",
    "General Physician",
    "ENT Specialist",
  ];

  useEffect(() => {
    getDoctors();
  }, []);

  async function getDoctors() {
    const url = "https://dummyjson.com/users";
    const response = await fetch(url);
    const data = await response.json();
    setDoctors(data.users.slice(0, 8));
  }

  return (
    <div className="px-10 py-16">
      <Link to="/">
  <button className="mb-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
     Return Home
  </button>
</Link>
      <h1 className="text-4xl font-bold text-center">
        Top Doctors To Book
      </h1>
      <p className="text-center text-gray-500 mt-3">
        Simply browse through our extensive list of trusted doctors.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
        {doctors.map((doctor, index) => (
          <div
            key={doctor.id}
            className="border border-blue-200 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">
            <div className="bg-blue-50">
              <img
                src={doctorImage}
                alt="doctor"
                className="h-64 w-full object-cover"/>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <p className="text-green-500 text-sm">
                  Available
                </p>
              </div>
              <h2 className="text-xl font-semibold mt-2">
                Dr. {doctor.firstName} {doctor.lastName}
              </h2>
              <p className="text-gray-500">
                {specializations[index % specializations.length]}
              </p>
              <Link to="/bookappointment">
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Book Appointment
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}