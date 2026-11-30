import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  FileUp,
  FileText,
  Archive,
  X,
  Loader2,
} from "lucide-react";
import productService from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { toast } from "react-toastify";

function AddProduct() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    category: "",
    images: [],
    maxDownloads: 5,
    status: "draft",
    isActive: true,
  });

  const [coverImage, setCoverImage] = useState(null);
  const [productMediaFiles, setProductMediaFiles] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();
        setCategories(response.categories || []);
      } catch (error) {
        console.error("Category fetch error:", error);
        toast.error("Failed to load categories");
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    return () => {
      if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
      productMediaFiles.forEach((item) => {
        if (item.preview) URL.revokeObjectURL(item.preview);
      });
    };
  }, [coverImage, productMediaFiles]);

  const generateSlug = (value) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      setFormData((prev) => ({
        ...prev,
        name: value,
        slug: generateSlug(value),
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCoverSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image for the cover");
      e.target.value = "";
      return;
    }

    if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
    setCoverImage({ file, preview: URL.createObjectURL(file) });
    e.target.value = "";
  };

  const handleRemoveCover = () => {
    if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
    setCoverImage(null);
  };

  const handleProductMediaSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const validFiles = selectedFiles.filter((file) => {
      const isImage = file.type.startsWith("image/");
      const isPdf =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");
      const isZip =
        file.type === "application/zip" ||
        file.type === "application/x-zip-compressed" ||
        file.name.toLowerCase().endsWith(".zip");
      return isImage || isPdf || isZip;
    });

    if (validFiles.length !== selectedFiles.length) {
      toast.warning("Only images, PDF, and ZIP files are allowed");
    }

    const filesWithPreview = validFiles.map((file) => ({
      file,
      preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
    }));
    setProductMediaFiles((prev) => [...prev, ...filesWithPreview]);
    e.target.value = "";
  };

  const handleRemoveProductMedia = (index) => {
    setProductMediaFiles((prev) => {
      const removed = prev[index];
      if (removed?.preview) URL.revokeObjectURL(removed.preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    if (bytes < 1024 * 1024 * 1024)
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return;
    }

    if (!formData.slug.trim()) {
      toast.error("Product slug is required");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Description is required");
      return;
    }

    if (
      formData.price === "" ||
      Number(formData.price) < 0 ||
      isNaN(Number(formData.price))
    ) {
      toast.error("Please enter a valid product price");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }

    if (!coverImage) {
      toast.error("Please upload a cover image");
      return;
    }

    try {
      setLoading(true);

      const coverResponse = await productService.uploadProductImages([
        coverImage.file,
      ]);
      const uploadedCover = coverResponse.images || [];

      let uploadedDigitalFiles = [];
      if (productMediaFiles.length > 0) {
        const files = productMediaFiles.map((item) => item.file);
        const digitalFileResponse =
          await productService.uploadDigitalFiles(files);
        uploadedDigitalFiles = digitalFileResponse.files || [];
      }

      const payload = {
        ...formData,
        price: Number(formData.price),
        maxDownloads: Number(formData.maxDownloads),
        images: uploadedCover,
        digitalFiles: uploadedDigitalFiles,
      };

      await productService.createProduct(payload);

      toast.success("Product created successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Create product error:", error);
      toast.error(
        error.response?.data?.message || "Failed to create product"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition hover:text-zinc-950"
        >
          <ArrowLeft size={14} />
          Back to Products
        </button>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
          Add New Product
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Upload a cover image, attach digital assets, and configure pricing.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Form */}
          <div className="space-y-6 lg:col-span-8">
            {/* Basic Information */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <h2 className="mb-5 text-base font-bold text-zinc-950">
                Basic Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., UI Kit Pro Bundle"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Slug *</label>
                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleChange}
                      placeholder="ui-kit-pro-bundle"
                      className={`${inputClass} font-mono text-xs`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      disabled={categoryLoading}
                      className={inputClass}
                    >
                      <option value="">
                        {categoryLoading
                          ? "Loading categories..."
                          : "Select category"}
                      </option>
                      {categories.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Describe what is included in this digital product..."
                    className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
                  />
                </div>
              </div>
            </div>

            {/* Product Media */}
            <div className="space-y-5 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <div>
                <h2 className="text-base font-bold text-zinc-950">
                  Product Media &amp; Files
                </h2>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Cover image is shown in storefront cards; digital files are
                  delivered after purchase.
                </p>
              </div>

              {/* Cover Image */}
              <div>
                <label className={labelClass}>Cover Image *</label>

                {!coverImage ? (
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-8 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <ImagePlus size={20} />
                    </span>
                    <span className="mt-2.5 text-sm font-semibold text-zinc-800">
                      Click to upload cover image
                    </span>
                    <span className="mt-1 text-xs text-zinc-500">
                      PNG, JPG, JPEG, WEBP
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverSelect}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="relative max-w-xs overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                    <img
                      src={coverImage.preview}
                      alt="Product cover preview"
                      className="h-44 w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 border-t border-zinc-200/80 bg-white px-3 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-zinc-800">
                          {coverImage.file.name}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-400">
                          {formatFileSize(coverImage.file.size)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveCover}
                        aria-label="Remove cover image"
                        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Digital Files */}
              <div>
                <label className={labelClass}>Digital Files / Assets</label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50/50 px-6 py-7 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700">
                    <FileUp size={20} />
                  </span>
                  <span className="mt-2.5 text-sm font-semibold text-zinc-800">
                    Select PDF, ZIP, or image files
                  </span>
                  <span className="mt-1 text-xs text-zinc-500">
                    Multiple files supported
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.zip,application/pdf,application/zip,image/*"
                    multiple
                    onChange={handleProductMediaSelect}
                    className="hidden"
                  />
                </label>

                {productMediaFiles.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {productMediaFiles.map((item, index) => (
                      <div
                        key={`${item.file.name}-${index}`}
                        className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white"
                      >
                        {item.preview ? (
                          <img
                            src={item.preview}
                            alt={item.file.name}
                            className="h-28 w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-28 items-center justify-center bg-zinc-50 text-zinc-500">
                            {item.file.name.toLowerCase().endsWith(".pdf") ? (
                              <FileText size={28} />
                            ) : (
                              <Archive size={28} />
                            )}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => handleRemoveProductMedia(index)}
                          aria-label="Remove file"
                          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950/80 text-white transition hover:bg-red-600"
                        >
                          <X size={13} />
                        </button>

                        <div className="border-t border-zinc-100 px-3 py-2">
                          <p className="truncate text-xs font-medium text-zinc-800">
                            {item.file.name}
                          </p>
                          <p className="font-mono text-[11px] text-zinc-400">
                            {formatFileSize(item.file.size)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Pricing */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <h2 className="mb-4 text-base font-bold text-zinc-950">
                Pricing
              </h2>
              <label className={labelClass}>Price (INR / ₹) *</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            {/* Status */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
              <h2 className="mb-4 text-base font-bold text-zinc-950">
                Status &amp; Visibility
              </h2>

              <label className={labelClass}>Publication Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={`${inputClass} mb-4`}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5">
                <div>
                  <p className="text-xs font-semibold text-zinc-800">
                    Active Listing
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Show product in catalog
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isActive: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded accent-indigo-600"
                />
              </label>
            </div>

            {/* Download Settings */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
              <h2 className="mb-4 text-base font-bold text-zinc-950">
                Download Limit
              </h2>

              <label className={labelClass}>Max Downloads per Buyer</label>
              <input
                type="number"
                min="1"
                name="maxDownloads"
                value={formData.maxDownloads}
                onChange={handleChange}
                className={`${inputClass} font-mono`}
              />
              <p className="mt-2 text-xs text-zinc-500">
                Maximum allowed downloads per purchased digital order.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 rounded-2xl border border-zinc-200/90 bg-white p-5">
              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Creating Product...
                  </>
                ) : (
                  "Create Product"
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/products")}
                className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;