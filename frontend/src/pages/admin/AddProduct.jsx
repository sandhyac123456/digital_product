
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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

  // Product media: one cover image + product content files/images
  const [coverImage, setCoverImage] = useState(null);
  const [productMediaFiles, setProductMediaFiles] = useState([]);

  // Fetch categories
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

  // Cleanup local preview URLs
  useEffect(() => {
    return () => {
      if (coverImage?.preview) URL.revokeObjectURL(coverImage.preview);
      productMediaFiles.forEach((item) => {
        if (item.preview) URL.revokeObjectURL(item.preview);
      });
    };
  }, [coverImage, productMediaFiles]);

  // Generate slug
  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // Handle input changes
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

  // Select exactly one cover image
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

  // Product content can include images, PDF, or ZIP files
  const handleProductMediaSelect = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const validFiles = selectedFiles.filter((file) => {
      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
      const isZip = file.type === "application/zip" || file.type === "application/x-zip-compressed" || file.name.toLowerCase().endsWith(".zip");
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

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    if (bytes < 1024 * 1024 * 1024)
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

// Submit product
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

    // Step 1: Upload cover image to ImageKit
    let uploadedCover = [];

    const coverResponse = await productService.uploadProductImages([
      coverImage.file,
    ]);

    uploadedCover = coverResponse.images || [];

    // Step 2: Upload product files/images to Supabase
    let uploadedDigitalFiles = [];

    if (productMediaFiles.length > 0) {
      const files = productMediaFiles.map((item) => item.file);

      const digitalFileResponse =
        await productService.uploadDigitalFiles(files);

      uploadedDigitalFiles = digitalFileResponse.files || [];
    }

    // Step 3: Prepare product payload
    const payload = {
      ...formData,
      price: Number(formData.price),
      maxDownloads: Number(formData.maxDownloads),
      images: uploadedCover,
      digitalFiles: uploadedDigitalFiles,
    };

    // Step 4: Create product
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

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="mb-4 flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600"
          >
            ← Back to Products
          </button>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Add New Product
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create a product for your store. Upload a cover and optionally add the actual file or product photos.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* Main Form */}
            <div className="space-y-6 lg:col-span-2">

              {/* Basic Information */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="mb-5 text-lg font-semibold text-gray-800">
                  Basic Information
                </h2>

                {/* Name */}
                <div className="mb-5">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Product Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                {/* Slug */}
                <div className="mb-5">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Product Slug *
                  </label>

                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="product-slug"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
                  />

                  <p className="mt-1 text-xs text-gray-400">
                    Automatically generated from product name.
                  </p>
                </div>

                {/* Category */}
                <div className="mb-5">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Category *
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    disabled={categoryLoading}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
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

                {/* Description */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Product Description *
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Describe your digital product..."
                    className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* Product Media */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="mb-2 text-lg font-semibold text-gray-800">
                  2. Product Media
                </h2>
                

                {/* Cover Image */}
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
                  <h3 className="mb-2 font-semibold text-gray-800">Cover Image *</h3>
                  
                  {!coverImage ? (
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-300 bg-white p-8 text-center transition hover:bg-indigo-50">
                      <span className="mb-2 text-3xl">🖼️</span>
                      <span className="font-medium text-indigo-700">Click to upload cover image</span>
                      <span className="mt-1 text-xs text-gray-500">PNG, JPG, JPEG, WEBP</span>
                      <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                    </label>
                  ) : (
                    <div className="relative max-w-xs overflow-hidden rounded-xl border border-indigo-200 bg-white">
                      <img src={coverImage.preview} alt="Product cover preview" className="h-48 w-full object-cover" />
                      <div className="p-3">
                        <p className="truncate text-sm font-medium text-gray-700">{coverImage.file.name}</p>
                        <p className="text-xs text-gray-500">{formatFileSize(coverImage.file.size)}</p>
                      </div>
                      <button type="button" onClick={handleRemoveCover} className="absolute right-2 top-2 rounded-full bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700">Remove</button>
                    </div>
                  )}
                </div>

                {/* Product File / Images */}
                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <h3 className="mb-2 font-semibold text-gray-800">Product File / Images</h3>
                 
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300 bg-white p-8 text-center transition hover:bg-amber-50">
                    <span className="mb-2 text-3xl">📁</span>
                    <span className="font-medium text-amber-700">Click to select product file or images</span>
                    <span className="mt-1 text-xs text-gray-500">PDF, ZIP, PNG, JPG, WEBP — multiple files allowed</span>
                    <input type="file" accept=".pdf,.zip,application/pdf,application/zip,image/*" multiple onChange={handleProductMediaSelect} className="hidden" />
                  </label>
                  {productMediaFiles.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {productMediaFiles.map((item, index) => (
                        <div key={`${item.file.name}-${index}`} className="relative overflow-hidden rounded-lg border border-amber-200 bg-white">
                          {item.preview ? (
                            <img src={item.preview} alt={item.file.name} className="h-32 w-full object-cover" />
                          ) : (
                            <div className="flex h-32 items-center justify-center bg-amber-100 text-4xl">{item.file.name.toLowerCase().endsWith(".pdf") ? "📄" : "📦"}</div>
                          )}
                          <div className="p-2">
                            <p className="truncate text-xs font-medium text-gray-700">{item.file.name}</p>
                            <p className="text-xs text-gray-500">{formatFileSize(item.file.size)}</p>
                          </div>
                          <button type="button" onClick={() => handleRemoveProductMedia(index)} className="absolute right-2 top-2 rounded-full bg-red-600 px-2.5 py-1 text-sm text-white hover:bg-red-700">✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Pricing */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="mb-5 text-lg font-semibold text-gray-800">
                  Pricing
                </h2>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Product Price (₹) *
                </label>

                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">

              {/* Status */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-800">
                  Product Status
                </h2>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Publication Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="mb-4 w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>

                <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Active Product
                    </p>
                    <p className="text-xs text-gray-500">
                      Enable product availability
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
                    className="h-5 w-5 accent-indigo-600"
                  />
                </div>
              </div>

              {/* Download Settings */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-800">
                  Download Settings
                </h2>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Maximum Downloads
                </label>

                <input
                  type="number"
                  min="1"
                  name="maxDownloads"
                  value={formData.maxDownloads}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Download limit for digital products. This setting is not used for physical products.
                </p>
              </div>

              {/* Actions */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Creating Product..." : "Create Product"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/admin/products")}
                  className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
