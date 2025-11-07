// src/components/Slidebar.jsx
import { Link } from "react-router-dom";

export default function Slidebar() {
  return (
    <div className="bg-[#24336F] text-[#F5F3D8] w-56 min-h-screen flex flex-col py-6 px-4 shadow-lg">
      <h2 className="text-[#AFD06E] text-lg font-semibold mb-6 text-center">
        Dashboard
      </h2>
      <nav className="flex flex-col space-y-4 text-sm">
        <Link to="/patient" className="hover:text-[#87AECE]">🏠 Home</Link>
        <Link to="/diet" className="hover:text-[#87AECE]">🥗 Diet</Link>
        <Link to="/chatbot" className="hover:text-[#87AECE]">💬 Chatbot</Link>
        <Link to="/voice" className="hover:text-[#87AECE]">🎙️ Voice Assist</Link>
        <Link to="/doctor" className="hover:text-[#87AECE]">👩‍⚕️ Connect Doctor</Link>
        <li>
  <Link
    to="/chat"
    className="hover:text-[#87AECE]"
  >
    💬 AI Assistant
  </Link>
</li>

      </nav>
    </div>
  );
}
