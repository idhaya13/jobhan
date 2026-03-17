import { useState } from "react";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

function LandingPage({ setToken }) {

  const [tab, setTab] = useState("login");

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">

      <div className="w-[420px] bg-[#0a0f0a] border border-green-900 rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-green-400 text-center">
          JobHandler
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Track every job you apply for
        </p>

        {/* Tabs */}
        <div className="flex mb-6 bg-black rounded-lg overflow-hidden border border-green-900">

          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-2 ${
              tab === "login"
                ? "bg-green-600 text-white"
                : "text-gray-400 hover:bg-gray-900"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setTab("signup")}
            className={`flex-1 py-2 ${
              tab === "signup"
                ? "bg-green-600 text-white"
                : "text-gray-400 hover:bg-gray-900"
            }`}
          >
            Sign Up
          </button>

        </div>

        {/* Forms */}
        {tab === "login" ? (
          <LoginForm setToken={setToken} />
        ) : (
          <SignupForm />
        )}

      </div>

    </div>
  );
}

export default LandingPage;