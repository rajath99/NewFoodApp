import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => setCartItems(prev => [...prev, item]);
  const removeFromCart = (id) =>
    setCartItems(prev => prev.filter(item => item.id !== id));
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook for easier consumption
export const useCart = () => useContext(CartContext);

// Export context directly
export { CartContext };
