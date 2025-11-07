import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import PatientDashboard from "./pages/PateintDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import DietAssistant from "./pages/DietAssistance";
import Login from "./pages/Login";
import ChatAssistant from "./pages/ChatAssistant";

import Register from "./pages/Register";
import InteractionPage from "./pages/InteractionPage";
import PatientReport from "./pages/PatientReport";




function App() {
  return (
    <Router>
      {/* Top-level column so footer is pushed to bottom */}
      <div className="flex flex-col min-h-screen">
        {/* Navbar always on top */}
        <Navbar />

        {/* Main grows to fill available space */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/diet" element={<DietAssistant />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboards (these components include their own Slidebar) */}
            <Route path="/patient" element={<PatientDashboard />} />
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/chat" element={<ChatAssistant />} />
            <Route path="/interaction" element={<InteractionPage />} />
            <Route path="/patient-report" element={<PatientReport />} />

            


            {/* fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Footer stays after main; with the flex layout it will sit at page bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
