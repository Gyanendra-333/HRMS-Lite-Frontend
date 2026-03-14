import { useState } from "react"
import { addEmployee } from "../services/api"

function EmployeeForm({ refresh }) {

  const [form, setForm] = useState({
    employee_id:"",
    full_name:"",
    email:"",
    department:""
  })

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()

    await addEmployee(form)

    setForm({
      employee_id:"",
      full_name:"",
      email:"",
      department:""
    })

    refresh()
  }

  return(
    <form onSubmit={handleSubmit} className="bg-white shadow p-4 rounded mb-6">

      <input name="employee_id" placeholder="Employee ID"
      className="border p-2 mr-2"
      value={form.employee_id}
      onChange={handleChange}
      required/>

      <input name="full_name" placeholder="Full Name"
      className="border p-2 mr-2"
      value={form.full_name}
      onChange={handleChange}
      required/>

      <input name="email" placeholder="Email"
      className="border p-2 mr-2"
      value={form.email}
      onChange={handleChange}
      required/>

      <input name="department" placeholder="Department"
      className="border p-2 mr-2"
      value={form.department}
      onChange={handleChange}
      required/>

      <button className="bg-blue-600 text-white px-4 py-2">
        Add
      </button>

    </form>
  )
}

export default EmployeeForm