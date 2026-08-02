export default function FAQ() {
  return (
    <section
      id="faq"
      className="bg-gray-950 text-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl md:text-6xl font-bold text-center tracking-tight">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
          Find answers to common questions about ORVIXQ and our financial
          technology platform.
        </p>

        <div className="mt-16 space-y-8">

          {/* FAQ 1 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <h3 className="text-2xl font-bold">
              What is ORVIXQ?
            </h3>

            <p className="text-gray-400 mt-4 leading-8">
              ORVIXQ is a financial technology platform that provides financial
              research tools, market information, portfolio organization
              features, and digital experiences designed to help users better
              understand financial information.
            </p>
          </div>

          {/* FAQ 2 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <h3 className="text-2xl font-bold">
              Is there a free trial?
            </h3>

            <p className="text-gray-400 mt-4 leading-8">
              ORVIXQ offers multiple subscription plans for different user
              needs. Trial offers or promotional access may be introduced in
              the future.
            </p>
          </div>

          {/* FAQ 3 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <h3 className="text-2xl font-bold">
              Who is ORVIXQ designed for?
            </h3>

            <p className="text-gray-400 mt-4 leading-8">
              ORVIXQ is designed for individuals, businesses, financial
              professionals, researchers, and anyone looking to organize,
              explore, and better understand financial information.
            </p>
          </div>

          {/* FAQ 4 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <h3 className="text-2xl font-bold">
              Does ORVIXQ provide investment advice?
            </h3>

            <p className="text-gray-400 mt-4 leading-8">
              No. ORVIXQ provides financial technology, market information,
              research tools, and educational content for informational
              purposes only. Nothing on this website should be interpreted as
              investment, legal, tax, or financial advice.
            </p>
          </div>

          {/* FAQ 5 */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
            <h3 className="text-2xl font-bold">
              How can I contact ORVIXQ?
            </h3>

            <p className="text-gray-400 mt-4 leading-8">
              You can contact us through the Contact section of this website
              for business inquiries, partnerships, or general questions.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}