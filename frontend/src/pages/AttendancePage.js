import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { db } from "../firebase";
import { ref, push } from "firebase/database";

function AttendancePage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const startAttendance = async () => {
    setLoading(true);
    setStatus("Launching Desktop Camera... Please look directly into your webcam window.");

    try {
      const response = await axios.post("http://127.0.0.1:5000/face-login");
      const detectedName = response.data.name;

      if (detectedName && detectedName !== "Unknown") {
        const now = new Date();

        // Write verification stamp to Firebase
        await push(ref(db, "attendance"), {
          name: detectedName,
          date: now.toLocaleDateString(),
          time: now.toLocaleTimeString(),
          status: "Present",
        });

        setStatus(`location matched and Attendance Marked Successfully for ${detectedName}! ✅`);
      } else {
        setStatus("Verification Failed: Face not matched in dataset profiles.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Attendance Failed: Check if your Flask backend terminal is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] p-8 flex flex-col items-center justify-center text-white">
      <div className="w-full max-w-4xl bg-[#11152d] rounded-3xl p-8 shadow-2xl border border-violet-700 text-centerrelative">
        
        {/* Back Button to get back home */}
        <button 
          onClick={() => navigate("/")} 
          className="absolute top-6 left-6 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-xl font-bold transition"
        >
          ⬅ Back to Dashboard
        </button>

        <h1 className="text-5xl font-bold text-violet-300 mb-4 mt-8">
          📸 AI Facial Verification
        </h1>

        <p className="text-violet-200 text-xl mb-8">
          Click below to initialize your pop-out computer camera.
        </p>

        <div className="flex justify-center mt-4">
          <button
            onClick={startAttendance}
            disabled={loading}
            className={`${
              loading ? "bg-gray-600 cursor-not-allowed" : "bg-violet-700 hover:bg-violet-800"
            } text-white px-12 py-5 rounded-2xl text-2xl font-bold shadow-xl transition transform active:scale-95`}
          >
            {loading ? "Camera Popup Active..." : "Open Camera Window"}
          </button>
        </div>

        {status && (
          <div className="mt-10 bg-[#050816] rounded-3xl p-6 text-center border border-violet-700">
            <p className="text-2xl font-semibold text-violet-200">{status}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AttendancePage;