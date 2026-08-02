import { Mail, Building2, Briefcase } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-gray-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Contact Us
        </h2>

        <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
          We'd love to hear from you. Reach out for business inquiries,
          partnerships, collaborations, or product questions.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {/* Email */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <Mail size={52} className="text-green-400 mx-auto" />

            <h3 className="text-2xl font-bold mt-6">
              Email
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              contact@orvixq.com
            </p>

          </div>

          {/* Office */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <Building2 size={52} className="text-green-400 mx-auto" />

            <h3 className="text-2xl font-bold mt-6">
              Office
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              World Trade Center
              <br />
              Bengaluru
            </p>

          </div>

          {/* Business */}
          <div className="bg-black/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500">

            <Briefcase size={52} className="text-green-400 mx-auto" />

            <h3 className="text-2xl font-bold mt-6">
              Business
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Partnerships & Enterprise
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}