import { db } from "../firebase";
import { collection, getDocs, query, where, doc, getDoc, addDoc } from "firebase/firestore";

export async function getProducts() {
  const col = collection(db, "products");
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getProductsByCategory(categoryId) {
  const q = query(collection(db, "products"), where("category", "==", categoryId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getProductById(id) {
  const ref = doc(db, "products", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function createOrder(order) {
  const col = collection(db, "orders");
  const res = await addDoc(col, order);
  return res.id;
}
