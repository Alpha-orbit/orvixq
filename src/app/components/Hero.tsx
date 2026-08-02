"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 bg-gradient-to-b from-black via-gray-950 to-black text-white flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-green-500/10 rounded-full blur-[180px]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl">

        {/* Badge */}
        <div className="inline-block border border-green-500/40 bg-green-500/10 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
          <p className="text-green-400 text-sm font-semibold tracking-wider uppercase">
            Financial Technology Platform
          </p>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
          Smarter Investing
          <br />
          Starts Here
        </h1>

        {/* Description */}
        <p className="mt-8 text-xl text-gray-400 leading-8 max-w-3xl mx-auto">
          ORVIXQ is a financial technology platform that helps users
          organize financial information, explore market data,
          monitor portfolios, and access intelligent research tools
          through a modern digital experience.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-6 flex-wrap">

          <Link href="/login">
            <button className="bg-green-500 hover:bg-green-400 text-black font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl hover:shadow-green-500/30 hover:scale-105 active:scale-95">
              Get Started
            </button>
          </Link>

          <Link href="#about">
            <button className="border border-gray-700 hover:border-green-500 hover:text-green-400 px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95">
              Learn More
            </button>
          </Link>

        </div>

      </div>
    </section>
  );
}