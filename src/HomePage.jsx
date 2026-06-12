import React from "react";
import { Link } from "react-router-dom";
import doctorImage from "./assets/image.png";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-white to-blue-300">
      <div className="flex justify-between items-center px-16 py-6">
        <h1 className="text-3xl font-bold text-blue-700">
          DocScheduler
        </h1>
        <div className="flex gap-10 text-lg font-medium">
          <Link
            to="/doctors"
            className="hover:text-blue-600 transition">
            Doctors
          </Link>
           <Link
           to="/about"
        className="hover:text-blue-600 transition">
          About
        </Link>
          <Link
            to="/contact"
            className="hover:text-blue-600 transition">
            Contact
          </Link>
        </div>
      </div>
      <div className="flex justify-between items-center px-16 mt-12">
        <div className="w-1/2">
          <h1 className="text-6xl font-bold leading-tight">
            Book Appointment
            <br />
            With Trusted
            <br />
            Doctors
          </h1>
          <p className="mt-6 text-gray-600 text-lg">
            Browse through our extensive list of trusted doctors and
            schedule your appointment hassle-free.
          </p>
          
            <Link to="/bookappointment">
  <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-full">
    Book Appointment 
  </button>
</Link>
        </div>
        <div className="w-1/2 flex justify-center">
          <img
            src={doctorImage}
            alt="Doctors"
            className="w-[600px]" />
        </div>
      </div>
    </div>
  );
}