import { Users, UserCheck, UserX, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { getEmployees } from "../services/api";
import EmployeeTable from "../components/EmployeeTable";

function Dashboard() {

  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="p-6 space-y-8">

      <h1 className="text-3xl font-bold">HRMS Lite Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
          <Users className="text-blue-600" size={40} />
          <div>
            <p className="text-gray-500 text-sm">Total Employees</p>
            <h2 className="text-2xl font-bold">{employees.length}</h2>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
          <UserCheck className="text-green-600" size={40} />
          <div>
            <p className="text-gray-500 text-sm">Present Today</p>
            <h2 className="text-2xl font-bold">--</h2>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
          <UserX className="text-red-600" size={40} />
          <div>
            <p className="text-gray-500 text-sm">Absent Today</p>
            <h2 className="text-2xl font-bold">--</h2>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
          <Calendar className="text-purple-600" size={40} />
          <div>
            <p className="text-gray-500 text-sm">Attendance Today</p>
            <h2 className="text-2xl font-bold">--</h2>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Add Employee
          </button>

          <button className="bg-green-600 text-white px-5 py-2 rounded-lg">
            Mark Attendance
          </button>

          <button className="bg-purple-600 text-white px-5 py-2 rounded-lg">
            View Employees
          </button>

          <button className="bg-orange-600 text-white px-5 py-2 rounded-lg">
            Attendance Report
          </button>
        </div>
      </div>

      {/* Recent Employees */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Employees</h2>

        <EmployeeTable
          employees={employees}
          refresh={fetchEmployees}
        />

      </div>

    </div>
  );
}

export default Dashboard;