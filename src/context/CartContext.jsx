import { createContext, useEffect, useState, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext); // 🔥 important

  const userId = user?.id || "guest";

  // Initialize cart from localStorage synchronously to avoid intermediate null state
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(`cart_${userId}`);
      if (saved && saved !== "null" && saved !== "undefined") {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (err) {
      console.error("Error reading cart during init:", err);
    }
    return [];
  });

  // 🔄 LOAD CART WHEN USER CHANGES
  // If user changes (login/logout), load that user's cart
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(`cart_${userId}`);
      if (savedCart && savedCart !== "null" && savedCart !== "undefined") {
        const parsed = JSON.parse(savedCart);
        setCart(Array.isArray(parsed) ? parsed : []);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error("Error parsing cart from localStorage:", error);
      setCart([]);
    }
  }, [userId]);

  // 💾 SAVE CART
  useEffect(() => {
    if (!Array.isArray(cart)) {
      console.error("Cart is not an array, skipping save");
      return;
    }
    try {
      localStorage.setItem(`cart_${userId}`, JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [cart, userId]);

  // ➕ ADD
  const addToCart = (plant) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === plant.id);

      if (exist) {
        return prev.map((item) =>
          item.id === plant.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...plant, qty: 1 }];
    });
  };

  // ❌ REMOVE
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🧹 CLEAR
  const clearCart = () => {
    setCart([]);
  };

  // 🔄 UPDATE
  const updateQty = (id, qty) => {
    if (qty < 1) return;

    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item)),
    );
  };

  // 💰 TOTAL
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
};
