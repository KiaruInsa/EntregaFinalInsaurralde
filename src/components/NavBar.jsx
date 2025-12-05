import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <Link to="/">Tienda</Link>
      </div>
      <div className="links">
        <Link to="/categoria/ropa">Ropa</Link>
        <Link to="/categoria/accesorios">Accesorios</Link>
        <Link to="/categoria/ofertas">Ofertas</Link>
        <CartWidget />
      </div>
    </nav>
  );
}
