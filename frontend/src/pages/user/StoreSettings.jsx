
import { useEffect, useRef, useState } from "react";
import { Loader2, Upload, Trash2, Store, Image } from "lucide-react";
import { toast } from "react-toastify";

import {
  getMyStore,
  updateMyStore,
  updateStoreImages,
} from "../../services/storeService";

const initialFormData = {
  storeName: "",
  description: "",
  contactEmail: "",
  contactPhone: "",
};

const StoreSettings = ({ onStoreUpdated }) => {
  const [formData, setFormData] = useState(initialFormData);

  const [logo, setLogo] = useState(null);
  const [banner, setBanner] = useState(null);

  const [logoPreview, setLogoPreview] = useState("");
  const [bannerPreview, setBannerPreview] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const logoInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  // ================= FETCH STORE =================
  useEffect(() => {
    const fetchStore = async () => {
      try {
        setLoading(true);

        const response = await getMyStore();
        const store = response.store;

        if (!store) {
          throw new Error("Store not found");
        }

        setFormData({
          storeName: store.storeName || "",
          description: store.description || "",
          contactEmail: store.contactEmail || "",
          contactPhone: store.contactPhone || "",
        });

        setLogoPreview(store.logo?.url || "");
        setBannerPreview(store.banner?.url || "");

      } catch (error) {
        console.error("Fetch store error:", error);
        toast.error(
          error.response?.data?.message || error.message || "Failed to load store"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStore();
  }, []);

  // ================= FORM CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= IMAGE VALIDATION =================
  const validateImage = (file) => {
    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PNG, JPG and WebP images are allowed");
      return false;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB");
      return false;
    }

    return true;
  };

  // ================= LOGO CHANGE =================
  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file || !validateImage(file)) {
      e.target.value = "";
      return;
    }

    setLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  // ================= BANNER CHANGE =================
  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];

    if (!file || !validateImage(file)) {
      e.target.value = "";
      return;
    }

    setBanner(file);
    setBannerPreview(URL.createObjectURL(file));
  };

  // ================= SAVE STORE DETAILS =================
  const handleSaveDetails = async (e) => {
    e.preventDefault();

    if (!formData.storeName.trim()) {
      toast.error("Store name is required");
      return;
    }

    if (formData.storeName.trim().length < 3) {
      toast.error("Store name must be at least 3 characters");
      return;
    }

    try {
      setSaving(true);

      const response = await updateMyStore({
        storeName: formData.storeName.trim(),
        description: formData.description.trim(),
        contactEmail: formData.contactEmail.trim(),
        contactPhone: formData.contactPhone.trim(),
      });

     if (response.success) {
  toast.success("Store details updated successfully!");

  if (onStoreUpdated) {
    await onStoreUpdated();
  }
}

    } catch (error) {
      console.error("Update store error:", error);

      toast.error(
        error.response?.data?.message || "Failed to update store"
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= SAVE LOGO AND BANNER =================
  const handleSaveImages = async () => {
    if (!logo && !banner) {
      toast.warning("Please select a logo or banner first");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();

      if (logo) {
        formData.append("logo", logo);
      }

      if (banner) {
        formData.append("banner", banner);
      }

      const response = await updateStoreImages(formData);

if (response.success) {
  setLogo(null);
  setBanner(null);

  setLogoPreview(response.store?.logo?.url || logoPreview);
  setBannerPreview(response.store?.banner?.url || bannerPreview);

  toast.success("Store images updated successfully!");

  if (onStoreUpdated) {
    await onStoreUpdated();
  }
}

    } catch (error) {
      console.error("Store image upload error:", error);

      toast.error(
        error.response?.data?.message || "Failed to upload store images"
      );
    } finally {
      setUploading(false);
    }
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="min-h-[350px] flex items-center justify-center">
        <Loader2 className="animate-spin text-gray-500" size={28} />
      </div>
    );
  }

  const inputClass =
    "w-full h-11 px-4 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10";

  const labelClass =
    "block text-xs font-semibold uppercase tracking-wide text-zinc-700 mb-2";

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Store Settings
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Manage your store information, branding and contact details.
        </p>
      </div>

      {/* STORE DETAILS */}
      <form
        onSubmit={handleSaveDetails}
        className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Store size={19} />
          <h2 className="text-base font-bold text-zinc-950">
            Store Information
          </h2>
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
            <label className={labelClass}>Store Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900 outline-none focus:border-indigo-600"
              placeholder="Describe your store..."
            />
          </div>

        </div>

        <div className="flex justify-end mt-6">
          <button
            type="submit"
            disabled={saving}
            className="h-11 px-6 rounded-xl bg-zinc-950 text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-60"
          >
            {saving && <Loader2 size={16} className="animate-spin" />}
            {saving ? "Saving..." : "Save Details"}
          </button>
        </div>
      </form>

      {/* STORE IMAGES */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6">

        <div className="flex items-center gap-2 mb-6">
          <Image size={19} />
          <h2 className="text-base font-bold text-zinc-950">
            Store Branding
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

          {/* LOGO */}
          <div>
            <label className={labelClass}>Store Logo</label>

            <div className="w-28 h-28 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 overflow-hidden flex items-center justify-center">
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt="Store logo preview"
                  className="w-full h-full object-contain"
                />
              ) : (
                <Store className="text-zinc-400" size={32} />
              )}
            </div>

            <input
              ref={logoInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleLogoChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="mt-3 h-9 px-4 rounded-lg bg-zinc-950 text-white text-xs font-semibold flex items-center gap-2"
            >
              <Upload size={14} />
              Change Logo
            </button>

            <p className="text-xs text-zinc-400 mt-2">
              PNG, JPG or WebP. Maximum 2MB.
            </p>
          </div>

          {/* BANNER */}
          <div>
            <label className={labelClass}>Store Banner</label>

            <div className="w-full h-28 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 overflow-hidden flex items-center justify-center">
              {bannerPreview ? (
                <img
                  src={bannerPreview}
                  alt="Store banner preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image className="text-zinc-400" size={32} />
              )}
            </div>

            <input
              ref={bannerInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleBannerChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              className="mt-3 h-9 px-4 rounded-lg bg-zinc-950 text-white text-xs font-semibold flex items-center gap-2"
            >
              <Upload size={14} />
              Change Banner
            </button>

            <p className="text-xs text-zinc-400 mt-2">
              PNG, JPG or WebP. Maximum 2MB.
            </p>
          </div>

        </div>

        <div className="flex justify-end mt-7 pt-5 border-t border-zinc-100">
          <button
            type="button"
            onClick={handleSaveImages}
            disabled={uploading || (!logo && !banner)}
            className="h-11 px-6 rounded-xl bg-zinc-950 text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
          >
            {uploading && <Loader2 size={16} className="animate-spin" />}
            {uploading ? "Uploading..." : "Save Images"}
          </button>
        </div>

      </div>

    </div>
  );
}


export default StoreSettings;