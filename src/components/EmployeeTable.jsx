import { deleteEmployee } from "../services/api"

function EmployeeTable({employees,refresh}){

  const handleDelete = async(id)=>{
    await deleteEmployee(id)
    refresh()
  }

  return(
    <table className="w-full border">

      <thead>
        <tr className="bg-gray-200">
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Dept</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {employees.map((emp)=>(
          <tr key={emp.employee_id} className="text-center">

            <td>{emp.employee_id}</td>
            <td>{emp.full_name}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>

            <td>
              <button
              onClick={()=>handleDelete(emp.employee_id)}
              className="bg-red-500 text-white px-2 py-1">
              Delete
              </button>
            </td>

          </tr>
        ))}

      </tbody>

    </table>
  )
}

export default EmployeeTable