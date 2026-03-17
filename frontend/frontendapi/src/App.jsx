import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import JobsPage from "./pages/JobsPage";


function App() {

  const [token, setToken] = useState(localStorage.getItem("access") || null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage setToken={setToken} />} />
        <Route path="/jobs" element={<JobsPage token={token} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;