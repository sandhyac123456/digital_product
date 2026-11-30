
import { useState } from "react";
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

    if (
      formData.phone &&
      !/^\+?[0-9]{7,15}$/.test(formData.phone)
    ) {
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
      toast.error(
        error.response?.data?.message || "Profile update failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">

      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Profile
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your administrator account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

          {/* Profile Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">

            <div className="flex flex-col items-center gap-4 sm:flex-row">

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {user?.name || "Admin"}
                </h2>

                <p className="mt-1 text-white/80">
                  {user?.email || "Admin account"}
                </p>

                <span className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                  {user?.role || "Admin"}
                </span>
              </div>

            </div>

          </div>

          {/* Profile Details */}
          <div className="p-6 md:p-8">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-900">
                Personal Information
              </h3>

              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {editing ? (
              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={user?.email || ""}
                    disabled
                    className="w-full rounded-lg border bg-gray-100 px-4 py-3 text-gray-500"
                  />

                  <p className="mt-1 text-xs text-gray-400">
                    Email address cannot be changed here.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="flex flex-wrap gap-3">

                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                  >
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
                    className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                </div>

              </form>
            ) : (

              <div className="grid gap-5 sm:grid-cols-2">

                <div className="rounded-xl bg-gray-50 p-5">
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="mt-2 font-semibold text-gray-900">
                    {user?.name || "Not available"}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="mt-2 break-all font-semibold text-gray-900">
                    {user?.email || "Not available"}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="mt-2 font-semibold text-gray-900">
                    {user?.phone || "Not added"}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <p className="text-sm text-gray-500">Account Role</p>
                  <p className="mt-2 font-semibold capitalize text-gray-900">
                    {user?.role || "Admin"}
                  </p>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminProfile;
