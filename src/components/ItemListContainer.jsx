import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "./ItemList";
import { getProducts, getProductsByCategory } from "../services/firestoreService";

export default function ItemListContainer() {
  const { categoriaId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchData = async () => {
      try {
        const data = categoriaId ? await getProductsByCategory(categoriaId) : await getProducts();
        setItems(data || []);
      } catch (e) {
        setError("Error al cargar productos");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [categoriaId]);

  if (loading) return <div className="center">Cargando productos...</div>;
  if (error) return <div className="center error">{error}</div>;
  if (items.length === 0) return <div className="center">No se encontraron productos</div>;

  return <ItemList items={items} />;
}
