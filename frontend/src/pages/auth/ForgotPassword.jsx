
// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const ForgotPassword = () => {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     try {
//       setLoading(true);

//       await api.post("/auth/forgot-password", {
//         email: email.trim().toLowerCase(),
//       });

//       setSuccess("OTP sent successfully to your email.");

//       // OTP page par email pass karenge
//       navigate("/verify-reset-otp", {
//         state: { email: email.trim().toLowerCase() },
//       });

//     } catch (error) {
//       setError(
//         error.response?.data?.message ||
//           "Unable to send OTP. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5 py-10">

//       <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100">

//         {/* Logo */}
//         <Link to="/" className="text-2xl font-bold text-gray-900">
//           Digital<span className="text-blue-600">Store</span>
//         </Link>

//         {/* Icon */}
//         <div className="mt-8 w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 text-2xl">
//           ✉
//         </div>

//         <h1 className="mt-6 text-3xl font-bold text-gray-900">
//           Forgot password?
//         </h1>

//         <p className="mt-3 text-gray-500 leading-6">
//           Don't worry! Enter your registered email address and
//           we'll send you a verification OTP to reset your password.
//         </p>

//         {/* Error */}
//         {error && (
//           <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
//             {error}
//           </div>
//         )}

//         {/* Success */}
//         {success && (
//           <div className="mt-5 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
//             {success}
//           </div>
//         )}

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="mt-8 space-y-5">

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Email address
//             </label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your registered email"
//               autoComplete="email"
//               className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
//           >
//             {loading ? "Sending OTP..." : "Send OTP"}
//           </button>

//         </form>

//         {/* Login Link */}
//         <div className="mt-7 text-center">
//           <Link
//             to="/login"
//             className="text-sm font-semibold text-gray-700 hover:text-blue-600"
//           >
//             ← Back to login
//           </Link>
//         </div>

//         <p className="mt-8 text-center text-sm text-gray-500">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="font-semibold text-blue-600 hover:text-blue-700"
//           >
//             Sign up
//           </Link>
//         </p>

//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, Loader2 } from "lucide-react";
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
    <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-9">
        <Link to="/" className="inline-flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-xs font-bold text-white">
            D
          </span>
          <span className="text-base font-bold text-zinc-950">
            DigitalStore
          </span>
        </Link>

        <div className="mt-7 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Mail size={20} />
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          Forgot password?
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-zinc-500">
          Enter your registered email address and we will send a 6-digit OTP to
          reset your password.
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm font-medium text-emerald-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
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

        <div className="mt-6 border-t border-zinc-100 pt-5 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
          >
            <ArrowLeft size={15} />
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;