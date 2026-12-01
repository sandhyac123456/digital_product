// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import api from "../../services/api";

// const Register = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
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
//     e.preventDefault();
//     setError("");

//     try {
//       setLoading(true);

//       const response = await api.post("/auth/register", formData);

//       console.log("Registration successful:", response.data);

//       alert("Account created successfully!");

//       navigate("/login");
//     } catch (error) {
//       console.error("Registration error:", error);

//       setError(
//         error.response?.data?.message ||
//           "Registration failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex h-screen flex-col overflow-hidden bg-white text-zinc-900">
//       {/* Top Brand Bar */}
//       <header className="shrink-0 px-6 pt-3.5 sm:px-8">
//         <Link
//           to="/"
//           className="inline-flex items-baseline gap-0.5 text-xl font-extrabold tracking-tight text-zinc-900"
//         >
//           <span>digitalstore</span>
//           <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
//         </Link>
//       </header>

//       {/* Centered Auth Form */}
//       <main className="mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center px-5 pb-3">
//         <h1 className="text-center text-2xl font-bold tracking-tight text-zinc-950">
//           Create your account
//         </h1>
//         <p className="mt-1 text-center text-xs text-zinc-500">
//           Fill in your details below to get started.
//         </p>

//         {error && (
//           <div className="mt-3 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="mt-5 w-full space-y-3">
//           <div>
//             <label
//               htmlFor="name"
//               className="mb-1 block text-xs font-semibold text-zinc-800"
//             >
//               Full name <span className="text-red-500">*</span>
//             </label>
//             <input
//               id="name"
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               placeholder="Enter your full name"
//               autoComplete="name"
//               required
//               className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="email"
//               className="mb-1 block text-xs font-semibold text-zinc-800"
//             >
//               Email address <span className="text-red-500">*</span>
//             </label>
//             <input
//               id="email"
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="you@example.com"
//               autoComplete="email"
//               required
//               className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="password"
//               className="mb-1 block text-xs font-semibold text-zinc-800"
//             >
//               Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Create a password (min 8 chars)"
//                 minLength={8}
//                 autoComplete="new-password"
//                 required
//                 className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] pl-3.5 pr-10 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword((prev) => !prev)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//                 className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 transition hover:text-zinc-800"
//               >
//                 {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//               </button>
//             </div>
//             <p className="mt-1 text-[11px] text-zinc-400">
//               Must be at least 8 characters long.
//             </p>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {loading ? (
//               <>
//                 <Loader2 size={16} className="animate-spin" />
//                 Creating account...
//               </>
//             ) : (
//               "Create account"
//             )}
//           </button>
//         </form>

//         <p className="mt-5 text-center text-xs text-zinc-500">
//           Already have an account?{" "}
//           <Link
//             to="/login"
//             className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
//           >
//             Sign in
//           </Link>
//         </p>
//       </main>
//     </div>
//   );
// };

// export default Register;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import api from "../../services/api";

const Register = () => {
  const navigate = useNavigate();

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

      navigate("/login");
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

      {/* Centered Auth Form */}
      <main className="mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center px-5 pb-3">
        <h1 className="text-center text-2xl font-bold tracking-tight text-zinc-950">
          Create your account
        </h1>

        <p className="mt-1 text-center text-xs text-zinc-500">
          Fill in your details below to get started.
        </p>

        {error && (
          <div className="mt-3 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 w-full space-y-3">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-xs font-semibold text-zinc-800"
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
              className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
            />
          </div>

          {/* Email */}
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
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="h-10 w-full rounded-md border border-transparent bg-[#EBF1FC] px-3.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-zinc-400 focus:bg-[#E3ECFB]"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-xs font-semibold text-zinc-800"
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

            <p className="mt-1 text-[11px] text-zinc-400">
              Must be at least 8 characters long.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#4A2530] px-5 text-sm font-semibold text-white transition hover:bg-[#3A1C25] disabled:cursor-not-allowed disabled:opacity-60"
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
            className="font-semibold text-zinc-800 underline underline-offset-4 hover:text-zinc-950"
          >
            Sign in
          </Link>
        </p>
      </main>
    </div>
  );
};

export default Register;
