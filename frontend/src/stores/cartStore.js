import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      currentUserId: null,

      // Currently selected store
      currentStoreId: null,

      // Active cart
      cartItems: [],

      // All carts separated by user and store
      cartsByUser: {},

      // Generate unique cart key
      getCartKey: (userId, storeId) => {
        return `${userId || "guest"}_${storeId}`;
      },

      // Switch user and store cart
      setUserCart: (userId, storeId = get().currentStoreId) => {
  const { cartsByUser, getCartKey } = get();

  const cartKey = getCartKey(userId, storeId);
  const selectedCart = cartsByUser[cartKey] || [];

  set({
    currentUserId: userId || null,
    currentStoreId: storeId,
    cartItems: selectedCart,
  });
},

// Merge guest cart into logged-in user's cart
mergeGuestCartToUser: (userId, storeId = get().currentStoreId) => {
  if (!userId || !storeId) return;

  const { cartsByUser, getCartKey } = get();

  const guestKey = getCartKey(null, storeId);
  const userKey = getCartKey(userId, storeId);

  const guestCart = cartsByUser[guestKey] || [];
  const userCart = cartsByUser[userKey] || [];

  // Merge products and combine quantities if duplicate
  const mergedCart = [...userCart];

  guestCart.forEach((guestItem) => {
    const existingItem = mergedCart.find(
      (item) => item._id === guestItem._id
    );

    if (existingItem) {
      existingItem.quantity += guestItem.quantity;
    } else {
      mergedCart.push(guestItem);
    }
  });

  // Remove guest cart after merging
  const updatedCarts = { ...cartsByUser };
  delete updatedCarts[guestKey];

  updatedCarts[userKey] = mergedCart;

  set({
    currentUserId: userId,
    currentStoreId: storeId,
    cartItems: mergedCart,
    cartsByUser: updatedCarts,
  });
},

      // Switch only store while keeping current user
      setCurrentStore: (storeId) => {
        const { currentUserId } = get();

        get().setUserCart(currentUserId, storeId);
      },

      // Add product to cart
    addToCart: (product, storeId) => {
  const {
    currentUserId,
    currentStoreId,
    getCartKey,
  } = get();

  const activeStoreId = storeId || currentStoreId;

  if (!activeStoreId) {
    return { success: false, message: "Store not selected" };
  }

  const cartKey = getCartKey(currentUserId, activeStoreId);

  const storeCart = get().cartsByUser[cartKey] || [];

  const existingProduct = storeCart.find(
    (item) => item._id === product._id
  );

  if (existingProduct) {
    return {
      success: false,
      message: "Already in your cart!",
    };
  }

  const updatedCart = [
    ...storeCart,
    {
      ...product,
      storeId: activeStoreId,
      quantity: 1,
    },
  ];

  set((state) => ({
    currentStoreId: activeStoreId,
    cartItems: updatedCart,
    cartsByUser: {
      ...state.cartsByUser,
      [cartKey]: updatedCart,
    },
  }));

  return {
    success: true,
    message: "Added to cart successfully!",
  };
},

      // Remove product
      removeFromCart: (productId) => {
        const {
          cartItems,
          currentUserId,
          currentStoreId,
          getCartKey,
        } = get();

        const cartKey = getCartKey(
          currentUserId,
          currentStoreId
        );

        const updatedCart = cartItems.filter(
          (item) => item._id !== productId
        );

        set((state) => ({
          cartItems: updatedCart,

          cartsByUser: {
            ...state.cartsByUser,
            [cartKey]: updatedCart,
          },
        }));
      },

      // Increase quantity
      increaseQuantity: (productId) => {
        const {
          cartItems,
          currentUserId,
          currentStoreId,
          getCartKey,
        } = get();

        const cartKey = getCartKey(
          currentUserId,
          currentStoreId
        );

        const updatedCart = cartItems.map((item) =>
          item._id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

        set((state) => ({
          cartItems: updatedCart,

          cartsByUser: {
            ...state.cartsByUser,
            [cartKey]: updatedCart,
          },
        }));
      },

      // Decrease quantity
      decreaseQuantity: (productId) => {
        const {
          cartItems,
          currentUserId,
          currentStoreId,
          getCartKey,
        } = get();

        const cartKey = getCartKey(
          currentUserId,
          currentStoreId
        );

        const updatedCart = cartItems.map((item) =>
          item._id === productId && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );

        set((state) => ({
          cartItems: updatedCart,

          cartsByUser: {
            ...state.cartsByUser,
            [cartKey]: updatedCart,
          },
        }));
      },

      // Clear current cart
      clearCart: () => {
        const {
          currentUserId,
          currentStoreId,
          getCartKey,
        } = get();

        const cartKey = getCartKey(
          currentUserId,
          currentStoreId
        );

        set((state) => ({
          cartItems: [],

          cartsByUser: {
            ...state.cartsByUser,
            [cartKey]: [],
          },
        }));
      },

      // Total items
      getTotalItems: () => {
        return get().cartItems.reduce(
          (total, item) => total + item.quantity,
          0
        );
      },

      // Total price
      getTotalPrice: () => {
        return get().cartItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
    }),

    {
      name: "digital-market-cart-by-user-and-store-v3",
    }
  )
);

export default useCartStore;
