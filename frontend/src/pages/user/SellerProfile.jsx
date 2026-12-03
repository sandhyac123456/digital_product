
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import useAuthStore from "../../stores/authStore";

function SellerProfile() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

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
      toast.success("Seller profile updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  const userName = user?.name || user?.fullName || "Seller";
  const userEmail = user?.email || "No email available";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">

        {/* Back to Home */}
        <button
          onClick={() => navigate("/")}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>

        {/* Page Heading */}
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Seller Account
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-900">
            Seller Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your seller account information.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          {/* Profile Header */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
                {userName.charAt(0).toUpperCase()}
              </div>

              <div>
                <h2 className="font-bold text-gray-900">{userName}</h2>
                <p className="text-sm text-gray-500">{userEmail}</p>

                <span className="mt-1 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Seller
                </span>
              </div>
            </div>

            {!isEditing && (
              <button
                onClick={() => {
                  setName(user?.name || "");
                  setPhone(user?.phone || "");
                  setIsEditing(true);
                }}
                className="flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
              >
                <Pencil size={15} />
                Edit Profile
              </button>
            )}
          </div>

          {/* Edit Profile Form */}
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={saving}
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  value={userEmail}
                  readOnly
                  className="w-full rounded-lg border bg-gray-100 px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={saving}
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {saving && (
                    <Loader2 size={16} className="animate-spin" />
                  )}

                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setName(user?.name || "");
                    setPhone(user?.phone || "");
                    setIsEditing(false);
                  }}
                  disabled={saving}
                  className="rounded-lg border px-5 py-2.5"
                >
                  Cancel
                </button>
              </div>

            </form>
          ) : (

            /* Profile Details */
            <div className="space-y-5">
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {userName}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {userEmail}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {user?.phone || "Not added"}
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default SellerProfile;
