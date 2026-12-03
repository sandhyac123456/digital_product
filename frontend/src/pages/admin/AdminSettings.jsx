import { useEffect, useState, useRef } from "react";
import { Loader2, Upload, Trash2 } from "lucide-react";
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
        window.dispatchEvent(new Event("store-settings-updated"));
        toast.success("Store logo removed successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to remove logo");
    }
  };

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

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-xs font-medium text-zinc-500">
          Loading store settings...
        </div>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">
          Store Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Configure store branding, contact details, currency, and social links.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* GENERAL SETTINGS */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
          <h2 className="mb-5 text-base font-bold text-zinc-950">
            General Information
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Store Name *</label>
              <input
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="Enter store name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Currency</label>
              <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="GBP">GBP - British Pound (£)</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                placeholder="support@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Contact Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                placeholder="+91 9876543210"
                className={inputClass}
              />
            </div>

            {/* Store Logo Upload */}
            <div className="md:col-span-2">
              <label className={labelClass}>Store Logo</label>

              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                onChange={handleLogoUpload}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-4">
                {formData.storeLogo ? (
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-2">
                    <img
                      src={formData.storeLogo}
                      alt="Store Logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50">
                    <span className="text-[11px] font-medium text-zinc-400">
                      No Logo
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    disabled={logoUploading}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#4A2530] px-3.5 text-xs font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {logoUploading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Upload size={14} />
                    )}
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
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-50 disabled:opacity-60"
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-2 text-xs text-zinc-400">
                PNG, JPG, JPEG or WebP. Maximum 2MB.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <label className={labelClass}>Store Description</label>
            <textarea
              name="storeDescription"
              value={formData.storeDescription}
              onChange={handleChange}
              rows={3}
              placeholder="Short description of your store..."
              className="w-full resize-none rounded-xl border border-zinc-200 bg-[#faf9f8] p-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
            />
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
          <h2 className="mb-5 text-base font-bold text-zinc-950">
            Social Media Links
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Instagram</label>
              <input
                type="url"
                name="instagram"
                value={formData.socialLinks.instagram}
                onChange={handleSocialChange}
                placeholder="https://instagram.com/yourstore"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Facebook</label>
              <input
                type="url"
                name="facebook"
                value={formData.socialLinks.facebook}
                onChange={handleSocialChange}
                placeholder="https://facebook.com/yourstore"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Twitter / X</label>
              <input
                type="url"
                name="twitter"
                value={formData.socialLinks.twitter}
                onChange={handleSocialChange}
                placeholder="https://x.com/yourstore"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Website</label>
              <input
                type="url"
                name="website"
                value={formData.socialLinks.website}
                onChange={handleSocialChange}
                placeholder="https://yourstore.com"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || logoUploading}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#4A2530] px-6 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <Loader2 size={15} className="animate-spin" />}
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;