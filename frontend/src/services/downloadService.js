import api from "./api";

// Get logged-in user's purchased digital products
const getMyDownloads = async () => {
  const response = await api.get("/downloads/my-downloads");
  return response.data;
};

// Download purchased product
const downloadProduct = async (productId, orderId) => {
  const response = await api.get(
    `/downloads/${productId}/${orderId}`
  );

  return response.data;
};

const downloadService = {
  getMyDownloads,
  downloadProduct,
};

export default downloadService;