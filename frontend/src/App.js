import { Routes, Route } from "react-router-dom";

// EXISTING IMPORTS
import Welcome from "./pages/Welcome";
import StudentLogin from "./pages/StudentLogin";
import AdminLogin from "./pages/AdminLogin";

import StudentRegisterStep1 from "./pages/StudentRegisterStep1";
import StudentRegisterStep2 from "./pages/StudentRegisterStep2";

import Dashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import Tracking from "./pages/AdminTracking";
import StudentTracking from "./pages/StudentTracking";

import Driver from "./pages/Driver";

import AttendancePage from "./pages/AttendancePage";

// VERIFICATION + PASSWORD
import EmailVerification from "./pages/EmailVerification";
import ForgotPassword from "./pages/ForgotPassword";
import AdminVerify from "./pages/AdminVerify";
import OtpVerification from "./components/OtpVerification"
function App() {

  return (

    <Routes>

      {/* LANDING PAGE */}
      <Route
        path="/"
        element={<Welcome />}
      />

      {/* STUDENT AUTH */}
      <Route
        path="/student-login"
        element={<StudentLogin />}
      />

      <Route
        path="/register1"
        element={<StudentRegisterStep1 />}
      />

      <Route
        path="/register2"
        element={<StudentRegisterStep2 />}
      />

      <Route
        path="/verify-email"
        element={<EmailVerification />}
      />
      <Route
        path="/verify-otp"
        element={<OtpVerification />}
      />

      {/* ADMIN AUTH */}
      <Route
        path="/admin-login"
        element={<AdminLogin />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/admin-verify"
        element={<AdminVerify />}
      />

      {/* DASHBOARDS */}
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/student-dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/admin-dashboard"
        element={<AdminDashboard />}
      />

      {/* TRACKING */}
      <Route
        path="/tracking"
        element={<Tracking />}
      />

      <Route
        path="/student-tracking"
        element={<StudentTracking />}
      />
      <Route path="/attendance" element={<AttendancePage />} />

      {/* DRIVER */}
      <Route
        path="/driver"
        element={<Driver />}
      />

    </Routes>

  );
}

export default App;