import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/firestoreService";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [orderId, setOrderId] = useState(null);

  async function submit() {
    if (cart.length === 0) return;
    const order = {
      buyer: { name: "Cliente", email: "cliente@example.com" },
      items: cart.map(p => ({ id: p.id, title: p.title, price: p.price, qty: p.qty })),
      total: totalPrice,
      createdAt: new Date()
    };
    const id = await createOrder(order);
    setOrderId(id);
    clearCart();
  }

  if (orderId) return <div className="center success">Orden creada: <strong>{orderId}</strong></div>;

  return (
    <div className="center">
      <button className="btn" onClick={submit}>Generar orden</button>
    </div>
  );
}
