
import { useEffect, useState } from "react";
import {
  Pencil,
  Loader2,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import useAuthStore from "../../stores/authStore";

function MyAccount() {
  const navigate = useNavigate();
  const { slug } = useParams();

  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const logout = useAuthStore((state) => state.logout);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const homePath = slug ? `/store/${slug}` : "/";

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await logout();

      navigate(homePath, { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  const handleEdit = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setIsEditing(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }

    const cleanedPhone = phone.trim();

    if (cleanedPhone && !/^\+?[0-9]{7,15}$/.test(cleanedPhone)) {
      toast.error("Please enter a valid phone number");
      return;
    }

    try {
      setSaving(true);

      await updateProfile({
        name: name.trim(),
        phone: cleanedPhone,
      });

      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  const userName =
    user?.name || user?.fullName || user?.firstName || "Customer";

  const userEmail = user?.email || "No email available";

  const accountRoles = (user?.roles || [])
    .map((role) => role.charAt(0).toUpperCase() + role.slice(1))
    .join(", ") || "Customer";

  return (
    <div className="flex min-h-full flex-col bg-[#faf9f8]">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

        {/* Navigation Actions */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(homePath)}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
          >
            {loggingOut ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <LogOut size={16} />
            )}
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>

        {/* Header */}
        <div className="mb-5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b626b]">
            Account
          </span>

          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">
            My Account
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            Manage your profile details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="flex flex-1 flex-col rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-2xs sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#4A2530] text-xl font-bold text-white shadow-xs">
                {userName.charAt(0).toUpperCase()}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-base font-bold text-[#241b1d] sm:text-lg">
                    {userName}
                  </h2>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    Active
                  </span>
                </div>

                <p className="mt-0.5 text-sm text-zinc-500">
                  {userEmail}
                </p>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={handleEdit}
                className="inline-flex items-center gap-2 rounded-xl border border-[#e5d9d5] bg-[#f5efed] px-4 py-2.5 text-sm font-semibold text-[#4A2530] transition hover:border-[#c7aab0] hover:bg-[#ebe0dc]"
              >
                <Pencil size={14} />
                Edit Profile
              </button>
            )}
          </div>

          {/* Edit Profile */}
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  disabled={saving}
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10 disabled:bg-zinc-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Email Address
                </label>

                <input
                  type="email"
                  value={userEmail}
                  readOnly
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-100 px-4 text-sm text-zinc-500 outline-none"
                />

                <p className="mt-1 text-xs text-zinc-400">
                  Email address cannot be modified.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  disabled={saving}
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10 disabled:bg-zinc-100"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4A2530] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving && (
                    <Loader2 size={15} className="animate-spin" />
                  )}
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="rounded-xl border border-[#e5d9d5] bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-[#f6f3f1] disabled:opacity-60"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* Profile Details */
            <div className="flex flex-1 flex-col">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#241b1d]">
                    Personal Information
                  </h3>

                  <p className="mt-0.5 text-xs text-zinc-500">
                    Your personal account details
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white">

                {/* Full Name */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 transition hover:bg-[#faf9f8] sm:px-5">
                  <div>
                    <p className="text-xs font-medium text-zinc-500">
                      Full Name
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#241b1d]">
                      {userName}
                    </p>
                  </div>

                  <span className="text-xs text-zinc-400">
                    Personal
                  </span>
                </div>

                <div className="border-t border-zinc-100"></div>

                {/* Email */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 transition hover:bg-[#faf9f8] sm:px-5">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500">
                      Email Address
                    </p>

                    <p className="mt-1 break-all text-sm font-semibold text-[#241b1d]">
                      {userEmail}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    Verified
                  </span>
                </div>

                <div className="border-t border-zinc-100"></div>

                {/* Phone */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 transition hover:bg-[#faf9f8] sm:px-5">
                  <div>
                    <p className="text-xs font-medium text-zinc-500">
                      Phone Number
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#241b1d]">
                      {user?.phone || "Not added"}
                    </p>
                  </div>

                  <span className="text-xs text-zinc-400">
                    Contact
                  </span>
                </div>

                <div className="border-t border-zinc-100"></div>

                {/* Account Role */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 transition hover:bg-[#faf9f8] sm:px-5">
                  <div>
                    <p className="text-xs font-medium text-zinc-500">
                      Account Role
                    </p>

                    <p className="mt-1 text-sm font-semibold capitalize text-[#241b1d]">
                      {accountRoles}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#f5efed] px-3 py-1 text-xs font-semibold capitalize text-[#4A2530]">
                    {accountRoles}
                  </span>
                </div>
              </div>

              {/* Account Status */}
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                </div>

                <div>
                  <p className="text-sm font-semibold text-emerald-800">
                    Your account is active
                  </p>

                  <p className="mt-0.5 text-xs text-emerald-700">
                    Your account is ready to use.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyAccount;
