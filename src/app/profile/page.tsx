import ProtectedRoute from "../components/ProtectedRoute";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Profile() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar />

        <main className="flex-1 flex flex-col">
          <Topbar />

          <div className="p-8">

            <h1 className="text-4xl font-bold mb-8">
              My Profile
            </h1>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 max-w-4xl">

              <div className="flex items-center gap-6 mb-10">

                <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center text-4xl font-bold text-black">
                  B
                </div>

                <div>
                  <h2 className="text-3xl font-bold">
                    Basavaraj
                  </h2>

                  <p className="text-zinc-400">
                    CEO • ORVIXQ
                  </p>
                </div>

              </div>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="text-zinc-400 text-sm">
                    Full Name
                  </label>

                  <input
                    className="mt-2 w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3"
                    value="Basavaraj"
                    readOnly
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-sm">
                    Email
                  </label>

                  <input
                    className="mt-2 w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3"
                    value="example@email.com"
                    readOnly
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-sm">
                    Membership
                  </label>

                  <input
                    className="mt-2 w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3"
                    value="Premium"
                    readOnly
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-sm">
                    Country
                  </label>

                  <input
                    className="mt-2 w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3"
                    value="India"
                    readOnly
                  />
                </div>

              </div>

              <button className="mt-8 bg-green-500 hover:bg-green-400 text-black px-8 py-3 rounded-xl font-semibold transition-all duration-300">
                Edit Profile
              </button>

            </div>

          </div>

        </main>

      </div>
    </ProtectedRoute>
  );
}