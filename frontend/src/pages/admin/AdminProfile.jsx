import { useState } from "react";
import { Pencil, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import useAuthStore from "../../stores/authStore";

function AdminProfile() {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }

    if (formData.phone && !/^\+?[0-9]{7,15}$/.test(formData.phone)) {
      toast.error("Enter a valid phone number");
      return;
    }

    try {
      setLoading(true);

      await updateProfile({
        name: formData.name.trim(),
        phone: formData.phone,
      });

      toast.success("Profile updated successfully");
      setEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">
          Admin Profile
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Manage your administrator account details.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
        {/* Profile Header */}
        <div className="border-b border-[#351923] bg-[#4A2530] p-6 text-white sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-bold tracking-tight">
                  {user?.name || "Admin"}
                </h2>
                <span className="rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white/90">
                  {user?.role || "Admin"}
                </span>
              </div>
              <p className="mt-1 break-all text-xs text-white/75">
                {user?.email || "Admin account"}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Body */}
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-base font-bold text-[#241b1d]">
              Personal Information
            </h3>

            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#e5d9d5] bg-[#f5efed] px-3.5 text-xs font-semibold text-[#4A2530] transition hover:bg-[#ebe0dc]"
              >
                <Pencil size={13} />
                Edit Profile
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="h-11 w-full cursor-not-allowed rounded-xl border border-zinc-200 bg-zinc-100 px-4 text-sm text-zinc-500"
                />
                <p className="mt-1 text-xs text-zinc-400">
                  Email address cannot be modified here.
                </p>
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+91 9876543210"
                />
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#4A2530] px-5 text-xs font-semibold text-white transition hover:bg-[#351923] disabled:opacity-50"
                >
                  {loading && <Loader2 size={14} className="animate-spin" />}
                  {loading ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFormData({
                      name: user?.name || "",
                      phone: user?.phone || "",
                    });
                    setEditing(false);
                  }}
                  className="h-10 rounded-xl border border-[#e5d9d5] bg-white px-4 text-xs font-semibold text-zinc-700 transition hover:bg-[#f6f3f1]"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-200/80 bg-[#faf9f8] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Full Name
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#241b1d]">
                  {user?.name || "Not available"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/80 bg-[#faf9f8] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Email Address
                </p>
                <p className="mt-1.5 break-all text-sm font-semibold text-[#241b1d]">
                  {user?.email || "Not available"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/80 bg-[#faf9f8] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Phone Number
                </p>
                <p className="mt-1.5 font-mono text-sm font-semibold text-[#241b1d]">
                  {user?.phone || "Not added"}
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/80 bg-[#faf9f8] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Account Role
                </p>
                <p className="mt-1.5 text-sm font-semibold capitalize text-[#241b1d]">
                  {user?.role || "Admin"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;