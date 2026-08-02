export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-green-400 text-center">
          Reset Password
        </h1>

        <p className="text-center text-gray-400 mt-3">
          Enter your email to receive a reset link.
        </p>

        <form className="mt-8 space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 outline-none"
          />

          <button className="w-full bg-green-500 text-black py-3 rounded-xl font-semibold">
            Send Reset Link
          </button>

        </form>

      </div>
    </div>
  );
}