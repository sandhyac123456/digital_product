import api from "./api";

export const uploadStoreLogo = async (logoFile) => {
  const formData = new FormData();

  formData.append("logo", logoFile);

  const response = await api.post("/logo/upload", formData, {
    headers: {
      "Content-Type": undefined,
    },
  });

  return response.data;
};