function AttendanceTable({ records }) {

  if (records.length === 0) {
    return (
      <div className="bg-white shadow-md rounded-xl p-6 mt-6 text-center">
        <p className="text-gray-500">No attendance records found 📭</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 mt-6">

      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Attendance Records
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {records.map((rec, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 text-gray-700">
                  {rec.date}
                </td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      rec.status === "Present"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {rec.status}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default AttendanceTable;