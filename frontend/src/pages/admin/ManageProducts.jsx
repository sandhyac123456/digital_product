
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import productService from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { toast } from "react-toastify";

function ManageProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await productService.getAllProducts();
      setProducts(response.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await getAllCategories();
      setCategoriesList(response.categories || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // Load data on page mount
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const productName = product.name || product.title || "";

    const matchesSearch = productName
      .toLowerCase()
      .includes(search.toLowerCase());

    const productCategory =
      product.category?.name || product.category || "";

    const matchesCategory =
      category === "All" || productCategory === category;

    return matchesSearch && matchesCategory;
  });

  // Stats
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.isActive === true
  ).length;

  const inactiveProducts = products.filter(
    (product) => product.isActive === false
  ).length;

  // Delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await productService.deleteProduct(id);

      setProducts((prevProducts) =>
        prevProducts.filter((product) => product._id !== id)
      );

      toast.success("Product deleted successfully");
    } catch (error) {
      console.error("Delete product error:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete product"
      );
    }
  };

  // Product status
  const getStatus = (product) => {
    return product.isActive === false ? "Inactive" : "Active";
  };

 // Product image
const getProductImage = (product) => {
  return (
    product.thumbnail ||
    product.image ||
    product.images?.[0]?.url ||
    ""
  );
};

  // Product price
  const getProductPrice = (product) => {
    return product.price ?? product.salePrice ?? 0;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Manage Products
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your digital products and inventory
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/products/add")}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
        >
          <span className="text-xl">+</span>
          Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Total */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Products</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {totalProducts}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
              📦
            </div>
          </div>
        </div>

        {/* Active */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Products</p>
              <h2 className="mt-2 text-3xl font-bold text-green-600">
                {activeProducts}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">
              ✅
            </div>
          </div>
        </div>

        {/* Inactive */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Inactive Products</p>
              <h2 className="mt-2 text-3xl font-bold text-orange-600">
                {inactiveProducts}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
              ⏸️
            </div>
          </div>
        </div>
      </div>

      {/* Products Table Container */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Filters */}
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row">

          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Category Filter */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 sm:min-w-52"
          >
            <option value="All">All Categories</option>

            {categoriesList.map((item) => (
              <option key={item._id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[800px] text-left">

            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Product
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Category
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Price
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Status
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {/* Loading */}
              {loading && (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600"></div>
                      <p className="text-gray-500">Loading products...</p>
                    </div>
                  </td>
                </tr>
              )}

              {/* Empty */}
              {!loading && filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <span className="text-5xl">📦</span>

                      <h3 className="text-lg font-semibold text-gray-700">
                        No products found
                      </h3>

                      <p className="text-sm text-gray-500">
                        Try changing your search or add a new product.
                      </p>

                      <button
                        onClick={() => navigate("/admin/products/add")}
                        className="mt-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                      >
                        Add Your First Product
                      </button>
                    </div>
                  </td>
                </tr>
              )}

              {/* Product Rows */}
              {!loading &&
                filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* Product */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">

                        <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
                          {getProductImage(product) ? (
                            <img
                              src={getProductImage(product)}
                              alt={product.name || product.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-2xl">
                              📦
                            </div>
                          )}
                        </div>

                        <div>
                          <p className="font-semibold text-gray-800">
                            {product.name || product.title || "Untitled Product"}
                          </p>

                          
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                        {product.category?.name || product.category || "Uncategorized"}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      ₹{getProductPrice(product)}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          getStatus(product) === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {getStatus(product)}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">

                        <button
                          onClick={() =>
                            navigate(`/admin/products/edit/${product._id}`)
                          }
                          className="rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product._id)}
                          className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                        >
                          Delete
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}

            </tbody>
          </table>
        </div>

        {/* Footer */}
        {!loading && filteredProducts.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-gray-200 bg-gray-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-500">
              Showing {filteredProducts.length} of {products.length} products
            </p>

            <button
              onClick={fetchProducts}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              ↻ Refresh Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageProducts;
