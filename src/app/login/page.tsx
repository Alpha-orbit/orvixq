"use client";

import { useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(auth, email, password);

      alert("Login Successful!");

      router.push("/dashboard");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-10 shadow-2xl">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">
            ORVIXQ
          </h1>

          <p className="text-zinc-400 mt-2">
            Financial Technology Platform
          </p>

        </div>

        <h2 className="text-2xl font-semibold text-white mb-6">
          Login to your account
        </h2>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white mb-4 outline-none focus:border-green-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 rounded-xl bg-zinc-800 border border-zinc-700 text-white mb-2 outline-none focus:border-green-500"
        />

        <div className="flex justify-end mb-6">

          <Link
            href="/forgot-password"
            className="text-sm text-green-400 hover:text-green-300"
          >
            Forgot Password?
          </Link>

        </div>

        <button
          onClick={login}
          disabled={loading}
          className="w-full bg-green-500 hover:bg-green-400 disabled:bg-zinc-700 text-black py-4 rounded-xl font-bold transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="mt-8 text-center">

          <p className="text-zinc-400">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-green-400 hover:text-green-300 font-semibold"
            >
              Create Account
            </Link>
          </p>

        </div>

        <div className="mt-6 text-center">

          <Link
            href="/"
            className="text-zinc-500 hover:text-white text-sm"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}