import { useEffect, useState } from "react";
import axios from "axios";

function ProfilePage({ token }) {

  const [profile, setProfile] = useState({
    leetcode: "",
    linkedin: "",
    github: "",
    portfolio: ""
  });

  const API = "http://127.0.0.1:8000/profile/";

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  // FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await axios.get(API, authHeader);
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // UPDATE PROFILE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(API, profile, authHeader);
      alert("Profile updated!");
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-3xl text-green-400 mb-6">
        Your Profile
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          placeholder="LeetCode URL"
          value={profile.leetcode || ""}
          onChange={(e) =>
            setProfile({ ...profile, leetcode: e.target.value })
          }
          className="block w-full p-2 bg-black border border-green-700 rounded"
        />

        <input
          placeholder="LinkedIn URL"
          value={profile.linkedin || ""}
          onChange={(e) =>
            setProfile({ ...profile, linkedin: e.target.value })
          }
          className="block w-full p-2 bg-black border border-green-700 rounded"
        />

        <input
          placeholder="GitHub URL"
          value={profile.github || ""}
          onChange={(e) =>
            setProfile({ ...profile, github: e.target.value })
          }
          className="block w-full p-2 bg-black border border-green-700 rounded"
        />

        <input
          placeholder="Portfolio URL"
          value={profile.portfolio || ""}
          onChange={(e) =>
            setProfile({ ...profile, portfolio: e.target.value })
          }
          className="block w-full p-2 bg-black border border-green-700 rounded"
        />

        <button className="bg-green-600 px-4 py-2 rounded hover:bg-green-500">
          Save Profile
        </button>

      </form>

      {/* 🔗 QUICK LINKS */}

      <div className="mt-10 space-y-3">

        <h2 className="text-xl text-green-300">Quick Links</h2>

        {profile.leetcode && (
          <a href={profile.leetcode} target="_blank" rel="noreferrer">
            🟡 LeetCode
          </a>
        )}

        <br />

        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            🔵 LinkedIn
          </a>
        )}

        <br />

        {profile.github && (
          <a href={profile.github} target="_blank" rel="noreferrer">
            ⚫ GitHub
          </a>
        )}

        <br />

        {profile.portfolio && (
          <a href={profile.portfolio} target="_blank" rel="noreferrer">
            🌐 Portfolio
          </a>
        )}

      </div>

    </div>
  );
}

export default ProfilePage;