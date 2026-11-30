import api from "./api";

// GET STORE SETTINGS
export const getStoreSettings = async () => {
  const response = await api.get("/store-settings");
  return response.data;
};

// UPDATE STORE SETTINGS
export const updateStoreSettings = async (settingsData) => {
  const response = await api.put("/store-settings", settingsData);
  return response.data;
};