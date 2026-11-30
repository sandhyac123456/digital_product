import { useEffect, useState } from "react";
import {
  Plus,
  Folder,
  Pencil,
  Trash2,
  Power,
  Loader2,
} from "lucide-react";
import {
  getAllCategoriesAdmin,
  createCategory,
  updateCategory,
  updateCategoryStatus,
  deleteCategory,
} from "../../services/categoryService";
import { toast } from "react-toastify";

const initialForm = {
  name: "",
  description: "",
  image: "",
};

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await getAllCategoriesAdmin();
      setCategories(response.categories || []);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to fetch categories"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCategory = () => {
    setForm({ ...initialForm });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (category) => {
    setForm({
      name: category.name || "",
      description: category.description || "",
      image: category.image || "",
    });
    setEditingId(category._id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      if (editingId) {
        await updateCategory(editingId, form);
        toast.success("Category updated successfully!");
      } else {
        await createCategory(form);
        toast.success("Category created successfully!");
      }

      setForm({ ...initialForm });
      setEditingId(null);
      setShowForm(false);
      await fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusToggle = async (category) => {
    try {
      await updateCategoryStatus(category._id, !category.isActive);
      toast.success(
        category.isActive
          ? "Category deactivated successfully!"
          : "Category activated successfully!"
      );
      await fetchCategories();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to update category status"
      );
    }
  };

  const handleDelete = async (category) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );
    if (!confirmDelete) return;

    try {
      await deleteCategory(category._id);
      toast.success("Category deleted successfully!");
      await fetchCategories();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete category"
      );
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...initialForm });
  };

  const activeCount = categories.filter((c) => c.isActive).length;
  const inactiveCount = categories.length - activeCount;

  const inputClass =
    "h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-700";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            Manage Categories
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Organize products into clean storefront categories.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddCategory}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          <Plus size={16} />
          Add Category
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Total Categories
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-zinc-950">
            {categories.length}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Active
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-600">
            {activeCount}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Inactive
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-amber-600">
            {inactiveCount}
          </p>
        </div>
      </div>

      {/* Category Form */}
      {showForm && (
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6">
          <h2 className="mb-4 text-base font-bold text-zinc-950">
            {editingId ? "Edit Category" : "Create New Category"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Category Name *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g., Templates"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/category.jpg"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Short description for this category"
                rows={3}
                className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15"
              />
            </div>

            {form.image && (
              <div>
                <p className="mb-1.5 text-xs font-medium text-zinc-500">
                  Preview
                </p>
                <img
                  src={form.image}
                  alt="Category preview"
                  className="h-24 w-24 rounded-xl border border-zinc-200 object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-60"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Category"
                  : "Create Category"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="h-10 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
        <div className="border-b border-zinc-100 px-5 py-4">
          <h2 className="text-base font-bold text-zinc-950">All Categories</h2>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-zinc-200 border-t-indigo-600" />
            <p className="mt-2.5 text-xs font-medium text-zinc-500">
              Loading categories...
            </p>
          </div>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center">
            <Folder size={28} className="mx-auto text-zinc-300" />
            <p className="mt-2.5 text-sm font-semibold text-zinc-700">
              No categories found
            </p>
            <button
              type="button"
              onClick={handleAddCategory}
              className="mt-3 text-xs font-semibold text-indigo-600 hover:underline"
            >
              Create your first category
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left">
              <thead className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                <tr>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Description</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 text-sm">
                {categories.map((category) => (
                  <tr
                    key={category._id}
                    className="transition hover:bg-zinc-50/80"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {category.image ? (
                          <img
                            src={category.image}
                            alt={category.name}
                            className="h-10 w-10 shrink-0 rounded-xl border border-zinc-200 object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500">
                            <Folder size={17} />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-zinc-900">
                            {category.name}
                          </p>
                          <p className="font-mono text-[11px] text-zinc-400">
                            {category.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="max-w-xs px-5 py-3.5">
                      <p className="line-clamp-2 text-xs text-zinc-600">
                        {category.description || "No description"}
                      </p>
                    </td>

                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
                          category.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEdit(category)}
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700"
                        >
                          <Pencil size={13} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStatusToggle(category)}
                          className={`inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold transition ${
                            category.isActive
                              ? "text-amber-700 hover:border-amber-200 hover:bg-amber-50"
                              : "text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50"
                          }`}
                        >
                          <Power size={13} />
                          {category.isActive ? "Disable" : "Enable"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(category)}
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
        )}
      </div>
    </div>
  );
};

export default ManageCategories;