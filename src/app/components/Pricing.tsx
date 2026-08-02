export default function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl md:text-6xl font-bold text-center tracking-tight">
          Pricing
        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
          Flexible subscription plans designed for individuals,
          professionals, and businesses.
        </p>

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          {/* Essential */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <h3 className="text-2xl font-bold">
              Essential
            </h3>

            <p className="text-5xl font-bold mt-6">
              ₹149
            </p>

            <p className="text-gray-400 mt-2">
              $1.99 / Month
            </p>

            <button className="w-full mt-8 bg-green-500 hover:bg-green-400 text-black py-3 rounded-xl font-semibold transition-all duration-500 hover:scale-105">
              Get Started
            </button>

          </div>

          {/* Plus */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <h3 className="text-2xl font-bold">
              Plus
            </h3>

            <p className="text-5xl font-bold mt-6">
              ₹349
            </p>

            <p className="text-gray-400 mt-2">
              $3.99 / Month
            </p>

            <button className="w-full mt-8 bg-green-500 hover:bg-green-400 text-black py-3 rounded-xl font-semibold transition-all duration-500 hover:scale-105">
              Get Started
            </button>

          </div>

          {/* Premium */}
          <div className="bg-green-500 text-black rounded-3xl p-8 shadow-2xl shadow-green-500/30 hover:scale-105 transition-all duration-500">

            <p className="font-bold uppercase tracking-wider">
              Most Popular
            </p>

            <h3 className="text-2xl font-bold mt-4">
              Premium
            </h3>

            <p className="text-5xl font-bold mt-6">
              ₹749
            </p>

            <p className="mt-2">
              $7.99 / Month
            </p>

            <button className="w-full mt-8 bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-900 transition-all duration-500">
              Get Started
            </button>

          </div>

          {/* Ultimate */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <h3 className="text-2xl font-bold">
              Ultimate
            </h3>

            <p className="text-5xl font-bold mt-6">
              ₹2,699
            </p>

            <p className="text-gray-400 mt-2">
              $29 / Month
            </p>

            <button className="w-full mt-8 bg-green-500 hover:bg-green-400 text-black py-3 rounded-xl font-semibold transition-all duration-500 hover:scale-105">
              Get Started
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}