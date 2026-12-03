import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Plus, X, Loader2 } from "lucide-react";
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

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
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
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e5d9d5] border-t-[#4A2530]" />
        <p className="mt-3 text-sm font-medium text-zinc-500">
          Loading product details...
        </p>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-xl border border-zinc-200 bg-[#faf9f8] px-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition hover:text-[#4A2530]"
        >
          <ArrowLeft size={14} />
          Back to Products
        </button>

        <h1 className="text-2xl font-bold tracking-tight text-[#241b1d] sm:text-3xl">
          Edit Product
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Update product details, preview gallery, pricing, and availability.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Form */}
          <div className="space-y-6 lg:col-span-8">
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
                    className="w-full resize-y rounded-xl border border-zinc-200 bg-[#faf9f8] p-4 text-sm text-[#241b1d] placeholder-zinc-400 outline-none transition focus:border-[#4A2530] focus:bg-white focus:ring-2 focus:ring-[#4A2530]/10"
                  />
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <h2 className="text-base font-bold text-[#241b1d]">
                Preview Images
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500">
                Add external preview image URLs or remove existing ones.
              </p>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/preview.jpg"
                  className={`${inputClass} flex-1`}
                />

                <button
                  type="button"
                  onClick={handleAddImage}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#4A2530] px-4 text-sm font-semibold text-white transition hover:bg-[#351923]"
                >
                  <Plus size={16} />
                  Add
                </button>
              </div>

              {formData.images.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {formData.images.map((image, index) => (
                    <div
                      key={index}
                      className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
                    >
                      <img
                        src={image.url}
                        alt={image.alt || formData.name}
                        className="h-32 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        aria-label="Remove image"
                        className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950/80 text-white transition hover:bg-red-600"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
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
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6 lg:col-span-4">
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
                  className="h-4 w-4 rounded accent-[#4A2530]"
                />
              </label>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
              <h2 className="mb-4 text-base font-bold text-[#241b1d]">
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
                Number of times a customer can download this product.
              </p>
            </div>

            <div className="space-y-2.5 rounded-2xl border border-zinc-200/90 bg-white p-5">
              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4A2530] px-4 text-sm font-semibold text-white transition hover:bg-[#351923] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Updating Product...
                  </>
                ) : (
                  "Update Product"
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/products")}
                className="h-11 w-full rounded-xl border border-[#e5d9d5] bg-white px-4 text-sm font-semibold text-zinc-700 transition hover:bg-[#f6f3f1]"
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

export default EditProduct;