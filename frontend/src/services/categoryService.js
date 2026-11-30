import api from "./api";

// Get all active categories (Public)
export const getAllCategories = async () => {
  const response = await api.get("/categories");
  return response.data;
};

// Get category by ID (Public)
export const getCategoryById = async (id) => {
  const response = await api.get(`/categories/${id}`);
  return response.data;
};

// Create category (Admin)
export const createCategory = async (categoryData) => {
  const response = await api.post("/categories", categoryData);
  return response.data;
};

// Update category (Admin)
export const updateCategory = async (id, categoryData) => {
  const response = await api.put(`/categories/${id}`, categoryData);
  return response.data;
};

// Activate / Deactivate category (Admin)
export const updateCategoryStatus = async (id, isActive) => {
  const response = await api.patch(`/categories/${id}/status`, {
    isActive,
  });
  return response.data;
};

// Delete category (Admin)
export const deleteCategory = async (id) => {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
};

// Get all categories including inactive ones (Admin)
export const getAllCategoriesAdmin = async () => {
  const response = await api.get("/categories/admin/all");
  return response.data;
};