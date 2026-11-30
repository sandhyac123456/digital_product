import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Package,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";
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

  const fetchCategories = async () => {
    try {
      const response = await getAllCategories();
      setCategoriesList(response.categories || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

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

  const totalProducts = products.length;
  const activeProducts = products.filter(
    (product) => product.isActive === true
  ).length;
  const inactiveProducts = products.filter(
    (product) => product.isActive === false
  ).length;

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

  const getStatus = (product) =>
    product.isActive === false ? "Inactive" : "Active";

  const getProductImage = (product) =>
    product.thumbnail || product.image || product.images?.[0]?.url || "";

  const getProductPrice = (product) =>
    product.price ?? product.salePrice ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Manage Products
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Create, edit, and organize your digital product catalog.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/products/add")}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Total Products
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-950">
            {totalProducts}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Active Products
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-600">
            {activeProducts}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Inactive Products
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-amber-600">
            {inactiveProducts}
          </p>
        </div>
      </div>

      {/* Products Table Container */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
        {/* Filters */}
        <div className="flex flex-col gap-3 border-b border-zinc-100 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
            />
            <input
              type="text"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 pl-10 pr-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 text-sm font-medium text-zinc-700 outline-none transition focus:border-indigo-600 focus:bg-white sm:min-w-48"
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
          <table className="w-full min-w-[760px] text-left">
            <thead className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-100 text-sm">
              {loading && (
                <tr>
                  <td colSpan="5" className="px-5 py-14 text-center">
                    <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-zinc-200 border-t-indigo-600" />
                    <p className="mt-2.5 text-xs font-medium text-zinc-500">
                      Loading products...
                    </p>
                  </td>
                </tr>
              )}

              {!loading && filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-14 text-center">
                    <Package size={28} className="mx-auto text-zinc-300" />
                    <h3 className="mt-2.5 text-sm font-semibold text-zinc-800">
                      No products found
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      Adjust your search filter or add a new product.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/admin/products/add")}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
                    >
                      <Plus size={14} />
                      Add Product
                    </button>
                  </td>
                </tr>
              )}

              {!loading &&
                filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-zinc-50/80"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100">
                          {getProductImage(product) ? (
                            <img
                              src={getProductImage(product)}
                              alt={product.name || product.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-zinc-400">
                              <Package size={18} />
                            </div>
                          )}
                        </div>
                        <p className="font-semibold text-zinc-900">
                          {product.name || product.title || "Untitled Product"}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="inline-flex rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700">
                        {product.category?.name ||
                          product.category ||
                          "Uncategorized"}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-zinc-950">
                      ₹{getProductPrice(product)}
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                          getStatus(product) === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {getStatus(product)}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/products/edit/${product._id}`)
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700"
                        >
                          <Pencil size={13} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(product._id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 size={13} />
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
          <div className="flex flex-col gap-2 border-t border-zinc-100 bg-zinc-50/60 px-5 py-3.5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Showing <span className="font-semibold text-zinc-800">{filteredProducts.length}</span> of{" "}
              <span className="font-semibold text-zinc-800">{products.length}</span> products
            </p>

            <button
              type="button"
              onClick={fetchProducts}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-semibold text-zinc-700 transition hover:bg-zinc-50"
            >
              <RefreshCw size={13} />
              Refresh
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageProducts;