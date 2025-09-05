// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import axios from "axios";

// function Home() {
//   const [url, setUrl] = useState("");
//   const [shortURL, setShortURL] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Validation
//     if (!url) {
//       toast.error("Please enter a URL ❌");
//       return;
//     }

//     setLoading(true);
//     setShortURL("");

//     try {
//       const { data } = await axios.post(
//         "http://localhost:3000/api/url",
//         { url },
//         { withCredentials: true }
//       );

//       if (data?.success) {
//         toast.success(data.message || "Short URL generated ✅");
//         console.log(data);
//         setShortURL(data.shortUrl);
//       } else if (data?.status === 401) {
//         toast.error("You are not authorized. Please login ❌");
//         setTimeout(() => navigate("/login"), 3000);
//       } else {
//         toast.error(data?.message || "Unexpected response ❌");
//       }
//     } catch (err) {
//       if (err.response?.status === 401) {
//         toast.error("Session expired. Please login ❌");
//         setTimeout(() => navigate("/login"), 3000);
//       } else {
//         toast.error("Something went wrong! Try again later ❌");
//       }
//       console.error("Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 px-4">
//       {/* Heading */}
//       <div className="text-center mb-10">
//         <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">
//           URL <span className="text-blue-600">Shortener</span>
//         </h1>
//         <p className="mt-3 text-gray-500 text-lg md:text-xl max-w-2xl">
//           Paste your long link below and get a clean, shareable short URL
//           instantly.
//         </p>
//       </div>

//       {/* Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="flex w-full max-w-xl px-6 py-4 bg-white shadow-lg rounded-full border border-gray-100"
//       >
//         <input
//           type="text"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//           placeholder="Enter your long URL..."
//           className="flex-1 px-4 py-3 text-gray-700 focus:outline-none rounded-s-full"
//           disabled={loading}
//         />
//         <button
//           type="submit"
//           disabled={loading}
//           className={`cursor-pointer ${
//             loading
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           } text-white px-6 py-3 font-medium transition rounded-e-full`}
//         >
//           {loading ? "Shortening..." : "Shorten"}
//         </button>
//       </form>

//       {/* Short URL Result */}
//       {shortURL && (
//         <div className="mt-8 w-full max-w-xl bg-white shadow-md rounded-lg p-6 text-center border border-gray-100">
//           <p className="text-gray-600 mb-2">Your shortened URL is ready 🎉</p>
//           <a
//             href={shortURL}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-600 font-semibold text-lg hover:underline break-all"
//           >
//             {shortURL}
//           </a>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Home;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../utils/api";
import { useSelector } from "react-redux";

function Home() {
  const [url, setUrl] = useState("");
  const [shortURL, setShortURL] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isLoggedin } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url) {
      toast.error("Please enter a URL ❌");
      return;
    }

    if (!isLoggedin) {
      toast.error("Please login to shorten URLs");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const { data } = await API.post("/url", { url });

      if (data.success) {
        toast.success("Short URL generated ✅");
        setShortURL(data.shortUrl);
      } else {
        toast.error(data.message || "Failed to generate short URL");
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Something went wrong!";
      toast.error(errorMsg);

      if (err.response?.status === 401) {
        setTimeout(() => navigate("/login"), 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16 flex flex-col justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          URL <span className="text-blue-600">Shortener</span>
        </h1>
        <p className="mt-4 text-gray-500 text-lg max-w-2xl">
          Paste your long link below and get a clean, shareable short URL
          instantly.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white shadow-lg rounded-full border border-gray-200 overflow-hidden"
      >
        <div className="flex">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            className="flex-1 px-6 py-4 text-gray-700 focus:outline-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !isLoggedin}
            className={`px-8 py-4 font-medium transition-colors ${
              loading || !isLoggedin
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white`}
          >
            {loading ? "Shortening..." : "Shorten"}
          </button>
        </div>
      </form>

      {!isLoggedin && (
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Please{" "}
            <a href="/login" className="text-blue-600 hover:underline">
              login
            </a>{" "}
            to shorten URLs
          </p>
        </div>
      )}

      {shortURL && (
        <div className="mt-8 w-full max-w-xl bg-white shadow-md rounded-xl p-6 text-center">
          <p className="text-gray-600 mb-3">Your shortened URL is ready 🎉</p>
          <a
            href={shortURL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold text-lg hover:underline break-all"
          >
            {shortURL}
          </a>
          <button
            onClick={() => navigator.clipboard.writeText(shortURL)}
            className="ml-3 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm"
          >
            Copy
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
