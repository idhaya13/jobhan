import { useState } from "react";
import axios from "axios";

function SignupForm() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/signup/",
        {
          username,
          password,
        }
      );

      alert("Account created! Please login.");

    } catch (err) {

      alert("Signup failed");

    }
  };

  return (
    <form onSubmit={handleSignup} className="flex flex-col gap-4">

      <input
        type="text"
        placeholder="Username"
        className="bg-black border border-green-800 p-2 rounded-md text-white focus:outline-none focus:border-green-400"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="bg-black border border-green-800 p-2 rounded-md text-white focus:outline-none focus:border-green-400"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="bg-green-600 hover:bg-green-500 py-2 rounded-md font-semibold transition"
      >
        Create Account
      </button>

    </form>
  );
}

export default SignupForm;