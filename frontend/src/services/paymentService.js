import api from "./api";

const createPaymentOrder = async (orderId) => {
  const response = await api.post("/payments/create-order", {
    orderId,
  });

  return response.data;
};

const verifyPayment = async (paymentData) => {
  const response = await api.post("/payments/verify", paymentData);

  return response.data;
};

const paymentService = {
  createPaymentOrder,
  verifyPayment,
};

export default paymentService;