import { deleteEmployee } from "../services/api";

function EmployeeTable({ employees, refresh }) {
  const handleDelete = async (id) => {
    await deleteEmployee(id);
    refresh();
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6">
      
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Employee List
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr
                key={emp.employee_id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">{emp.employee_id}</td>
                <td className="p-3 font-medium text-gray-800">
                  {emp.full_name}
                </td>
                <td className="p-3 text-gray-600">{emp.email}</td>
                <td className="p-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {emp.department}
                  </span>
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(emp.employee_id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default EmployeeTable;