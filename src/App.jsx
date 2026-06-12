import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./HomePage";
import Doctors from "./Doctors";
import About from "./About";
import Contact from "./Contact";
import BookAppointment from "./BookAppointment";

export default function App() {
  return (
    
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/bookappointment" element={<BookAppointment />} />
      </Routes>
    
  );
}
