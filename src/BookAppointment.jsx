import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BookAppointment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patientName: "",
    disease: "",
    doctorType: "",
    appointmentDate: "",
    appointmentTime: "",
    description: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Appointment Booked Successfully!");

    setFormData({
      patientName: "",
      disease: "",
      doctorType: "",
      appointmentDate: "",
      appointmentTime: "",
      description: "",
    });

    navigate("/");
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow-lg w-[700px]">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Book Appointment
        </h1>

        <div className="mb-4">
          <label className="font-medium">Patient Name</label>
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg mt-2" />
        </div>

        <div className="mb-4">
          <label className="font-medium">Disease</label>
          <input
            type="text"
            name="disease"
            value={formData.disease}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg mt-2" />
        </div>

        <div className="mb-4">
          <label className="font-medium">Doctor Type</label>
          <select
            name="doctorType"
            value={formData.doctorType}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg mt-2">
            <option value="">Select Doctor</option>
            <option>General Physician</option>
            <option>Cardiologist</option>
            <option>Dermatologist</option>
            <option>Neurologist</option>
            <option>Pediatrician</option>
            <option>Orthopedic</option>
            <option>ENT Specialist</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-4">
          <div>
            <label className="font-medium">Appointment Date</label>
            <input
              type="date"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg mt-2" />
          </div>

          <div>
            <label className="font-medium">Appointment Time</label>
            <input
              type="time"
              name="appointmentTime"
              value={formData.appointmentTime}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg mt-2" />
          </div>
        </div>

        <div className="mb-6">
          <label className="font-medium">Describe Your Problem</label>
          <textarea
            rows="5"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg mt-2" />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Book Appointment
        </button>
      </form>
    </div>
  );
}