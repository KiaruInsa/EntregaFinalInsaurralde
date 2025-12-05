import { useState } from "react";

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);
  function inc() { if (count < stock) setCount(c => c + 1); }
  function dec() { if (count > 1) setCount(c => c - 1); }
  return (
    <div className="item-count">
      <div className="controls">
        <button onClick={dec} className="small">-</button>
        <span className="count">{count}</span>
        <button onClick={inc} className="small">+</button>
      </div>
      <button className="btn" onClick={() => onAdd(count)} disabled={stock === 0}>Agregar al carrito</button>
      {stock === 0 && <div className="no-stock">Producto sin stock</div>}
    </div>
  );
}
