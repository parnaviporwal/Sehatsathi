import Slidebar from "../components/Slidebar";

export default function PatientDashboard() {
  return (
    <div className="flex min-h-screen bg-[#F5F3D8]">
      {/* Sidebar */}
      <Slidebar />

      {/* Main content area */}
      <div className="flex-1 p-6 space-y-6">
        <h1 className="text-xl font-semibold text-[#1D2A62]">
          Welcome, Patient 👋
        </h1>
        <p className="text-sm text-[#437118]">
          Your personal AI health assistant dashboard.
        </p>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Chatbot Section */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-[#87AECE]">
            <h2 className="text-base font-semibold text-[#1D2A62] mb-2">
              💬 Chatbot Assistant
            </h2>
            <p className="text-sm text-gray-600">
              Talk to your AI assistant about symptoms and health queries.
            </p>
            <button className="mt-3 bg-[#AFD06E] text-[#1D2A62] text-sm px-3 py-1.5 rounded-md hover:bg-[#87AECE]">
              Open Chat
            </button>
          </div>

          {/* Voice Assistant */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-[#87AECE]">
            <h2 className="text-base font-semibold text-[#1D2A62] mb-2">
              🎙️ Voice Assistant
            </h2>
            <p className="text-sm text-gray-600">
              Speak directly to your health AI for instant voice support.
            </p>
            <button className="mt-3 bg-[#AFD06E] text-[#1D2A62] text-sm px-3 py-1.5 rounded-md hover:bg-[#87AECE]">
              Start Talking
            </button>
          </div>

          {/* Image Analysis */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-[#87AECE]">
            <h2 className="text-base font-semibold text-[#1D2A62] mb-2">
              🩻 Image Analyzer
            </h2>
            <p className="text-sm text-gray-600">
              Upload medical images for AI-based analysis and suggestions.
            </p>
            <input
              type="file"
              className="mt-3 text-sm"
              accept="image/*"
            />
          </div>

          {/* Diet Assistant */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-[#87AECE]">
            <h2 className="text-base font-semibold text-[#1D2A62] mb-2">
              🥗 Diet Assistant
            </h2>
            <p className="text-sm text-gray-600">
              Get daily diet recommendations tailored to your health.
            </p>
            <button className="mt-3 bg-[#AFD06E] text-[#1D2A62] text-sm px-3 py-1.5 rounded-md hover:bg-[#87AECE]">
              View Diet Plan
            </button>
          </div>

          {/* Health Reports */}
          <div className="bg-white p-4 rounded-2xl shadow-md border border-[#87AECE] md:col-span-2">
            <h2 className="text-base font-semibold text-[#1D2A62] mb-2">
              📄 Health Reports
            </h2>
            <p className="text-sm text-gray-600">
              View and track your previous health checkup summaries and results.
            </p>
            <button className="mt-3 bg-[#AFD06E] text-[#1D2A62] text-sm px-3 py-1.5 rounded-md hover:bg-[#87AECE]">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
