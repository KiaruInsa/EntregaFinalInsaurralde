import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/firestoreService";
import ItemDetail from "./ItemDetail";

export default function ItemDetailContainer() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchData = async () => {
      try {
        const p = await getProductById(id);
        if (!p) {
          setError("Producto no encontrado");
        } else {
          setProduct(p);
        }
      } catch (e) {
        setError("Error al cargar el producto");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="center">Cargando detalle...</div>;
  if (error) return <div className="center error">{error}</div>;

  return <ItemDetail product={product} />;
}
