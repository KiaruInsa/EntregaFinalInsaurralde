import { useState } from "react";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";

export default function ItemDetail({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(0);

  function handleAdd(quantity) {
    addItem({
      id: product.id,
      title: product.title || product.titulo,
      price: product.price || product.precio,
      stock: product.stock
    }, quantity);
    setQty(quantity);
    setAdded(true);
  }

  return (
    <div className="item-detail">
      <img src={product.image || '/placeholder.png'} alt={product.title || product.titulo} />
      <div className="detail-info">
        <h2>{product.title || product.titulo}</h2>
        <p className="price">${product.price || product.precio}</p>
        <p className="category">Categoría: {product.category}</p>
        <p className="description">{product.description}</p>
        <p className="stock">Stock: {product.stock}</p>
        {!added ? <ItemCount stock={product.stock} onAdd={handleAdd} /> : (
          <div className="after-add">
            <p>Agregaste {qty} unidad(es)</p>
            <a href="/cart" className="btn">Ir al carrito</a>
          </div>
        )}
      </div>
    </div>
  );
}
