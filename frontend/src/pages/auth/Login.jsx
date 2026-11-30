
// import { useState } from "react";
// import { Link, useNavigate,useLocation  } from "react-router-dom";
// import api from "../../services/api";
// import useAuthStore from "../../stores/authStore";
// import { toast } from "react-toastify";

// const Login = () => {
//   const navigate = useNavigate();
// const location = useLocation();

// const redirectTo = location.state?.from?.pathname || "/";
//   // Zustand AuthStore
//   const setUser = useAuthStore((state) => state.setUser);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setError("");

//   try {
//     setLoading(true);

//     const response = await api.post("/auth/login", formData);

//     // Store user in Zustand
//     setUser(response.data.user);

//     toast.success("Login successful! 🎉");

//     // Role-based redirection
//     const user = response.data.user;

//     const defaultRedirect =
//       user.role === "admin" ? "/admin/dashboard" : "/";

//     const destination = location.state?.from?.pathname || defaultRedirect;

//     navigate(destination, { replace: true });

//   } catch (error) {
//     console.error("Login error:", error);

//     const errorMessage =
//       error.response?.data?.message || "Login failed. Please try again.";

//     setError(errorMessage);
//     toast.error(errorMessage);

//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">

//       {/* LEFT SECTION */}
//       <div className="hidden lg:flex flex-col justify-between bg-gray-950 text-white p-12 xl:p-16">

//         <div>
//           <Link to="/" className="text-2xl font-bold tracking-wide">
//             Digital<span className="text-blue-500">Store</span>
//           </Link>
//         </div>

//         <div className="max-w-lg">
//           <h1 className="text-5xl font-bold leading-tight">
//             Welcome back.
//             <br />
//             Great things await.
//           </h1>

//           <p className="mt-6 text-gray-400 text-lg leading-8">
//             Sign in to access your account, explore your digital products,
//             and continue where you left off.
//           </p>

//           <div className="mt-10 space-y-5">

//             <div className="flex items-center gap-4">
//               <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
//                 ✓
//               </div>
//               <p className="text-gray-300">
//                 Access your purchased products
//               </p>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
//                 ✓
//               </div>
//               <p className="text-gray-300">
//                 Secure account authentication
//               </p>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
//                 ✓
//               </div>
//               <p className="text-gray-300">
//                 A seamless shopping experience
//               </p>
//             </div>

//           </div>
//         </div>

//         <p className="text-sm text-gray-500">
//           © 2026 DigitalStore. All rights reserved.
//         </p>
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="flex items-center justify-center px-5 py-12 sm:px-10">

//         <div className="w-full max-w-md">

//           {/* Mobile Logo */}
//           <div className="mb-10 lg:hidden">
//             <Link to="/" className="text-2xl font-bold text-gray-900">
//               Digital<span className="text-blue-600">Store</span>
//             </Link>
//           </div>

//           <div className="mb-8">
//             <h2 className="text-3xl font-bold text-gray-900">
//               Sign in to your account
//             </h2>

//             <p className="mt-3 text-gray-500">
//               Enter your credentials to access your account.
//             </p>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
//               {error}
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-5">

//             {/* Email */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email address
//               </label>

//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="you@example.com"
//                 autoComplete="email"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//                 required
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <label className="block text-sm font-medium text-gray-700">
//                   Password
//                 </label>
//               </div>

//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   placeholder="Enter your password"
//                   autoComplete="current-password"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-3.5 pr-20 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//                   required
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((prev) => !prev)}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-500 hover:text-gray-900"
//                 >
//                   {showPassword ? "Hide" : "Show"}
//                 </button>
//               </div>

//               {/* Forgot Password */}
//               <div className="flex justify-end mb-2 mt-2">
//                 <Link
//                   to="/forgot-password"
//                   className="text-sm font-medium text-blue-600 hover:text-blue-700"
//                 >
//                   Forgot password?
//                 </Link>
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading ? "Signing in..." : "Sign in"}
//             </button>

//           </form>

//           {/* Register Link */}
//           <p className="mt-7 text-center text-sm text-gray-600">
//             Don't have an account?{" "}
//             <Link
//               to="/register"
//               className="font-semibold text-blue-600 hover:text-blue-700"
//             >
//               Create account
//             </Link>
//           </p>

//           <p className="mt-8 text-center text-xs text-gray-400">
//             Your account is protected with secure authentication.
//           </p>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Check, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import api from "../../services/api";
import useAuthStore from "../../stores/authStore";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const setUser = useAuthStore((state) => state.setUser);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await api.post("/auth/login", formData);

      // Store user in Zustand
      setUser(response.data.user);

      toast.success("Login successful!");

      // Role-based redirection
      const user = response.data.user;

      const defaultRedirect =
        user.role === "admin" ? "/admin/dashboard" : "/";

      const destination =
        location.state?.from?.pathname || defaultRedirect;

      navigate(destination, { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      const errorMessage =
        error.response?.data?.message ||
        "Login failed. Please try again.";

      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#FAFAFA] lg:grid-cols-12">
      {/* Left Brand Panel */}
      <div className="hidden flex-col justify-between border-r border-zinc-800 bg-zinc-950 p-10 text-white lg:col-span-5 lg:flex xl:p-14">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-bold text-zinc-950">
              D
            </span>
            <span className="text-lg font-bold tracking-tight">
              DigitalStore
            </span>
          </Link>
        </div>

        <div className="max-w-md">
          <span className="inline-block rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-indigo-400">
            Account Portal
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight xl:text-4xl">
            Welcome back to your digital workspace.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400 xl:text-base">
            Sign in to access your purchased files, track orders, and manage
            your account securely.
          </p>

          <ul className="mt-8 space-y-3.5 text-sm text-zinc-300">
            <li className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-400">
                <Check size={13} />
              </span>
              <span>Instant access to purchased digital products</span>
            </li>

            <li className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-400">
                <Check size={13} />
              </span>
              <span>Session &amp; role-protected account access</span>
            </li>

            <li className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-400">
                <Check size={13} />
              </span>
              <span>Per-user cart and order history sync</span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} DigitalStore. All rights reserved.
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="flex items-center justify-center px-4 py-10 sm:px-8 lg:col-span-7">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-9">
          {/* Mobile Header */}
          <div className="mb-6 lg:hidden">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-xs font-bold text-white">
                D
              </span>
              <span className="text-base font-bold text-zinc-950">
                DigitalStore
              </span>
            </Link>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Sign in
            </h2>
            <p className="mt-1.5 text-sm text-zinc-500">
              Enter your email and password to continue.
            </p>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                required
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 pl-4 pr-11 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 transition hover:text-zinc-700"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 border-t border-zinc-100 pt-5 text-center text-sm text-zinc-600">
            New to DigitalStore?{" "}
            <Link
              to="/register"
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;