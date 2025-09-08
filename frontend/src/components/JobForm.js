import { useState, useEffect } from "react";

export default function JobForm({ onSubmit, currentJob }) {
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    status: "",
  });

  useEffect(() => {
    if (currentJob) {
      setFormData(currentJob);
    }
  }, [currentJob]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ company: "", position: "", status: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white shadow rounded">
      <input
        type="text"
        name="company"
        placeholder="Company"
        value={formData.company}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded"
        required
      />
      <input
        type="text"
        name="position"
        placeholder="Position"
        value={formData.position}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded"
        required
      />
      <input
        type="text"
        name="status"
        placeholder="Status"
        value={formData.status}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded"
        required
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {currentJob ? "Update Job" : "Add Job"}
      </button>
    </form>
  );
}
