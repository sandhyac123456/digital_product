
import api from "./api";

const getAllProducts = async (params = {}) => {
  const response = await api.get("/products", { params });
  return response.data;
};

const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Create Seller Product
const createProduct = async (productData) => {
  const response = await api.post("/seller/products", productData);
  return response.data;
};

// Upload Product Images
const uploadProductImages = async (images) => {
  const formData = new FormData();

  images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await api.post("/seller/products/upload-images", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

const uploadDigitalFiles = async (files) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await api.post(
    "/seller/products/upload-digital-files",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Update Product
const updateProduct = async (id, productData) => {
  const response = await api.put(`admin/products/${id}`, productData);
  return response.data;
};

// Fetch Admin Product Library
const getProductLibrary = async (params = {}) => {
  const response = await api.get("/admin/products/product-library", {
    params,
  });
  return response.data;
};

// Generate PDF Preview URL
const previewProductFile = async (productId, fileIndex) => {
  const response = await api.get(
    `/admin/products/${productId}/preview/${fileIndex}`
  );
  return response.data;
};

// Generate Original File Download URL
const downloadProductFile = async (productId, fileIndex) => {
  const response = await api.get(
    `/admin/products/${productId}/download/${fileIndex}`
  );
  return response.data;
};

// Delete Product
const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

const productService = {
  getAllProducts,
  getProductById,
  createProduct,
  uploadProductImages,
  uploadDigitalFiles,
  updateProduct,
  deleteProduct,
  // Product Library
  getProductLibrary,
  previewProductFile,
  downloadProductFile,
};

export default productService;
