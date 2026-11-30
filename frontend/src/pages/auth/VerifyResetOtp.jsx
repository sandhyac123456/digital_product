import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import api from "../../services/api";

const VerifyResetOtp = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/verify-reset-otp", {
        email,
        otp,
      });

      // OTP verified, move to reset password page
      navigate("/reset-password", {
        state: { email },
      });
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "OTP verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // If user directly opens this page without email
  if (!email) {
    return (
      <div className="flex h-screen flex-col overflow-hidden bg-white text-zinc-900">
        <header className="shrink-0 px-6 pt-3.5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-baseline gap-0.5 text-xl font-extrabold tracking-tight text-zinc-900"
          >
            <span>digitalstore</span>
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
          </Link>
        </header>

        <main className="mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center px-5 pb-3 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
            Verification session not found
          </h1>
          <p className="mt-1.5 text-xs text-zinc-500">
            Please request a password reset OTP first.
          </p>
          <Link
            to="/forgot-password"
            className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25]"
          >
            Request OTP
          </Link>
        </main>
      </div>
    );
  }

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
          Verify OTP
        </h1>
        <p className="mt-1 text-center text-xs text-zinc-500">
          Enter the 6-digit verification code sent to
        </p>
        <p className="mt-0.5 max-w-full truncate text-center text-xs font-semibold text-zinc-900">
          {email}
        </p>

        {error && (
          <div className="mt-3 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 w-full space-y-3.5">
          <div>
            <label
              htmlFor="otp"
              className="mb-1 block text-xs font-semibold text-zinc-800"
            >
              6-digit OTP <span className="text-red-500">*</span>
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              required
              className="h-11 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-center font-mono text-lg font-bold tracking-[0.45em] text-zinc-950 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
            />
          </div>

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify OTP"
            )}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 text-xs">
          <Link
            to="/forgot-password"
            className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
          >
            Request a new OTP
          </Link>
          <Link
            to="/login"
            className="font-medium text-zinc-500 underline underline-offset-4 hover:text-zinc-900"
          >
            Back to login
          </Link>
        </div>
      </main>
    </div>
  );
};

export default VerifyResetOtp;