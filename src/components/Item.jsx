import { Link } from "react-router-dom";

export default function Item({ item }) {
  return (
    <div className="item-card">
      <img src={item.image || '/placeholder.png'} alt={item.title || item.titulo} />
      <h3>{item.title || item.titulo}</h3>
      <p className="price">${item.price || item.precio}</p>
      <Link to={`/item/${item.id}`} className="btn">Ver detalle</Link>
    </div>
  );
}
