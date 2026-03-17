import { useEffect, useState } from "react";
import axios from "axios";

function JobsPage({ token }) {

  const [jobs, setJobs] = useState([]);

  const [company, setCompany] = useState("");
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Applied");

  const [editingId, setEditingId] = useState(null);

  const API = "http://127.0.0.1:8000/jobs/";

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  // -------------------------
  // READ JOBS
  // -------------------------

  const fetchJobs = async () => {

    try {

      const res = await axios.get(API, authHeader);

      setJobs(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  // -------------------------
  // CREATE / UPDATE JOB
  // -------------------------

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await axios.put(
          `${API}${editingId}/`,
          { company, title, status },
          authHeader
        );

        setEditingId(null);

      } else {

        await axios.post(
          API,
          { company, title, status },
          authHeader
        );

      }

      setCompany("");
      setTitle("");
      setStatus("Applied");

      fetchJobs();

    } catch (err) {

      console.log(err);

    }

  };

  // -------------------------
  // DELETE JOB
  // -------------------------

  const deleteJob = async (id) => {

    try {

      await axios.delete(`${API}${id}/`, authHeader);

      fetchJobs();

    } catch (err) {

      console.log(err);

    }

  };

  // -------------------------
  // EDIT JOB
  // -------------------------

  const editJob = (job) => {

    setCompany(job.company);
    setTitle(job.title);
    setStatus(job.status);

    setEditingId(job.id);

  };

  // -------------------------
  // UPDATE STATUS FROM LIST
  // -------------------------

  const updateStatus = async (id, newStatus) => {

    try {

      await axios.patch(
        `${API}${id}/`,
        { status: newStatus },
        authHeader
      );

      fetchJobs();

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchJobs();

  }, []);

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-3xl font-bold text-green-400 mb-6">
        Job Tracker
      </h1>

      {/* CREATE / UPDATE FORM */}

      <form
        onSubmit={handleSubmit}
        className="flex gap-4 mb-8"
      >

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="bg-black border border-green-800 p-2 rounded-md"
        />

        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-black border border-green-800 p-2 rounded-md"
        />

        {/* STATUS DROPDOWN */}

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="bg-black border border-green-800 p-2 rounded-md"
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Offer">Offer</option>
        </select>

        <button
          className="bg-green-600 px-4 rounded-md hover:bg-green-500"
        >
          {editingId ? "Update" : "Add"}
        </button>

      </form>

      {/* JOB LIST */}

      <div className="space-y-4">

        {jobs.map((job) => (

          <div
            key={job.id}
            className="border border-green-900 p-4 rounded-lg bg-[#0a0f0a] flex justify-between items-center"
          >

            <div>

              <h2 className="text-xl font-semibold">
                {job.company}
              </h2>

              <p className="text-gray-400">
                {job.title}
              </p>

              {/* STATUS DROPDOWN IN LIST */}

              <select
                value={job.status}
                onChange={(e) =>
                  updateStatus(job.id, e.target.value)
                }
                className="bg-black border border-green-700 mt-2 p-1 rounded"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
                <option value="Offer">Offer</option>
              </select>

            </div>

            <div className="flex gap-2">

              <button
                onClick={() => editJob(job)}
                className="bg-yellow-600 px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteJob(job.id)}
                className="bg-red-600 px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default JobsPage;