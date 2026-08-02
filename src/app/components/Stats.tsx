export default function Stats() {
  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-4 gap-8 text-center">

          <div className="border border-gray-800 rounded-2xl p-8">
            <h2 className="text-5xl font-bold text-green-400">
              50K+
            </h2>

            <p className="text-gray-400 mt-3">
              Active Users
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-8">
            <h2 className="text-5xl font-bold text-green-400">
              100+
            </h2>

            <p className="text-gray-400 mt-3">
              Financial Indicators
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-8">
            <h2 className="text-5xl font-bold text-green-400">
              24/7
            </h2>

            <p className="text-gray-400 mt-3">
              Platform Availability
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-8">
            <h2 className="text-5xl font-bold text-green-400">
              AI
            </h2>

            <p className="text-gray-400 mt-3">
              Research Assistance
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}