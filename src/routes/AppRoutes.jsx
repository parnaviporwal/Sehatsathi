import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import PatientDashboard from "../pages/PateintDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import ChatAssistant from "../pages/ChatAssistant";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/patient-dashboard" element={<PatientDashboard />} />
      <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
      <Route path="/chat" element={<ChatAssistant />} />

    </Routes>
  );
}
