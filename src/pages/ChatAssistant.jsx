import React, { useState } from "react";
import { Send, Mic, Image as ImageIcon } from "lucide-react";

const ChatAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F5F3D8] p-6">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-4 flex flex-col">
        <h2 className="text-2xl font-bold text-[#1D2A62] text-center mb-4">
          🩺 SehatSathi AI Assistant
        </h2>

        {/* Chat Box */}
        <div className="flex-1 overflow-y-auto border border-gray-300 rounded-lg p-3 h-[400px] mb-4">
          {messages.length === 0 ? (
            <p className="text-gray-400 text-center mt-20">
              Start chatting with your AI health assistant...
            </p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-3 ${
                  msg.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                <span
                  className={`inline-block px-3 py-2 rounded-xl ${
                    msg.sender === "user"
                      ? "bg-[#1D2A62] text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Input Section */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-[#437118] text-white p-2 rounded-xl hover:bg-[#355b12]"
          >
            <Send size={20} />
          </button>
          <button className="bg-[#87AECE] text-white p-2 rounded-xl hover:bg-[#6e96b9]">
            <Mic size={20} />
          </button>
          <button className="bg-[#AFD06E] text-white p-2 rounded-xl hover:bg-[#98b95e]">
            <ImageIcon size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
