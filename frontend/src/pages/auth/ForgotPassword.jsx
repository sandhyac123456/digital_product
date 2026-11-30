import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import api from "../../services/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);

      await api.post("/auth/forgot-password", {
        email: email.trim().toLowerCase(),
      });

      setSuccess("OTP sent successfully to your email.");

      // OTP page par email pass karenge
      navigate("/verify-reset-otp", {
        state: { email: email.trim().toLowerCase() },
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white text-zinc-900">
      {/* Top Brand Bar */}
      <header className="shrink-0 px-6 pt-3.5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-baseline gap-0.5 text-xl font-extrabold tracking-tight text-zinc-900"
        >
          <span>digitalstore</span>
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
        </Link>
      </header>

      {/* Centered Card */}
      <main className="mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center px-5 pb-3">
        <h1 className="text-center text-2xl font-bold tracking-tight text-zinc-950">
          Forgot password?
        </h1>
        <p className="mt-1 text-center text-xs leading-relaxed text-zinc-500">
          Enter your registered email address and we&apos;ll send a 6-digit OTP
          to reset your password.
        </p>

        {error && (
          <div className="mt-3 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-3 w-full rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-center text-xs font-medium text-emerald-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 w-full space-y-3.5">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-semibold text-zinc-800"
            >
              Email address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending OTP...
              </>
            ) : (
              "Send OTP"
            )}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 text-xs">
          <Link
            to="/login"
            className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
          >
            Back to login
          </Link>
          <p className="text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
            >
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;