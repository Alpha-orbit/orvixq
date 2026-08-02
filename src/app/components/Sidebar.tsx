"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

import {
  LayoutDashboard,
  BarChart3,
  Briefcase,
  Star,
  Brain,
  User,
  Settings,
  CreditCard,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const router = useRouter();

  async function logout() {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error(error);
      alert("Logout failed.");
    }
  }

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { name: "Markets", icon: BarChart3, href: "/markets" },
    { name: "Portfolio", icon: Briefcase, href: "/portfolio" },
    { name: "Watchlist", icon: Star, href: "/watchlist" },
    { name: "AI Research", icon: Brain, href: "/research" },
    { name: "Profile", icon: User, href: "/profile" },
    { name: "Settings", icon: Settings, href: "/settings" },
    { name: "Billing", icon: CreditCard, href: "/billing" },
  ];

  return (
    <aside className="w-72 h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col">
      <div className="p-6 border-b border-zinc-800">
        <h1 className="text-3xl font-bold text-green-400">
          ORVIXQ
        </h1>

        <p className="text-sm text-zinc-500 mt-2">
          Financial Technology Platform
        </p>
      </div>

      <nav className="flex-1 px-4 py-6">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-4 px-4 py-3 rounded-xl text-zinc-300 hover:bg-green-500 hover:text-black transition-all duration-300 mb-2"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <button
          onClick={logout}
          className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}