export function Stats({ items }) {
  if (!items.length) {
    return (
      <p className="stats">
        <em>Start Adding Items to Your packing List.😍</em>
      </p>
    );
  }
  const num = items.length;
  const packed = items.filter((item) => item.packed).length;
  const percent = Math.round((packed / num) * 100);
  return (
    <footer className="stats">
      {num === packed ? (
        <em>You got everything.Ready to go.🛫</em>
      ) : (
        <em>
          You have {num} items in the list and You have already Packed {packed}{" "}
          ({percent}%)
        </em>
      )}
    </footer>
  );
}
