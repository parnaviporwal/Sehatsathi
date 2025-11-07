import { useState } from "react";
import { Mic, Send } from "lucide-react";
import Slidebar from "../components/Slidebar";
import { useNavigate } from "react-router-dom";

export default function DoctorDashboard() {
  const [messages, setMessages] = useState([
    { sender: "patient", text: "Hello Doctor, I’ve been feeling dizzy lately." },
    { sender: "doctor", text: "Hi there! Can you tell me if you’ve had enough rest?" },
  ]);

  const [newMessage, setNewMessage] = useState("");
  const navigate = useNavigate(); // ✅ for navigation

  const handleSend = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { sender: "doctor", text: newMessage }]);
      setNewMessage("");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F5F3D8]">
      {/* Sidebar */}
      <Slidebar />

      {/* Main content */}
      <div className="flex-1 p-6 space-y-6">
        <h1 className="text-xl font-semibold text-[#1D2A62]">
          Doctor Dashboard 👨‍⚕️
        </h1>
        <p className="text-sm text-[#437118]">
          Manage patients, view reports, and consult in real time.
        </p>

        {/* Patient Info */}
        <div className="bg-white border border-[#87AECE] rounded-2xl shadow-md p-4 mb-4">
          <h2 className="text-lg font-semibold text-[#1D2A62] mb-2">
            Current Consultation
          </h2>
          <p className="text-sm text-gray-700"><strong>Patient:</strong> Riya Sharma</p>
          <p className="text-sm text-gray-700"><strong>Age:</strong> 29</p>
          <p className="text-sm text-gray-700"><strong>Symptoms:</strong> Fever, headache, mild dizziness</p>
          {/* ✅ fixed navigation without <a href> warning */}
          <button
            onClick={() => navigate("/patient-report")}
            className="text-[#437118] underline text-sm hover:text-[#1D2A62] transition"
          >
            View Patient
          </button>
        </div>

        {/* Chat Section */}
        <div className="bg-white border border-[#87AECE] rounded-2xl shadow-md flex flex-col h-[70vh]">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "doctor" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-3 py-2 rounded-lg text-sm max-w-xs ${
                    msg.sender === "doctor"
                      ? "bg-[#AFD06E] text-[#1D2A62]"
                      : "bg-[#87AECE] text-white"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Section */}
          <div className="flex items-center border-t border-[#87AECE] p-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 text-sm rounded-md border border-[#87AECE] outline-none focus:ring-1 focus:ring-[#AFD06E]"
            />
            <button
              onClick={handleSend}
              className="ml-2 bg-[#AFD06E] hover:bg-[#87AECE] text-[#1D2A62] p-2 rounded-md"
            >
              <Send size={18} />
            </button>
            <button className="ml-2 bg-[#87AECE] hover:bg-[#AFD06E] text-white p-2 rounded-md">
              <Mic size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
