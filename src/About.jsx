import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="px-20 py-12">
      <Link to="/">
  <button className="mb-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
     Return Home
  </button>
</Link>

      <h1 className="text-4xl font-bold text-center mb-10">
        About Us
      </h1>

      
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-blue-700">
          Location
        </h2>

        <p className="text-gray-600 mt-2">
          DocScheduler is based in Vijayawada, Andhra Pradesh, India,
          providing a simple and efficient platform for patients to
          connect with trusted healthcare professionals and schedule
          appointments conveniently.
        </p>
      </div>

      
      <div className="mb-10">
        <h2 className="text-2xl font-semibold text-blue-700">
          Why Choose Us
        </h2>

        <p className="text-gray-600 mt-2">
          We simplify the appointment booking process by offering an
          easy-to-use platform where patients can browse doctors,
          check availability, and schedule appointments in just a few
          clicks. Our goal is to save time, reduce waiting periods,
          and improve access to healthcare services.
        </p>
      </div>

      
      <div>
        <h2 className="text-2xl font-semibold text-blue-700">
          Our Vision
        </h2>

        <p className="text-gray-600 mt-2">
          Our vision is to create a modern healthcare ecosystem where
          technology bridges the gap between patients and doctors.
          We aim to make healthcare more accessible, efficient, and
          convenient for everyone through digital appointment
          management solutions.
        </p>
      </div>

    </div>
  );
}