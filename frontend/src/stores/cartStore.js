
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      currentUserId: null,
      cartItems: [],
      cartsByUser: {},

      // Switch cart according to logged-in user
     setUserCart: (userId) => {
  const carts = get().cartsByUser;
  const guestCart = carts.guest || [];

  if (!userId) {
    set({
      currentUserId: null,
      cartItems: guestCart,
    });
    return;
  }

  const userCart = carts[userId] || [];

  // Merge guest cart with customer cart
  const mergedCart = [...userCart];

  guestCart.forEach((guestItem) => {
    const alreadyExists = mergedCart.some(
      (item) => item._id === guestItem._id
    );

    if (!alreadyExists) {
      mergedCart.push(guestItem);
    }
  });

  set({
    currentUserId: userId,
    cartItems: mergedCart,
    cartsByUser: {
      ...carts,
      [userId]: mergedCart,
      guest: [],
    },
  });
},

      // Add product to cart
     addToCart: (product) => {
  const { cartItems, currentUserId } = get();

  const cartKey = currentUserId || "guest";

  const existingProduct = cartItems.find(
    (item) => item._id === product._id
  );

  if (existingProduct) return;

  const updatedCart = [
    ...cartItems,
    { ...product, quantity: 1 },
  ];

  set((state) => ({
    cartItems: updatedCart,
    cartsByUser: {
      ...state.cartsByUser,
      [cartKey]: updatedCart,
    },
  }));
},

      // Remove product
      removeFromCart: (productId) => {
  const { cartItems, currentUserId } = get();

  const cartKey = currentUserId || "guest";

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
  const { cartItems, currentUserId } = get();

  const cartKey = currentUserId || "guest";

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
  const { cartItems, currentUserId } = get();

  const cartKey = currentUserId || "guest";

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
      // Clear current user's cart
     clearCart: () => {
  const { currentUserId } = get();

  const cartKey = currentUserId || "guest";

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
      name: "digital-market-cart-by-user-v2",
    }
  )
);

export default useCartStore;
