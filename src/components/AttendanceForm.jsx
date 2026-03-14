import { useState } from "react";
import { markAttendance } from "../services/api";

function AttendanceForm() {
  const [form, setForm] = useState({
    employee_id: "",
    date: "",
    status: "Present",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await markAttendance(form);

    alert("Attendance marked successfully ✅");

    setForm({
      employee_id: "",
      date: "",
      status: "Present",
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 max-w-7xl mx-auto">

      <h2 className="text-2xl font-semibold text-gray-700 mb-6">
        Mark Employee Attendance
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="grid md:grid-cols-3 gap-5">

          {/* Employee ID */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">
              Employee ID
            </label>
            <input
              name="employee_id"
              placeholder="Enter employee ID"
              value={form.employee_id}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Status */}
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Present</option>
              <option>Absent</option>
            </select>
          </div>

        </div>

        <button
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition"
        >
          Mark Attendance
        </button>

      </form>
    </div>
  );
}

export default AttendanceForm;