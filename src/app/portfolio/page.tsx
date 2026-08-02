"use client";

import { useEffect, useState } from "react";

import ProtectedRoute from "../components/ProtectedRoute";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AddHoldingModal from "./AddHoldingModal";

import { auth } from "@/lib/firebase";
import { getHoldings, deleteHolding } from "@/services/portfolio";

type Holding = {
  id: string;
  symbol: string;
  quantity: number;
  avgPrice: number;
  current: number;
  pnl: number;
};

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadPortfolio() {
    const user = auth.currentUser;

    if (!user) return;

    const data = await getHoldings(user.uid);

    setHoldings(data as Holding[]);
    setLoading(false);
  }

  useEffect(() => {
    loadPortfolio();
  }, []);

  const totalInvestment = holdings.reduce(
    (sum, item) => sum + item.avgPrice * item.quantity,
    0
  );

  const totalCurrent = holdings.reduce(
    (sum, item) => sum + item.current * item.quantity,
    0
  );

  const totalPnL = totalCurrent - totalInvestment;

  async function removeHolding(id: string) {
    if (!confirm("Delete this holding?")) return;

    await deleteHolding(id);

    loadPortfolio();
  }

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar />

        <main className="flex-1 flex flex-col">
          <Topbar />

          <div className="p-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold">Portfolio</h1>

                <p className="text-zinc-400 mt-2">
                  Organize and monitor your investments.
                </p>
              </div>

              <button
                onClick={() => setOpen(true)}
                className="bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-xl font-semibold"
              >
                + Add Holding
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
                <p className="text-zinc-400">Investment</p>

                <h2 className="text-3xl font-bold mt-2">
                  ₹{totalInvestment.toLocaleString()}
                </h2>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
                <p className="text-zinc-400">Current Value</p>

                <h2 className="text-3xl font-bold mt-2">
                  ₹{totalCurrent.toLocaleString()}
                </h2>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
                <p className="text-zinc-400">Overall P/L</p>

                <h2
                  className={`text-3xl font-bold mt-2 ${
                    totalPnL >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  ₹{totalPnL.toLocaleString()}
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto mt-10">
              <table className="w-full border border-zinc-800 rounded-3xl overflow-hidden">
                <thead className="bg-zinc-900">
                  <tr>
                    <th className="text-left p-4">Symbol</th>
                    <th className="text-left p-4">Quantity</th>
                    <th className="text-left p-4">Average Price</th>
                    <th className="text-left p-4">Current Price</th>
                    <th className="text-left p-4">P/L</th>
                    <th className="text-left p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="p-6 text-center">
                        Loading...
                      </td>
                    </tr>
                  ) : holdings.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-zinc-400">
                        No holdings added yet.
                      </td>
                    </tr>
                  ) : (
                    holdings.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-zinc-800 hover:bg-zinc-900"
                      >
                        <td className="p-4">{item.symbol}</td>

                        <td className="p-4">{item.quantity}</td>

                        <td className="p-4">
                          ₹{item.avgPrice.toLocaleString()}
                        </td>

                        <td className="p-4">
                          ₹{item.current.toLocaleString()}
                        </td>

                        <td
                          className={`p-4 ${
                            item.pnl >= 0
                              ? "text-green-400"
                              : "text-red-400"
                          }`}
                        >
                          ₹{item.pnl.toLocaleString()}
                        </td>

                        <td className="p-4">
                          <button
                            onClick={() => removeHolding(item.id)}
                            className="bg-red-500 hover:bg-red-400 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <AddHoldingModal
              open={open}
              onClose={() => {
                setOpen(false);
                loadPortfolio();
              }}
            />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}