import { useEffect,useState } from "react"
import { getEmployees } from "../services/api"
import EmployeeForm from "../components/EmployeeForm"
import EmployeeTable from "../components/EmployeeTable"

function Employees(){

  const [employees,setEmployees]=useState([])

  const loadEmployees = async()=>{
    const res = await getEmployees()
    setEmployees(res.data)
  }

  useEffect(()=>{
    loadEmployees()
  },[])

  return(
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-2xl mb-4">Employee Management</h1>

      <EmployeeForm refresh={loadEmployees}/>

      <EmployeeTable employees={employees} refresh={loadEmployees}/>

    </div>
  )
}

export default Employees