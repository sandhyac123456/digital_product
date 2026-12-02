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
    <div className="flex min-h-screen flex-col bg-[#faf9f8] text-[#241b1d]">
      {/* Top Brand Bar */}
      <header className="shrink-0 px-6 pt-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-baseline gap-0.5 text-xl font-extrabold tracking-tight text-[#241b1d]"
        >
          <span>digitalstore</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#4A2530]" />
        </Link>
      </header>

      {/* Centered Card */}
      <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-8">
          <h1 className="text-center text-2xl font-bold tracking-tight text-[#241b1d]">
            Forgot password?
          </h1>
          <p className="mt-1 text-center text-xs leading-relaxed text-zinc-500">
            Enter your registered email address and we&apos;ll send a 6-digit OTP
            to reset your password.
          </p>

          {error && (
            <div className="mt-3 w-full rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-3 w-full rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center text-xs font-medium text-emerald-700">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 w-full space-y-3.5">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold text-zinc-700"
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
                className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-3.5 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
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
              className="font-semibold text-[#4A2530] underline underline-offset-4 hover:text-[#351923]"
            >
              Back to login
            </Link>
            <p className="text-zinc-500">
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-[#4A2530] underline underline-offset-4 hover:text-[#351923]"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ForgotPassword;