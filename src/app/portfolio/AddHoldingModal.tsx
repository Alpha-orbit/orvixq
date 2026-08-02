"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import { addHolding } from "@/services/portfolio";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function AddHoldingModal({
  open,
  onClose,
}: Props) {
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const user = auth.currentUser;

    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      await addHolding(user.uid, {
        symbol: symbol.toUpperCase(),
        quantity: Number(quantity),
        avgPrice: Number(price),
        current: Number(price),
        pnl: 0,
      });

      alert("Holding saved successfully!");

      setSymbol("");
      setQuantity("");
      setPrice("");

      onClose();

    } catch (error) {
      console.error(error);
      alert("Failed to save holding.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-lg p-8">

        <h2 className="text-3xl font-bold text-white mb-8">
          Add Holding
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="text-zinc-400 text-sm">
              Stock Symbol
            </label>

            <input
              type="text"
              placeholder="RELIANCE"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              className="mt-2 w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500"
              required
            />
          </div>


          <div>
            <label className="text-zinc-400 text-sm">
              Quantity
            </label>

            <input
              type="number"
              placeholder="10"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-2 w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500"
              required
            />
          </div>


          <div>
            <label className="text-zinc-400 text-sm">
              Average Price
            </label>

            <input
              type="number"
              placeholder="2500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-2 w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none focus:border-green-500"
              required
            />
          </div>


          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl border border-zinc-700 text-white hover:border-red-500"
            >
              Cancel
            </button>


            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-black font-semibold"
            >
              Save Holding
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}