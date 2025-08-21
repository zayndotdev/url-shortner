import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        action=""
        className="w-full max-w-md bg-white shadow-md rounded-xl p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Sign Up
        </h2>

        <div className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="px-4 py-3 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-3 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="px-4 py-3 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Sign Up
        </button>

        {/* Redirect to Login */}
        <p className="text-sm text-gray-600 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
