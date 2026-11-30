
import { useEffect, useState } from "react";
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

  // Fetch all categories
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

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open create form
  const handleAddCategory = () => {
    setForm({ ...initialForm });
    setEditingId(null);
    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (category) => {
    setForm({
      name: category.name || "",
      description: category.description || "",
      image: category.image || "",
    });

    setEditingId(category._id);
    setShowForm(true);
  };

  // Create or update category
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
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // Activate / Deactivate category
  const handleStatusToggle = async (category) => {
    try {
      await updateCategoryStatus(
        category._id,
        !category.isActive
      );

      toast.success(
        category.isActive
          ? "Category deactivated successfully!"
          : "Category activated successfully!"
      );

      await fetchCategories();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to update category status"
      );
    }
  };

  // Delete category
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
        err.response?.data?.message ||
          "Failed to delete category"
      );
    }
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...initialForm });
  };

  // Category counts
  const activeCount = categories.filter(
    (category) => category.isActive
  ).length;

  const inactiveCount = categories.length - activeCount;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Manage Categories
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Create, update and manage your product categories.
            </p>
          </div>

          <button
            onClick={handleAddCategory}
            className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            + Add Category
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Categories</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              {categories.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Active Categories</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {activeCount}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Inactive Categories</p>
            <h2 className="mt-2 text-2xl font-bold text-orange-500">
              {inactiveCount}
            </h2>
          </div>
        </div>

        {/* Category Form */}
        {showForm && (
          <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-5 text-xl font-semibold text-gray-900">
              {editingId ? "Edit Category" : "Create New Category"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Category Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter category name"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter category description"
                  rows={3}
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Category Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {/* Image Preview */}
              {form.image && (
                <div>
                  <p className="mb-2 text-sm text-gray-600">
                    Image Preview
                  </p>

                  <img
                    src={form.image}
                    alt="Category preview"
                    className="h-32 w-32 rounded-lg border object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Category"
                    : "Create Category"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Categories Table */}
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="text-lg font-semibold text-gray-900">
              All Categories
            </h2>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-500">
              Loading categories...
            </div>
          ) : categories.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-gray-500">
                No categories found.
              </p>

              <button
                onClick={handleAddCategory}
                className="mt-4 font-medium text-indigo-600 hover:underline"
              >
                Create your first category
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-600">
                      Category
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-600">
                      Description
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-600">
                      Status
                    </th>

                    <th className="px-5 py-4 text-left text-sm font-semibold text-gray-600">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {categories.map((category) => (
                    <tr
                      key={category._id}
                      className="transition hover:bg-gray-50"
                    >
                      {/* Category */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {category.image ? (
                            <img
                              src={category.image}
                              alt={category.name}
                              className="h-12 w-12 rounded-lg border object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-xl">
                              📁
                            </div>
                          )}

                          <div>
                            <p className="font-medium text-gray-900">
                              {category.name}
                            </p>

                            <p className="text-xs text-gray-400">
                              {category.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Description */}
                      <td className="max-w-xs px-5 py-4">
                        <p className="line-clamp-2 text-sm text-gray-600">
                          {category.description || "No description"}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                            category.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => handleEdit(category)}
                            className="rounded-md bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleStatusToggle(category)}
                            className={`rounded-md px-3 py-2 text-sm font-medium ${
                              category.isActive
                                ? "bg-orange-50 text-orange-600 hover:bg-orange-100"
                                : "bg-green-50 text-green-600 hover:bg-green-100"
                            }`}
                          >
                            {category.isActive ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            onClick={() => handleDelete(category)}
                            className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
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
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;
