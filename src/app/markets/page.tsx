import ProtectedRoute from "../components/ProtectedRoute";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Markets() {
  const markets = [
    {
      name: "NIFTY 50",
      price: "24,850",
      change: "+0.82%",
    },
    {
      name: "SENSEX",
      price: "81,350",
      change: "+0.75%",
    },
    {
      name: "NASDAQ",
      price: "19,540",
      change: "+0.61%",
    },
    {
      name: "S&P 500",
      price: "6,240",
      change: "+0.42%",
    },
    {
      name: "Gold",
      price: "₹98,200",
      change: "+0.30%",
    },
    {
      name: "Bitcoin",
      price: "₹98,50,000",
      change: "+1.42%",
    },
  ];

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar />

        <main className="flex-1 flex flex-col">
          <Topbar />

          <div className="p-8">
            <h1 className="text-4xl font-bold">
              Markets
            </h1>

            <p className="text-zinc-400 mt-2">
              Global market overview (sample data)
            </p>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mt-8">
              {markets.map((item) => (
                <div
                  key={item.name}
                  className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 transition-all duration-300"
                >
                  <h2 className="text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-4xl font-bold mt-4">
                    {item.price}
                  </p>

                  <p className="text-green-400 mt-3">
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