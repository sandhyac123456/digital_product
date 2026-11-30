import api from "./api";

// Get all admin orders
export const getAdminOrders = async () => {
  const response = await api.get("/admin/orders");
  return response.data;
};

// Get single order details
export const getAdminOrderById = async (orderId) => {
  const response = await api.get(`/admin/orders/${orderId}`);
  return response.data;
};

// Update order status
export const updateAdminOrderStatus = async (orderId, orderStatus) => {
  const response = await api.patch(`/admin/orders/${orderId}/status`, {
    orderStatus,
  });

  return response.data;
};