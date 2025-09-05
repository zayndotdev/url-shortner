// import { useEffect, useState } from "react";

// function Dashboard() {
//   const [urls, setUrls] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUrls = async () => {
//       try {
//         const response = await fetch(
//           "http://localhost:3000/api/url/analytics",
//           {
//             method: "GET",
//             credentials: "include",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         const data = await response.json();
//         if (data.success) {
//           setUrls(data.urls);
//         } else {
//           console.error("Error:", data.message);
//         }
//       } catch (err) {
//         console.error("Error fetching URLs:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUrls();
//   }, []);

//   if (loading) return <h2 className="text-center text-xl mt-10">Loading...</h2>;

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
//       <div className="w-full max-w-6xl bg-white shadow-xl rounded-2xl p-6 sm:p-8">
//         <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-gray-800">
//           📊 URL Analytics Dashboard
//         </h1>

//         {urls.length === 0 ? (
//           <p className="text-center text-gray-600">No URLs found.</p>
//         ) : (
//           <>
//             {/* Table for md+ screens */}
//             <div className="hidden md:block overflow-x-auto">
//               <div className="max-h-96 overflow-y-auto">
//                 <table className="w-full border-collapse border border-gray-300 rounded-lg shadow-sm">
//                   <thead className="bg-gray-200 text-gray-700 sticky top-0 z-10">
//                     <tr>
//                       <th className="border border-gray-300 px-4 py-2 text-left">
//                         Sr. No.
//                       </th>
//                       <th className="border border-gray-300 px-4 py-2 text-left">
//                         Short ID
//                       </th>
//                       <th className="border border-gray-300 px-4 py-2 text-left">
//                         Short URL
//                       </th>
//                       <th className="border border-gray-300 px-4 py-2 text-left">
//                         Clicks
//                       </th>
//                       <th className="border border-gray-300 px-4 py-2 text-left">
//                         Created By
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {urls.map((url, index) => (
//                       <tr key={url.shortId} className="hover:bg-gray-50">
//                         <td className="border border-gray-300 px-4 py-2">
//                           {index + 1}
//                         </td>
//                         <td className="border border-gray-300 px-4 py-2">
//                           {url.shortId}
//                         </td>
//                         <td className="border border-gray-300 px-4 py-2">
//                           <a
//                             href={`http://localhost:3000/api/url/${url.shortId}`}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="text-blue-600 hover:underline break-all"
//                           >
//                             {`http://localhost:3000/api/url/${url.shortId}`}
//                           </a>
//                         </td>
//                         <td className="border border-gray-300 px-4 py-2 text-center">
//                           {url.visitHistory.length}
//                         </td>
//                         <td className="border border-gray-300 px-4 py-2">
//                           {url.createdBy?.email || "N/A"}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Card layout for small screens (limit to 8 records) */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden mt-4">
//               {urls.slice(0, 8).map((url, index) => (
//                 <div
//                   key={url.shortId}
//                   className="border border-gray-300 rounded-lg p-4 shadow-sm bg-gray-50"
//                 >
//                   <p className="text-sm text-gray-500">Sr. No: {index + 1}</p>
//                   <p className="font-semibold">Short ID: {url.shortId}</p>
//                   <p className="truncate">
//                     <a
//                       href={`http://localhost:3000/api/url/${url.shortId}`}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="text-blue-600 hover:underline break-all"
//                     >
//                       {`http://localhost:3000/api/url/${url.shortId}`}
//                     </a>
//                   </p>
//                   <p className="text-gray-700">
//                     Clicks: {url.visitHistory.length}
//                   </p>
//                   <p className="text-gray-700">
//                     Created By: {url.createdBy.email || "N/A"}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;

import { useEffect, useState } from "react";
import API from "../utils/api";

function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const response = await API.get("/url/analytics");
        if (response.data.success) {
          setUrls(response.data.urls);
        } else {
          setError(response.data.message || "Failed to fetch URLs");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching URLs");
        console.error("Error fetching URLs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUrls();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600 bg-red-50 p-4 rounded-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-100 px-4">
      <div className="max-w-6xl mx-auto py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          📊 URL Analytics Dashboard
        </h1>

        {urls.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No URLs found.</p>
          </div>
        ) : (
          <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sr. No.
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Short ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Short URL
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clicks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created By
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {urls.map((url, index) => (
                    <tr key={url.shortId} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {url.shortId}
                      </td>
                      <td className="px-6 py-4">
                        <a
                          href={`http://localhost:3000/api/url/${url.shortId}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:underline break-all"
                        >
                          {`http://localhost:3000/api/url/${url.shortId}`}
                        </a>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {url.visitHistory.length}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {url.createdBy?.email || "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
