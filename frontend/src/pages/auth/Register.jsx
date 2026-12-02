
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import api from "../../services/api";

const Register = () => {
  const navigate = useNavigate();
const location = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    };

    // Frontend validation
    if (!payload.name || !payload.email || !payload.password) {
      setError("All fields are required.");
      return;
    }

    if (payload.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", payload);

      console.log("Registration successful:", response.data);

      alert("Account created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      navigate("/login", {
  state: {
    from: location.state?.from || "/",
  },
});
    } catch (error) {
      console.error("Registration error:", error);

      setError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Registration failed. Please try again."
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

      {/* Centered Auth Form */}
      <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-8">
          <h1 className="text-center text-2xl font-bold tracking-tight text-[#241b1d]">
            Create your account
          </h1>

          <p className="mt-1 text-center text-xs text-zinc-500">
            Fill in your details below to get started.
          </p>

          {error && (
            <div className="mt-3 w-full rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 w-full space-y-3.5">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-semibold text-zinc-700"
              >
                Full name <span className="text-red-500">*</span>
              </label>

              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-3.5 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              />
            </div>

            {/* Email */}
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
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-3.5 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-semibold text-zinc-700"
              >
                Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password (min 8 chars)"
                  minLength={8}
                  autoComplete="new-password"
                  required
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] pl-3.5 pr-10 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 transition hover:text-[#4A2530]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              <p className="mt-1 text-[11px] text-zinc-400">
                Must be at least 8 characters long.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </form>

          {/* Login */}
          <p className="mt-5 text-center text-xs text-zinc-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#4A2530] underline underline-offset-4 hover:text-[#351923]"
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;
