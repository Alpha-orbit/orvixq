export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-10 px-6 border-t border-gray-800">

      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-10">

        {/* Company */}
        <div>
          <h2 className="text-3xl font-bold text-green-400">
            ORVIXQ
          </h2>

          <p className="text-gray-400 mt-5 leading-7">
            Financial technology platform providing market information, research tools, portfolio organization, and digital financial experiences.
            
          </p>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Products</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Stock Screener</li>
            <li>Portfolio Tracker</li>
            <li>AI Insights</li>
            <li>Market News</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Company</h3>

          <ul className="space-y-3 text-gray-400">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Resources</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Help Center</li>
            <li>Documentation</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-5">Connect</h3>

          <ul className="space-y-3 text-gray-400">
            <li>Email</li>
            <li>LinkedIn</li>
            <li>GitHub</li>
            <li>X (Twitter)</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-16 pt-8">

  <p className="text-xs text-gray-500 max-w-4xl mx-auto text-center leading-6">
    Disclaimer: ORVIXQ provides financial technology, research tools, market information,
    portfolio organization features, and educational content for informational purposes only.
    Nothing on this website should be interpreted as investment, legal, tax, or financial advice.
    Users should conduct their own research and consult qualified professionals before making
    financial decisions.
  </p>

  <p className="text-center text-gray-500 mt-6">
    © 2026 ORVIXQ. All rights reserved.
  </p>

</div>

    </footer>
  );
}
