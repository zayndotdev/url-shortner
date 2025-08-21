function GenerateURL() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 px-4">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">
          URL <span className="text-blue-600">Shortener</span>
        </h1>
        <p className="mt-3 text-gray-500 text-lg md:text-xl max-w-2xl">
          Paste your long link below and get a clean, shareable short URL
          instantly.
        </p>
      </div>

      {/* Form */}
      <form
        action=""
        className="flex w-full max-w-xl px-6 py-4 bg-white shadow-lg rounded-full border border-gray-100"
      >
        <input
          type="text"
          placeholder="Enter your long URL..."
          className="flex-1 px-4 py-3 text-gray-700 focus:outline-none rounded-s-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 font-medium hover:bg-blue-700 transition rounded-e-full cursor-pointer"
        >
          Shorten
        </button>
      </form>
    </div>
  );
}

export default GenerateURL;
