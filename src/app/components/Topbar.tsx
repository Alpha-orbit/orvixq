"use client";

import { Bell, Search } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-20 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-8">
      <div>
        <h1 className="text-3xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-zinc-400 mt-1">
          Welcome to ORVIXQ
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 w-80">
          <Search size={18} className="text-zinc-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-3 text-white w-full"
          />
        </div>

        <button className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-green-500 hover:text-black transition-all duration-300">
          <Bell size={20} />
        </button>

        <div className="w-11 h-11 rounded-full bg-green-500 flex items-center justify-center text-black font-bold">
          B
        </div>
      </div>
    </header>
  );
}