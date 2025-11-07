// src/pages/PatientReport.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const PatientReport = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F3F9EE] flex flex-col items-center p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-3xl font-bold text-[#437118] mb-6">
          Patient Health Report
        </h1>

        {/* Patient Details */}
        <div className="bg-[#E8F3DE] rounded-xl p-4 mb-6">
          <h2 className="text-2xl font-semibold text-[#2B4D11] mb-2">
            Patient Details
          </h2>
          <p><strong>Name:</strong> Priya Sharma</p>
          <p><strong>Age:</strong> 32</p>
          <p><strong>Gender:</strong> Female</p>
          <p><strong>Last Consultation:</strong> 2 days ago</p>
        </div>

        {/* AI Report Section */}
        <div className="bg-[#EAF4E0] rounded-xl p-4 mb-6">
          <h2 className="text-2xl font-semibold text-[#2B4D11] mb-3">
            AI-Generated Health Report
          </h2>
          <p>
            Based on the uploaded symptoms and conversation analysis, the AI
            system suggests a high probability of mild viral infection.
          </p>
          <p className="mt-2">
            Recommended tests: <strong>Blood test, CBC, and Temperature check</strong>
          </p>
        </div>

        {/* Doctor's Remarks */}
        <div className="bg-[#E0EFDC] rounded-xl p-4 mb-6">
          <h2 className="text-2xl font-semibold text-[#2B4D11] mb-3">
            Doctor's Remarks
          </h2>
          <textarea
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#437118]"
            placeholder="Write your diagnosis or remarks here..."
            rows="5"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-[#437118] text-white px-6 py-2 rounded-lg hover:bg-[#365f13] transition"
          >
            Back
          </button>
          <button className="bg-[#437118] text-white px-6 py-2 rounded-lg hover:bg-[#365f13] transition">
            Save Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientReport;
