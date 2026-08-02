import ProtectedRoute from "../components/ProtectedRoute";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Watchlist() {
  const watchlist = [
    {
      symbol: "RELIANCE",
      price: "₹2,980",
      change: "+1.25%",
    },
    {
      symbol: "TCS",
      price: "₹4,120",
      change: "-0.45%",
    },
    {
      symbol: "INFY",
      price: "₹1,720",
      change: "+0.82%",
    },
    {
      symbol: "HDFCBANK",
      price: "₹1,865",
      change: "+0.56%",
    },
    {
      symbol: "ICICIBANK",
      price: "₹1,340",
      change: "+0.91%",
    },
  ];

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar />

        <main className="flex-1 flex flex-col">
          <Topbar />

          <div className="p-8">

            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold">
                  Watchlist
                </h1>

                <p className="text-zinc-400 mt-2">
                  Track your favorite stocks and assets.
                </p>
              </div>

              <button className="bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-xl font-semibold transition-all duration-300">
                + Add Stock
              </button>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-10">

              {watchlist.map((item) => (
                <div
                  key={item.symbol}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-1 transition-all duration-300"
                >
                  <h2 className="text-2xl font-bold">
                    {item.symbol}
                  </h2>

                  <p className="text-4xl font-bold mt-4">
                    {item.price}
                  </p>

                  <p
                    className={`mt-3 font-semibold ${
                      item.change.startsWith("+")
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {item.change}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </main>

      </div>
    </ProtectedRoute>
  );
}