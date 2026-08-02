export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-green-400">
          404
        </h1>

        <p className="text-gray-400 mt-6 text-xl">
          Sorry, the page you are looking for does not exist.
        </p>

        <a
          href="/"
          className="inline-block mt-10 bg-green-500 text-black px-8 py-4 rounded-xl font-semibold hover:bg-green-400 transition-all duration-300"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}