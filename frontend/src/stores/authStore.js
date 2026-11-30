import { create } from "zustand";
import api from "../services/api";
import useCartStore from "./cartStore";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,

  // Set user after successful login
  setUser: (user) => {
    const userId = user?._id || user?.id;

    // Switch to this user's cart
    useCartStore.getState().setUserCart(userId);

    set({
      user,
      isAuthenticated: !!user,
    });
  },

  // Update user profile
updateProfile: async (profileData) => {
  try {
    const response = await api.put("/auth/update-profile", profileData);

    const updatedUser = response.data.user;

    set({
      user: updatedUser,
      isAuthenticated: true,
    });

    return updatedUser;
  } catch (error) {
    throw error;
  }
},

  // Check login status when app loads or refreshes
  checkAuth: async () => {
    try {
      set({ loading: true });

      const response = await api.get("/auth/me");
      const user = response.data.user;

      const userId = user?._id || user?.id;

      // Restore logged-in user's cart
      useCartStore.getState().setUserCart(userId);

      set({
        user,
        isAuthenticated: true,
        loading: false,
      });

      return user;
    } catch (error) {
      // No logged-in user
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
      // Clear currently active cart from memory
      // Saved carts of other users remain intact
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