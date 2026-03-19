import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import JobsPage from "./pages/JobsPage";
import ProfilePage from "./pages/ProfilePage";

function App() {

  // GET TOKEN FROM LOCAL STORAGE
  const [token, setToken] = useState(
    localStorage.getItem("access") || null
  );

  // 🔒 PROTECTED ROUTE FUNCTION
  const ProtectedRoute = ({ children }) => {
    return token ? children : <Navigate to="/" />;
  };

  return (

    <BrowserRouter>

      {/* NAVBAR */}
      <Navbar token={token} setToken={setToken} />

      <Routes>

        {/* LANDING PAGE */}
        <Route
          path="/"
          element={<LandingPage setToken={setToken} />}
        />

        {/* JOBS PAGE (PROTECTED) */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <JobsPage token={token} />
            </ProtectedRoute>
          }
        />

        {/* PROFILE PAGE (PROTECTED) */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage token={token} />
            </ProtectedRoute>
          }
        />

        {/* REDIRECT UNKNOWN ROUTES */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;