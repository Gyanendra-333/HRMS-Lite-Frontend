import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Title */}
        <h1 className="text-xl font-semibold text-blue-600">
          <Link to="/">EmployeeMS</Link>
        </h1>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-gray-600 font-medium">

          <Link
            to="/"
            className="hover:text-blue-600 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/employees"
            className="hover:text-blue-600 transition"
          >
            Employees
          </Link>

          <Link
            to="/attendance"
            className="hover:text-blue-600 transition"
          >
            Attendance
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;