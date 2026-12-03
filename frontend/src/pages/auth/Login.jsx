import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import api from "../../services/api";
import useAuthStore from "../../stores/authStore";
import { toast } from "react-toastify";

const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.22v3.1C3.2 21.31 7.27 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.22A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.22 5.38l4.06-3.1z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.27 0 3.2 2.69 1.22 6.62l4.06 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
    />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const setUser = useAuthStore((state) => state.setUser);
  const googleButtonRef = useRef(null);

  const [formData, setFormData] = useState({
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


const completeAuthRedirect = (user) => {
  console.log("LOGIN USER:", user);
  console.log("LOGIN LOCATION STATE:", location.state);

  // Save logged-in user in Zustand
  setUser(user);

  const from = location.state?.from;

  const redirectPath =
    typeof from === "string"
      ? from
      : from?.pathname
        ? `${from.pathname}${from.search || ""}${from.hash || ""}`
        : null;
console.log("REDIRECT PATH:", redirectPath);
  // Redirect to the requested page if available
  if (redirectPath) {
    navigate(redirectPath, { replace: true });
  } else {
    navigate("/", { replace: true });
  }
  console.log("Navigating to checkout:", redirectPath);
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

     const payload = {
  email: formData.email.trim().toLowerCase(),
  password: formData.password,
};

const response = await api.post("/auth/login", payload);

      toast.success("Login successful!");
      completeAuthRedirect(response.data.user);
    } catch (error) {
      console.error("Login error:", error);

      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async (response) => {
    try {
      setLoading(true);
      setError("");

      const result = await api.post("/auth/google/login", {
        token: response.credential,
      });

      toast.success("Google login successful!");
      completeAuthRedirect(result.data.user);
    } catch (error) {
      console.error("Google login error:", error);

      const errorMessage =
        error.response?.data?.message ||
        "Google login failed. Please try again.";

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!window.google || !googleButtonRef.current) return;

    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: handleGoogleLogin,
    });

    window.google.accounts.id.renderButton(googleButtonRef.current, {
      theme: "outline",
      size: "large",
      width: 360,
      text: "continue_with",
      shape: "rectangular",
    });
  }, []);

  const triggerGooglePopup = () => {
    const gsiButton = googleButtonRef.current?.querySelector(
      'div[role="button"]'
    );
    if (gsiButton) {
      gsiButton.click();
    } else if (window.google?.accounts?.id) {
      window.google.accounts.id.prompt();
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

      {/* Centered Auth Card */}
      <main className="mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs sm:p-8">
          {/* Heading */}
          <h1 className="text-center text-2xl font-bold tracking-tight text-[#241b1d]">
            Sign in to your account
          </h1>

          {error && (
            <div className="mt-3 w-full rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {/* Continue with Google Button + Hidden GIS Trigger */}
          <div className="mt-5 w-full">
            <button
              type="button"
              onClick={triggerGooglePopup}
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[#e5d9d5] bg-white px-4 text-sm font-medium text-[#241b1d] transition hover:border-[#c7aab0] hover:bg-[#f6f3f1] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <GoogleMark />
              <span>Continue with Google</span>
            </button>

            <div
              ref={googleButtonRef}
              className="pointer-events-none h-0 overflow-hidden opacity-0"
              aria-hidden="true"
            />
          </div>

          {/* Divider */}
          <div className="my-4 flex w-full items-center gap-3">
            <div className="h-px flex-1 bg-zinc-200" />
            <span className="text-xs text-zinc-400">Or with email</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-3.5">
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
                  placeholder="••••••••••••"
                  autoComplete="current-password"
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

              <div className="mt-1.5 flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-[#8b626b] underline underline-offset-4 hover:text-[#4A2530]"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Sign up prompt */}
          <p className="mt-5 text-center text-xs text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              state={{ from: location.state?.from }}
              className="font-semibold text-[#4A2530] underline underline-offset-4 hover:text-[#351923]"
            >
              Sign up
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;