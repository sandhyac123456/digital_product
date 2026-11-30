
// import { useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import api from "../../services/api";

// const ResetPassword = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const email = location.state?.email || "";

//   const [formData, setFormData] = useState({
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (formData.newPassword.length < 8) {
//       setError("Password must be at least 8 characters long.");
//       return;
//     }

//     if (formData.newPassword !== formData.confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await api.post("/auth/reset-password", {
//         email,
//         newPassword: formData.newPassword,
//         confirmPassword: formData.confirmPassword,
//       });

//       setSuccess("Password reset successfully!");

//       setTimeout(() => {
//         navigate("/login", { replace: true });
//       }, 1500);

//     } catch (error) {
//       setError(
//         error.response?.data?.message ||
//           "Password reset failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Prevent direct access without verified OTP flow
//   if (!email) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5">
//         <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center max-w-md w-full">
//           <h1 className="text-xl font-bold text-gray-900">
//             Reset session not found
//           </h1>

//           <p className="mt-3 text-gray-500">
//             Please verify your OTP before resetting your password.
//           </p>

//           <Link
//             to="/forgot-password"
//             className="inline-block mt-6 text-blue-600 font-semibold hover:text-blue-700"
//           >
//             Forgot password?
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
//           🔒
//         </div>

//         <h1 className="mt-6 text-3xl font-bold text-gray-900">
//           Reset your password
//         </h1>

//         <p className="mt-3 text-gray-500 leading-6">
//           Create a new secure password for your account.
//         </p>

//         <p className="mt-2 text-sm font-medium text-gray-700 break-all">
//           {email}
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

//         <form onSubmit={handleSubmit} className="mt-8 space-y-5">

//           {/* New Password */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               New password
//             </label>

//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="newPassword"
//                 value={formData.newPassword}
//                 onChange={handleChange}
//                 placeholder="Create new password"
//                 minLength={8}
//                 autoComplete="new-password"
//                 className="w-full rounded-xl border border-gray-300 px-4 py-3.5 pr-20 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//                 required
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-500 hover:text-gray-900"
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Confirm password
//             </label>

//             <input
//               type={showPassword ? "text" : "password"}
//               name="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               placeholder="Confirm new password"
//               minLength={8}
//               autoComplete="new-password"
//               className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
//               required
//             />
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
//           >
//             {loading ? "Resetting password..." : "Reset password"}
//           </button>

//         </form>

//         {/* Login */}
//         <div className="mt-7 text-center">
//           <Link
//             to="/login"
//             className="text-sm font-semibold text-gray-700 hover:text-blue-600"
//           >
//             ← Back to login
//           </Link>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ResetPassword;

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff, ArrowLeft, Loader2 } from "lucide-react";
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
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 text-center">
          <h1 className="text-xl font-bold text-zinc-950">
            Reset session not found
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Please verify your OTP before resetting your password.
          </p>
          <Link
            to="/forgot-password"
            className="mt-6 inline-flex rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Forgot password?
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
          <Lock size={20} />
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          Reset password
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Set a new password for{" "}
          <span className="break-all font-semibold text-zinc-900">
            {email}
          </span>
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
              New password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="At least 8 characters"
                minLength={8}
                autoComplete="new-password"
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

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
              Confirm password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter new password"
              minLength={8}
              autoComplete="new-password"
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
                Resetting password...
              </>
            ) : (
              "Reset password"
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

export default ResetPassword;