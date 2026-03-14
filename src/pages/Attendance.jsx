import { useState } from "react"
import { markAttendance } from "../services/api"

function Attendance(){

  const [data,setData]=useState({
    employee_id:"",
    date:"",
    status:"Present"
  })

  const handleChange=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }

  const handleSubmit=async(e)=>{
    e.preventDefault()
    await markAttendance(data)
    alert("Attendance Marked")
  }

  return(
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-2xl mb-4">Mark Attendance</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input name="employee_id"
        placeholder="Employee ID"
        className="border p-2 w-full"
        onChange={handleChange}/>

        <input type="date"
        name="date"
        className="border p-2 w-full"
        onChange={handleChange}/>

        <select name="status"
        className="border p-2 w-full"
        onChange={handleChange}>

          <option>Present</option>
          <option>Absent</option>
          <option>Leave</option>

        </select>

        <button className="bg-blue-600 text-white px-4 py-2">
          Submit
        </button>

      </form>

    </div>
  )
}

export default Attendance