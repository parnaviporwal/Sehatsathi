import { useState } from "react";
import { Mic, Send } from "lucide-react";
import Slidebar from "../components/Slidebar";
import { Link } from "react-router-dom";


export default function InteractionPage() {
  const [messages, setMessages] = useState([
    { sender: "patient", text: "Hello doctor, I have a sore throat." },
    { sender: "doctor", text: "Hi! How long have you been feeling this way?" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { sender: "patient", text: newMessage }]);
      setNewMessage("");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F5F3D8]">
      {/* Sidebar */}
      <Slidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col p-6 space-y-6">
        <h1 className="text-xl font-semibold text-[#1D2A62]">
          Doctor–Patient Interaction 🩺
        </h1>

        {/* Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Info */}
          <div className="col-span-1 bg-white rounded-2xl shadow-md p-4 border border-[#87AECE]">
            <h2 className="text-lg font-semibold text-[#1D2A62] mb-3">
              Patient Details
            </h2>
            <p className="text-sm text-gray-700"><strong>Name:</strong> Riya Sharma</p>
            <p className="text-sm text-gray-700"><strong>Age:</strong> 29</p>
            <p className="text-sm text-gray-700"><strong>Symptoms:</strong> Fever, sore throat, mild cough</p>
            <p className="text-sm text-gray-700">
              <strong>Previous Reports:</strong>{" "}
              <Link to="/reports" className="text-[#437118] underline">
  View Report
</Link>

            </p>
          </div>

          {/* Chat Section */}
          <div className="col-span-2 bg-white rounded-2xl shadow-md border border-[#87AECE] flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "doctor" ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`px-3 py-2 rounded-lg text-sm max-w-xs ${
                      msg.sender === "doctor"
                        ? "bg-[#87AECE] text-white"
                        : "bg-[#AFD06E] text-[#1D2A62]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input area */}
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
    </div>
  );
}
