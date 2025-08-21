import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src="/vite.svg"
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
        </div>

        {/* Navigation List */}
        <ul className="flex space-x-8 text-gray-700 font-medium items-center">
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `hover:text-blue-600 transition ${
                  isActive
                    ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                    : ""
                }`
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-semibold transition ${
                  isActive
                    ? "bg-blue-700 text-white"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`
              }
            >
              Login
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
