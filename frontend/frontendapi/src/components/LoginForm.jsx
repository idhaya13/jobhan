import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginForm({ setToken }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/login/",
        {
          username,
          password,
        }
      );

      // store tokens
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      // update state
      setToken(res.data.access);

      alert("Login Successful");

      // redirect to jobs dashboard
      navigate("/jobs");

    } catch (err) {

      alert("Invalid credentials");

    }
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col gap-4">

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
        Login
      </button>

    </form>
  );
}

export default LoginForm;