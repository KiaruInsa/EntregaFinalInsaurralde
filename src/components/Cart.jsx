import { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/firestoreService";

export default function Cart() {
  const { cart, removeItem, clearCart, totalQuantity, totalPrice } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);

  async function handleCheckout() {
    if (cart.length === 0) return;
    setLoading(true);
    const order = {
      buyer: { name: "Cliente", email: "cliente@example.com" },
      items: cart.map(p => ({ id: p.id, title: p.title, price: p.price, qty: p.qty })),
      total: totalPrice,
      createdAt: new Date()
    };
    try {
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (e) {
      setOrderId(null);
    } finally {
      setLoading(false);
    }
  }

  if (orderId) return <div className="center success">Compra realizada. ID: <strong>{orderId}</strong></div>;
  if (cart.length === 0) return <div className="center">Carrito vacío</div>;

  return (
    <div className="cart-page">
      <h2>Carrito</h2>
      <ul className="cart-list">
        {cart.map(p => (
          <li key={p.id} className="cart-item">
            <div>{p.title}</div>
            <div>{p.qty} x ${p.price}</div>
            <div>${p.qty * p.price}</div>
            <button className="small" onClick={() => removeItem(p.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <div>Total unidades: {totalQuantity}</div>
        <div>Total: ${totalPrice}</div>
      </div>
      <div className="actions">
        <button className="btn" onClick={handleCheckout} disabled={loading}>{loading ? "Generando orden..." : "Confirmar compra"}</button>
        <button className="btn ghost" onClick={clearCart}>Vaciar carrito</button>
      </div>
    </div>
  );
}
