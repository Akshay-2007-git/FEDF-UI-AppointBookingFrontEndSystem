import React from "react";
import contactImage from "./assets/docphoto.webp";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div className="px-20 py-12">
      <Link to="/">
  <button className="mb-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
     Return Home
  </button>
</Link>
      <h1 className="text-4xl font-bold text-center mb-12">
        CONTACT US
      </h1>
      <div className="flex items-center justify-center gap-16">
        <div>
          <img
            src={contactImage}
            alt="Contact"
            className="w-[450px] rounded-xl shadow-lg"
          />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">
            OUR OFFICE
          </h2>
          <p className="text-gray-600 mb-4">
            DocScheduler Healthcare Services
            <br />
            Vijayawada, Andhra Pradesh
            <br />
            India
          </p>
          <p className="text-gray-600 mb-2">
            Tel: +91 6302470548
          </p>

          <p className="text-gray-600 mb-8">
            Email: docscheduler@gmail.com
          </p>

          <h2 className="text-2xl font-semibold text-blue-700 mb-4">
            SUPPORT
          </h2>
          <p className="text-gray-600 mb-6">
            For appointment-related queries,
            contact our support team anytime.
          </p>

          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}