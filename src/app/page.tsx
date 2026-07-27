export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-2xl font-bold text-green-400">
          ORVIXQ
        </h1>

        <div className="space-x-8">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-32 px-6">
        <h2 className="text-6xl font-bold mb-6">
          Smarter Investing Starts Here
        </h2>

        <p className="text-xl text-gray-400 max-w-2xl">
          ORVIXQ is an AI-powered investment platform with advanced
          charts, stock screening, portfolio tracking, and market
          intelligence.
        </p>

        <button className="mt-10 bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl text-lg font-semibold">
          Get Started
        </button>
      </section>
    </main>
  );
}