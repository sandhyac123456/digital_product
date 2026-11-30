
// import { useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const VerifyResetOtp = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const email = location.state?.email || "";

//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!/^\d{6}$/.test(otp)) {
//       setError("Please enter a valid 6-digit OTP.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await api.post("/auth/verify-reset-otp", {
//         email,
//         otp,
//       });

//       // OTP verified, move to reset password page
//       navigate("/reset-password", {
//         state: { email },
//       });

//     } catch (error) {
//       setError(
//         error.response?.data?.message ||
//           "OTP verification failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // If user directly opens this page without email
//   if (!email) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5">
//         <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center max-w-md w-full">
//           <h1 className="text-xl font-bold text-gray-900">
//             Verification session not found
//           </h1>

//           <p className="mt-3 text-gray-500">
//             Please request a password reset OTP first.
//           </p>

//           <Link
//             to="/forgot-password"
//             className="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-700"
//           >
//             Request OTP
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5 py-10">

//       <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100">

//         {/* Logo */}
//         <Link to="/" className="text-2xl font-bold text-gray-900">
//           Digital<span className="text-blue-600">Store</span>
//         </Link>

//         {/* Icon */}
//         <div className="mt-8 w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 text-2xl">
//           🔐
//         </div>

//         <h1 className="mt-6 text-3xl font-bold text-gray-900">
//           Verify OTP
//         </h1>

//         <p className="mt-3 text-gray-500 leading-6">
//           We've sent a 6-digit verification code to
//         </p>

//         <p className="mt-1 text-sm font-semibold text-gray-800 break-all">
//           {email}
//         </p>

//         {/* Error */}
//         {error && (
//           <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
//             {error}
//           </div>
//         )}

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="mt-8 space-y-5">

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               6-digit OTP
//             </label>

//             <input
//               type="text"
//               inputMode="numeric"
//               autoComplete="one-time-code"
//               maxLength={6}
//               value={otp}
//               onChange={(e) =>
//                 setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
//               }
//               placeholder="Enter 6-digit OTP"
//               className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-center text-xl tracking-[0.5em] outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading || otp.length !== 6}
//             className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
//           >
//             {loading ? "Verifying..." : "Verify OTP"}
//           </button>

//         </form>

//         {/* Back */}
//         <div className="mt-7 text-center">
//           <Link
//             to="/forgot-password"
//             className="text-sm font-semibold text-gray-700 hover:text-blue-600"
//           >
//             ← Request a new OTP
//           </Link>
//         </div>

//         <div className="mt-4 text-center">
//           <Link
//             to="/login"
//             className="text-sm text-gray-500 hover:text-blue-600"
//           >
//             Back to login
//           </Link>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default VerifyResetOtp;

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { KeyRound, ArrowLeft, Loader2 } from "lucide-react";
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
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <h1 className="text-xl font-bold text-zinc-950">
            Verification session not found
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Please request a password reset OTP first.
          </p>
          <Link
            to="/forgot-password"
            className="mt-6 inline-flex rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Request OTP
          </Link>
        </div>
      </div>
    );
  }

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
          <KeyRound size={20} />
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          Verify OTP
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Enter the 6-digit code sent to
        </p>
        <p className="mt-0.5 break-all text-sm font-semibold text-zinc-900">
          {email}
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
              6-digit verification code
            </label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="000000"
              className="h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-center font-mono text-xl font-bold tracking-[0.45em] text-zinc-950 placeholder-zinc-300 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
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

        <div className="mt-6 flex flex-col items-center gap-2.5 border-t border-zinc-100 pt-5 text-xs">
          <Link
            to="/forgot-password"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Request a new OTP
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-1 font-medium text-zinc-500 hover:text-zinc-900"
          >
            <ArrowLeft size={13} />
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyResetOtp;