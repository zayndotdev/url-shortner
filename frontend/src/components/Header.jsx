import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { logout } from "../redux/slices/authSlice";
import { useState, useEffect, useRef } from "react";

function Header() {
  const { isLoggedin, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* Overlay that appears when dropdown is open */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-10 z-40"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}

      <header className="bg-white shadow-md fixed w-full top-0 z-50">
        <nav className="flex items-center justify-between max-w-6xl mx-auto px-6 py-3">
          {/* Logo */}
          <div className="flex items-center space-x-2 rounded-full overflow-hidden">
            <Link to="/">
              <img
                src="/logo.jpg"
                alt="Logo"
                className="w-12 h-12 object-contain rounded-full"
              />
            </Link>
          </div>

          <ul className="flex space-x-6 text-gray-700 font-medium items-center">
            {isLoggedin && user ? (
              <>
                {/* Dashboard link */}
                <li>
                  <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                      `px-4 py-2 rounded-lg font-semibold transition ${
                        isActive
                          ? "bg-blue-700 text-white"
                          : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                      }`
                    }
                  >
                    Dashboard
                  </NavLink>
                </li>

                {/* Avatar with dropdown */}
                <li className="relative" ref={dropdownRef}>
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold cursor-pointer select-none"
                    onClick={toggleDropdown}
                  >
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-100 z-50">
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </li>
              </>
            ) : (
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
            )}
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
