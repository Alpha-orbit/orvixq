import ProtectedRoute from "../components/ProtectedRoute";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardCard from "../components/DashboardCard";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-black text-white">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col">

          {/* Top Navigation */}
          <Topbar />

          {/* Dashboard Content */}
          <div className="p-8">

            {/* Cards */}
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

              <DashboardCard
                title="Portfolio Value"
                value="₹0"
                subtitle="No investments added yet"
              />

              <DashboardCard
                title="Watchlist"
                value="0"
                subtitle="Companies you're following"
              />

              <DashboardCard
                title="Market Overview"
                value="N/A"
                subtitle="Live market data coming soon"
              />

              <DashboardCard
                title="AI Research"
                value="Ready"
                subtitle="AI-powered insights"
              />

            </div>

            {/* Portfolio & Activity */}
            <div className="grid lg:grid-cols-2 gap-6 mt-8">

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
                <h2 className="text-2xl font-bold mb-4">
                  Portfolio Overview
                </h2>

                <p className="text-zinc-400">
                  Your investment portfolio will appear here once you add your
                  holdings.
                </p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
                <h2 className="text-2xl font-bold mb-4">
                  Watchlist
                </h2>

                <p className="text-zinc-400">
                  Track your favorite companies and assets from one place.
                </p>
              </div>

            </div>

            {/* AI Section */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 mt-8">

              <h2 className="text-3xl font-bold text-green-400">
                AI Research Assistant
              </h2>

              <p className="text-zinc-400 mt-4">
                Ask questions about companies, financial statements, ratios,
                market trends, and investment research.
              </p>

              <button className="mt-8 bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300">
                Launch AI Research
              </button>

            </div>

          </div>

        </main>

      </div>
    </ProtectedRoute>
  );
}