import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addItem(item, qty) {
    setCart(prev => {
      const exists = prev.find(p => p.id === item.id);
      if (exists) {
        return prev.map(p => p.id === item.id ? { ...p, qty: Math.min(p.qty + qty, p.stock) } : p);
      }
      return [...prev, { ...item, qty }];
    });
  }

  function removeItem(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const totalQuantity = useMemo(() => cart.reduce((s, p) => s + p.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((s, p) => s + p.qty * p.price, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, totalQuantity, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}
