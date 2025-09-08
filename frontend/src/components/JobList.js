import { useEffect, useState } from "react";
import {
  getAllJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../services/jobService";
import JobForm from "./JobForm";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
 
  const [filterStatus, setFilterStatus] = useState('');
  const [filterCompany, setFilterCompany] = useState('');

  const loadJobs = async () => {
    const res = await getAllJobs();
    setJobs(res.data);
  };

   const filteredJobs = jobs.filter(job => {
    return (
      (filterStatus === '' || job.status === filterStatus) &&
      (filterCompany === '' || job.company.toLowerCase().includes(filterCompany.toLowerCase()))
    );
  });

  useEffect(() => {
    loadJobs();
  }, []);

  const handleSubmit = async (job) => {
    if (editingJob) {
      await updateJob(editingJob.id, job);
      setEditingJob(null);
    } else {
      await createJob(job);
    }
    loadJobs();
  };

  const handleEdit = (job) => {
    setEditingJob(job);
  };

  const handleDelete = async (id) => {
    await deleteJob(id);
    loadJobs();
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Filter by Company"
          value={filterCompany}
          onChange={(e) => setFilterCompany(e.target.value)}
          className="border px-2 py-1"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border px-2 py-1"
        >
          <option value="">All Status</option>
          <option value="Junior">Junior</option>
          <option value="Mid">Mid</option>
          <option value="Senior">Senior</option>
        </select>
      </div>

     
      <h1 className="text-2xl font-bold mb-4 text-center">Job Tracker</h1>
      <JobForm onSubmit={handleSubmit} currentJob={editingJob} />

      <ul className="mt-6 space-y-2">
        {filteredJobs.map((job) => (
          <li
            key={job.id}
            className="bg-gray-100 p-4 rounded flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{job.position} at {job.company}</p>
              <p className="text-sm text-gray-600">Status: {job.status}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(job)}
                className="px-2 py-1 bg-yellow-400 text-sm rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(job.id)}
                className="px-2 py-1 bg-red-500 text-white text-sm rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
