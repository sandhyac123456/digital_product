import api from "./api";

// Get seller dashboard statistics
export const getSellerDashboardStats = async () => {
  const response = await api.get("/seller/products/dashboard/stats");
  return response.data;
};

// Get seller recent orders
export const getSellerOrders = async (params = {}) => {
  const response = await api.get("/seller/products/orders", {
    params,
  });
  return response.data;
};