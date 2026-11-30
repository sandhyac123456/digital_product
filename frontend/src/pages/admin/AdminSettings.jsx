
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";

import {
  getStoreSettings,
  updateStoreSettings,
} from "../../services/storeSettingsService";

import { uploadStoreLogo } from "../../services/logoService";

const initialFormData = {
  storeName: "",
  storeLogo: "",
  contactEmail: "",
  contactPhone: "",
  storeDescription: "",
  currency: "INR",
  socialLinks: {
    instagram: "",
    facebook: "",
    twitter: "",
    website: "",
  },
};

const AdminSettings = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);

  const logoInputRef = useRef(null);

  // FETCH STORE SETTINGS
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);

      const response = await getStoreSettings();

      if (response.success && response.settings) {
        const settings = response.settings;

        setFormData({
          storeName: settings.storeName || "",
          storeLogo: settings.storeLogo || "",
          contactEmail: settings.contactEmail || "",
          contactPhone: settings.contactPhone || "",
          storeDescription: settings.storeDescription || "",
          currency: settings.currency || "INR",
          socialLinks: {
            instagram: settings.socialLinks?.instagram || "",
            facebook: settings.socialLinks?.facebook || "",
            twitter: settings.socialLinks?.twitter || "",
            website: settings.socialLinks?.website || "",
          },
        });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load store settings"
      );
    } finally {
      setLoading(false);
    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // HANDLE SOCIAL LINKS
  const handleSocialChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }));
  };

  // UPLOAD STORE LOGO
  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PNG, JPG, JPEG and WebP images are allowed");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Logo size must be less than 2MB");
      e.target.value = "";
      return;
    }

    try {
      setLogoUploading(true);

      const response = await uploadStoreLogo(file);

      if (response.success && response.logo?.url) {
        setFormData((prev) => ({
          ...prev,
          storeLogo: response.logo.url,
        }));

        // Notify Navbar about logo update
        window.dispatchEvent(new Event("store-settings-updated"));

        toast.success("Store logo uploaded successfully!");
      } else {
        toast.error(response.message || "Failed to upload logo");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to upload store logo"
      );
    } finally {
      setLogoUploading(false);

      if (logoInputRef.current) {
        logoInputRef.current.value = "";
      }
    }
  };

  // REMOVE STORE LOGO
  const handleRemoveLogo = async () => {
    try {
      const response = await updateStoreSettings({
        storeLogo: "",
      });

      if (response.success) {
        setFormData((prev) => ({
          ...prev,
          storeLogo: "",
        }));

        // Notify Navbar about logo removal
        window.dispatchEvent(new Event("store-settings-updated"));

        toast.success("Store logo removed successfully!");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove logo"
      );
    }
  };

  // UPDATE STORE SETTINGS
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await updateStoreSettings(formData);

      if (response.success) {
        toast.success("Store settings updated successfully!");

        if (response.settings) {
          setFormData((prev) => ({
            ...prev,
            ...response.settings,
            socialLinks: {
              ...prev.socialLinks,
              ...response.settings.socialLinks,
            },
          }));
        }

        // Notify Navbar about settings update
        window.dispatchEvent(new Event("store-settings-updated"));
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update store settings"
      );
    } finally {
      setSaving(false);
    }
  };

  // LOADING UI
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-gray-500 animate-pulse">
          Loading store settings...
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Store Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your store information and social media links.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* GENERAL SETTINGS */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 md:p-6">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            General Information
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Store Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Store Name
              </label>

              <input
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="Enter store name"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Store Logo Upload */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Store Logo
              </label>

              {/* Hidden File Input */}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                onChange={handleLogoUpload}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-4">

                {/* Logo Preview */}
                {formData.storeLogo ? (
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-2">
                    <img
                      src={formData.storeLogo}
                      alt="Store Logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                    <span className="text-xs text-gray-400">
                      No Logo
                    </span>
                  </div>
                )}

                {/* Upload Buttons */}
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    disabled={logoUploading}
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {logoUploading
                      ? "Uploading..."
                      : formData.storeLogo
                      ? "Change Logo"
                      : "Upload Logo"}
                  </button>

                  {formData.storeLogo && (
                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      disabled={logoUploading}
                      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                    >
                      Remove Logo
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                PNG, JPG, JPEG or WebP. Maximum size 2MB.
              </p>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Contact Email
              </label>

              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                placeholder="support@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Contact Phone
              </label>

              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Currency */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Currency
              </label>

              <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="GBP">GBP - British Pound (£)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Store Description
            </label>

            <textarea
              name="storeDescription"
              value={formData.storeDescription}
              onChange={handleChange}
              rows={4}
              placeholder="Describe your store..."
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 md:p-6">
          <h2 className="mb-5 text-lg font-semibold text-gray-800">
            Social Media Links
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Instagram */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Instagram
              </label>

              <input
                type="url"
                name="instagram"
                value={formData.socialLinks.instagram}
                onChange={handleSocialChange}
                placeholder="https://instagram.com/yourstore"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Facebook */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Facebook
              </label>

              <input
                type="url"
                name="facebook"
                value={formData.socialLinks.facebook}
                onChange={handleSocialChange}
                placeholder="https://facebook.com/yourstore"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Twitter */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Twitter / X
              </label>

              <input
                type="url"
                name="twitter"
                value={formData.socialLinks.twitter}
                onChange={handleSocialChange}
                placeholder="https://x.com/yourstore"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Website */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Website
              </label>

              <input
                type="url"
                name="website"
                value={formData.socialLinks.website}
                onChange={handleSocialChange}
                placeholder="https://yourstore.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || logoUploading}
            className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default AdminSettings;
