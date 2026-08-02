import {
  BarChart3,
  Brain,
  Wallet,
  Globe,
  Newspaper,
  ListChecks,
} from "lucide-react";

export default function Features() {
  return (
    <section
      id="features"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl md:text-6xl font-bold text-center tracking-tight">
          Why Choose ORVIXQ?
        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
          Modern financial technology tools designed to help users research,
          organize, and understand financial information.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Card 1 */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <BarChart3 size={52} className="text-green-400" />

            <h3 className="text-2xl font-bold mt-6">
              Stock Screener
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Explore listed companies using customizable filters and financial data.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <Brain size={52} className="text-green-400" />

            <h3 className="text-2xl font-bold mt-6">
              AI Research
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Use AI-assisted research tools to analyze financial information and market trends.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <Wallet size={52} className="text-green-400" />

            <h3 className="text-2xl font-bold mt-6">
              Portfolio Organizer
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Organize and monitor your financial holdings in one secure workspace.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <Globe size={52} className="text-green-400" />

            <h3 className="text-2xl font-bold mt-6">
              Market Information
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Access financial information from multiple markets through one platform.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <Newspaper size={52} className="text-green-400" />

            <h3 className="text-2xl font-bold mt-6">
              Financial News
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Stay updated with market developments and educational financial content.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-gray-950/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <ListChecks size={52} className="text-green-400" />

            <h3 className="text-2xl font-bold mt-6">
              Watchlists
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Create personalized watchlists to keep track of the companies and assets you follow.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}