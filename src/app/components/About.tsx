export default function About() {
  return (
    <section
      id="about"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <p className="text-green-400 font-semibold uppercase tracking-[0.25em]">
            About ORVIXQ
          </p>

          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mt-5">
            Modern Financial
            <br />
            Technology Platform
          </h2>

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
            ORVIXQ is building a modern financial technology platform focused on
            financial research, portfolio organization, market information, and
            intelligent digital tools designed for individuals and businesses.
          </p>

          <button className="mt-10 bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl hover:shadow-green-500/30 hover:scale-105">
            Learn About Us
          </button>

        </div>

        {/* Right Side */}
        <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-10 hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

          <div className="space-y-10">

            <div>

              <h3 className="text-2xl font-bold text-green-400">
                Mission
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                Build reliable financial technology that simplifies financial
                research, portfolio organization, and digital financial
                experiences.
              </p>

            </div>

            <div>

              <h3 className="text-2xl font-bold text-green-400">
                Vision
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                Create a trusted global financial technology ecosystem that
                empowers individuals and businesses through innovative digital
                financial tools.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}