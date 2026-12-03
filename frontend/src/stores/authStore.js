
import { create } from "zustand";
import api from "../services/api";
import useCartStore from "./cartStore";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,

  // Set user after successful login or registration
  setUser: (user) => {
  const userId = user?._id || user?.id;

  if (userId) {
    useCartStore.getState().mergeGuestCartToUser(userId);
  }

  set({
    user,
    isAuthenticated: !!user,
  });
},

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.put(
      "/auth/update-profile",
      profileData
    );

    const updatedUser = response.data.user;

    set({
      user: updatedUser,
      isAuthenticated: true,
    });

    return updatedUser;
  },

  // Refresh user data from backend
  refreshUser: async () => {
  try {
    const response = await api.get("/auth/me");
    const user = response.data.user;

    const userId = user?._id || user?.id;

    useCartStore.getState().setUserCart(userId);

    set({
      user,
      isAuthenticated: true,
    });

    return user;
  } catch (error) {
    console.error("Refresh user error:", error);
    throw error;
  }
},

  // Check authentication when app loads
  checkAuth: async () => {
    try {
      set({ loading: true });

      const response = await api.get("/auth/me");
      const user = response.data.user;

      const userId = user?._id || user?.id;

      useCartStore.getState().setUserCart(userId);

      set({
        user,
        isAuthenticated: true,
        loading: false,
      });

      return user;
    } catch (error) {
      useCartStore.getState().setUserCart(null);

      set({
        user: null,
        isAuthenticated: false,
        loading: false,
      });

      return null;
    }
  },

  // Logout
  logout: async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      useCartStore.getState().setUserCart(null);

      set({
        user: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  },
}));

export default useAuthStore;
