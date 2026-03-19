import { Link, useNavigate } from "react-router-dom";

function Navbar({ token, setToken }) {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("access"); // ✅ FIXED
    setToken(null);
    navigate("/");
  };

  return (

    <nav className="bg-black border-b border-green-900 px-6 py-4 flex justify-between items-center">

      {/* LEFT SIDE (LOGO CLICKABLE) */}
      <Link to="/jobs">
        <h1 className="text-green-400 text-xl font-bold cursor-pointer">
          JobTracker
        </h1>
      </Link>

      {/* CENTER LINKS */}
      {token && (
        <div className="flex gap-6 items-center">

          <Link
            to="/jobs"
            className="hover:text-green-400 transition"
          >
            Jobs
          </Link>

          {/* 🔥 PROFILE BUTTON (BETTER UI) */}
          <Link
            to="/profile"
            className="bg-green-700 px-3 py-1 rounded-full hover:bg-green-600 transition"
          >
            👤
          </Link>

        </div>
      )}

      {/* RIGHT SIDE */}
      {token && (
        <button
          onClick={logout}
          className="bg-red-600 px-4 py-1 rounded hover:bg-red-500 transition"
        >
          Logout
        </button>
      )}

    </nav>

  );
}

export default Navbar;