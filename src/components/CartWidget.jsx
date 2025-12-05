import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { totalQuantity } = useCart();
  return (
    <Link to="/cart" className="cart-widget">
      <span className="icon">🛒</span>
      {totalQuantity > 0 && <span className="count">{totalQuantity}</span>}
    </Link>
  );
}
