
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import productService from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { toast } from "react-toastify";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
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

  const [imageUrl, setImageUrl] = useState("");

  // Fetch product and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          productService.getProductById(id),
          getAllCategories(),
        ]);

        const product =
          productResponse.product ||
          productResponse.data?.product ||
          productResponse.data ||
          productResponse;

        setCategories(categoryResponse.categories || []);

        setFormData({
          name: product.name || "",
          slug: product.slug || "",
          description: product.description || "",
          price: product.price ?? "",
          category:
            typeof product.category === "object"
              ? product.category?._id || ""
              : product.category || "",
          images: product.images || [],
          maxDownloads: product.maxDownloads ?? 5,
          status: product.status || "draft",
          isActive: product.isActive ?? true,
        });
      } catch (error) {
        console.error("Edit product fetch error:", error);
        toast.error(
          error.response?.data?.message || "Failed to load product"
        );
      } finally {
        setFetching(false);
        setCategoryLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Generate slug
  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  // Handle inputs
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

  // Add image
  const handleAddImage = () => {
    if (!imageUrl.trim()) {
      toast.warning("Please enter an image URL");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      images: [
        ...prev.images,
        {
          url: imageUrl.trim(),
          publicId: "",
          alt: formData.name,
        },
      ],
    }));

    setImageUrl("");
  };

  // Remove image
  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // Update product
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
      toast.error("Product description is required");
      return;
    }

    if (
      formData.price === "" ||
      Number(formData.price) < 0 ||
      isNaN(Number(formData.price))
    ) {
      toast.error("Please enter a valid price");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }

    if (Number(formData.maxDownloads) < 1) {
      toast.error("Maximum downloads must be at least 1");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        price: Number(formData.price),
        maxDownloads: Number(formData.maxDownloads),
      };

      await productService.updateProduct(id, payload);

      toast.success("Product updated successfully!");

      navigate("/admin/products");
    } catch (error) {
      console.error("Update product error:", error);

      toast.error(
        error.response?.data?.message || "Failed to update product"
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-lg font-medium text-gray-600">
          Loading product details...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/admin/products")}
            className="mb-4 flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600"
          >
            ← Back to Products
          </button>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Edit Product
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update your existing digital product.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* Main form */}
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
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
                  />

                  <p className="mt-1 text-xs text-gray-400">
                    URL-friendly product name.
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
                    className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* Images */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="mb-2 text-lg font-semibold text-gray-800">
                  Product Images
                </h2>

                <p className="mb-5 text-sm text-gray-500">
                  Add or remove product preview images.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
                  />

                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
                  >
                    Add Image
                  </button>
                </div>

                {/* Image preview */}
                {formData.images.length > 0 && (
                  <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {formData.images.map((image, index) => (
                      <div
                        key={index}
                        className="relative overflow-hidden rounded-lg border border-gray-200"
                      >
                        <img
                          src={image.url}
                          alt={image.alt || formData.name}
                          className="h-36 w-full object-cover"
                        />

                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute right-2 top-2 rounded-full bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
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

              {/* Downloads */}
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
                  Number of times a customer can download this product.
                </p>
              </div>

              {/* Actions */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Updating Product..." : "Update Product"}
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

export default EditProduct;
