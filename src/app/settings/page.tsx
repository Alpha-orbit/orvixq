import ProtectedRoute from "../components/ProtectedRoute";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar />

        <main className="flex-1 flex flex-col">
          <Topbar />

          <div className="p-8">

            <h1 className="text-4xl font-bold mb-8">
              Settings
            </h1>

            <div className="space-y-6 max-w-4xl">

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 transition-all duration-300">
                <h2 className="text-2xl font-bold">
                  Account
                </h2>

                <p className="text-zinc-400 mt-2">
                  Manage your account information.
                </p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 transition-all duration-300">
                <h2 className="text-2xl font-bold">
                  Security
                </h2>

                <p className="text-zinc-400 mt-2">
                  Change your password and secure your account.
                </p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 transition-all duration-300">
                <h2 className="text-2xl font-bold">
                  Notifications
                </h2>

                <p className="text-zinc-400 mt-2">
                  Control alerts and email preferences.
                </p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 hover:border-green-500 transition-all duration-300">
                <h2 className="text-2xl font-bold">
                  Appearance
                </h2>

                <p className="text-zinc-400 mt-2">
                  Customize your experience.
                </p>
              </div>

            </div>

          </div>

        </main>
      </div>
    </ProtectedRoute>
  );
}