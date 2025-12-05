import Item from "./Item";

export default function ItemList({ items }) {
  return (
    <div className="item-list">
      {items.map(i => <Item key={i.id} item={i} />)}
    </div>
  );
}
