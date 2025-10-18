import { useState } from "react";
import { Stats } from "./component/Stats";
import { Logo } from "./component/Logo";
import { Form } from "./component/Form";
import { PackingList } from "./component/PackingList";

export default function App() {
  const [items, setItems] = useState([]);
  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }
  function handlePacked(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleClear() {
    const confirmed = window.confirm("Are you sure to delete all Items?");
    if (confirmed) setItems([]);
  }
  return (
    <>
      <Logo />
      <Form onAddItem={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItem={handleDelete}
        onPackedItem={handlePacked}
        onClear={handleClear}
      />
      <Stats items={items} />
    </>
  );
}
