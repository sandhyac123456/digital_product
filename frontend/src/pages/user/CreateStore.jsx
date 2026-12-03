
import React, { useState } from "react";
import { Store, ArrowLeft, Loader2 } from "lucide-react";
import { createStore } from "../../services/storeService";
import useAuthStore from "../../stores/authStore";
import { useNavigate } from "react-router-dom";

const CreateStore = ({ onBack, onStoreCreated }) => {
  const navigate = useNavigate();
  const refreshUser = useAuthStore((state) => state.refreshUser);

  const [formData, setFormData] = useState({
    storeName: "",
    description: "",
    contactEmail: "",
    contactPhone: "",
  });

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

    if (formData.storeName.trim().length < 3) {
      setError("Store name must be at least 3 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // 1. Create Store
      const response = await createStore({
        ...formData,
        storeName: formData.storeName.trim(),
      });

      console.log("Store created successfully:", response);

      // 2. Refresh logged-in user data and roles
      await refreshUser();

      // 3. Refresh seller dashboard store details
      if (onStoreCreated) {
        await onStoreCreated();
      }

      alert(
        "Store created successfully! You are now a seller. Your store is waiting for admin approval."
      );

      // 4. Return to dashboard
    if (onBack) {
  onBack();
} else {
  navigate("/seller/dashboard", { replace: true });
}

    } catch (err) {
      console.error("Create Store Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to create store. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full h-11 px-4 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 outline-none focus:border-pink-500";

  const labelClass =
    "block text-xs font-semibold uppercase tracking-wide text-zinc-700 mb-2";

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      <button
        type="button"
       onClick={() => {
  if (onBack) {
    onBack();
  } else {
    window.history.back();
  }
}}
        disabled={loading}
        className="flex items-center gap-2 text-gray-400 hover:text-white text-sm disabled:opacity-50"
      >
        <ArrowLeft size={17} />
        Back to Dashboard
      </button>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Create Your Store
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Set up your online store and start selling digital products.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-7"
      >
        <div className="flex items-center gap-3 mb-7">

          <div className="w-11 h-11 rounded-xl bg-pink-100 flex items-center justify-center">
            <Store className="text-pink-600" size={22} />
          </div>

          <div>
            <h2 className="font-bold text-zinc-950">
              Store Information
            </h2>

            <p className="text-xs text-zinc-500">
              Enter your store details below.
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className={labelClass}>Store Name *</label>

            <input
              name="storeName"
              value={formData.storeName}
              onChange={handleChange}
              required
              minLength={3}
              className={inputClass}
              placeholder="Enter store name"
            />
          </div>

          <div>
            <label className={labelClass}>Contact Email</label>

            <input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              className={inputClass}
              placeholder="support@example.com"
            />
          </div>

          <div>
            <label className={labelClass}>Contact Phone</label>

            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              className={inputClass}
              placeholder="+91 9876543210"
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>
              Store Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900 outline-none focus:border-pink-500"
              placeholder="Describe your store..."
            />
          </div>

        </div>

        {error && (
          <div className="mt-5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3 mt-7 pt-5 border-t border-zinc-100">

          <button
            type="button"
            onClick={() => {
  if (onBack) {
    onBack();
  } else {
    window.history.back();
  }
}}
            disabled={loading}
            className="h-11 px-5 rounded-xl border border-zinc-300 text-zinc-700 text-sm font-semibold disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="h-11 px-6 rounded-xl bg-zinc-950 text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-60"
          >
            {loading && (
              <Loader2 size={16} className="animate-spin" />
            )}

            {loading ? "Creating..." : "Create Store"}
          </button>

        </div>
      </form>
    </div>
  );
};

export default CreateStore;
