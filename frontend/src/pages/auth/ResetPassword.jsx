import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import api from "../../services/api";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/reset-password", {
        email,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword,
      });

      setSuccess("Password reset successfully!");

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Password reset failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Prevent direct access without verified OTP flow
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
            Reset session not found
          </h1>
          <p className="mt-1.5 text-xs text-zinc-500">
            Please verify your OTP before resetting your password.
          </p>
          <Link
            to="/forgot-password"
            className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25]"
          >
            Forgot password?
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
          Reset your password
        </h1>
        <p className="mt-1 max-w-full truncate text-center text-xs text-zinc-500">
          New password for{" "}
          <span className="font-semibold text-zinc-900">{email}</span>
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

        <form onSubmit={handleSubmit} className="mt-4 w-full space-y-3">
          <div>
            <label
              htmlFor="newPassword"
              className="mb-1 block text-xs font-semibold text-zinc-800"
            >
              New password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="newPassword"
                type={showPassword ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Create new password (min 8 chars)"
                minLength={8}
                autoComplete="new-password"
                required
                className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] pl-3.5 pr-10 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 transition hover:text-zinc-800"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-xs font-semibold text-zinc-800"
            >
              Confirm password <span className="text-red-500">*</span>
            </label>
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
              minLength={8}
              autoComplete="new-password"
              required
              className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Resetting password...
              </>
            ) : (
              "Reset password"
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-xs">
          <Link
            to="/login"
            className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
          >
            Back to login
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ResetPassword;