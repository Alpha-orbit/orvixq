import {
  Search,
  FolderKanban,
  Globe2,
  Building2,
} from "lucide-react";

export default function Products() {
  return (
    <section
      id="products"
      className="bg-gray-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl md:text-6xl font-bold text-center tracking-tight">
          Our Products
        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
          Modern financial technology solutions designed to help individuals,
          businesses, and financial professionals organize, research, and
          understand financial information.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {/* Card 1 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <Search size={52} className="text-green-400" />

            <h3 className="text-3xl font-bold text-green-400 mt-6">
              Financial Research Platform
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Explore financial data, market information, watchlists,
              and AI-assisted research tools designed to support
              informed decision-making.
            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <FolderKanban size={52} className="text-green-400" />

            <h3 className="text-3xl font-bold text-green-400 mt-6">
              Portfolio Organization
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Organize and monitor your financial holdings through a
              secure, modern, and easy-to-use digital workspace.
            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <Globe2 size={52} className="text-green-400" />

            <h3 className="text-3xl font-bold text-green-400 mt-6">
              Market Information
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Access financial news, market information,
              analytical tools, and educational resources
              from one platform.
            </p>

          </div>

          {/* Card 4 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <Building2 size={52} className="text-green-400" />

            <h3 className="text-3xl font-bold text-green-400 mt-6">
              Business Solutions
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Digital financial tools that help businesses organize
              financial information and improve operational efficiency.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}