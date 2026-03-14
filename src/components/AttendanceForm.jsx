import { useState } from "react"
import { markAttendance } from "../services/api"

function AttendanceForm({ onSuccess }) {

  const [form, setForm] = useState({
    employee_id: "",
    date: "",
    status: "Present"
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      setLoading(true)
      setError("")

      await markAttendance(form)

      alert("Attendance marked successfully")

      setForm({
        employee_id: "",
        date: "",
        status: "Present"
      })

      if (onSuccess) {
        onSuccess()
      }

    // eslint-disable-next-line no-unused-vars
    } catch (err) {

      setError("Failed to mark attendance")

    } finally {

      setLoading(false)

    }

  }

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded p-6 mb-6"
    >

      <h2 className="text-lg font-semibold mb-4">
        Mark Attendance
      </h2>

      {error && (
        <p className="text-red-500 mb-3">
          {error}
        </p>
      )}

      <div className="grid grid-cols-3 gap-4">

        <input
          type="text"
          name="employee_id"
          placeholder="Employee ID"
          value={form.employee_id}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >

          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Leave">Leave</option>

        </select>

      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >

        {loading ? "Saving..." : "Submit"}

      </button>

    </form>

  )

}

export default AttendanceForm