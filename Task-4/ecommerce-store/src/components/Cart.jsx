export default function Cart({ items, onChange, onClear }) {
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);
  return (
    <aside className="cart" id="cart">
      <div className="cart-head">
        <h3>Your Cart</h3>
        <span className="badge">{count}</span>
      </div>
      {items.length === 0 ? (
        <div className="empty">
          <div>🛍</div>
          <strong>Your cart is empty</strong>
          <small>Add a product to see it here.</small>
        </div>
      ) : (
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <img src={i.thumbnail} alt="" />
              <div>
                <strong>{i.title}</strong>
                <small>${(i.price * i.qty).toFixed(2)}</small>
              </div>
              <div className="qty">
                <button aria-label={`Remove one ${i.title}`} onClick={() => onChange(i, -1)}>−</button>
                {i.qty}
                <button aria-label={`Add one ${i.title}`} onClick={() => onChange(i, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="total">
        <div>
          <small>Total amount</small>
          <b>${total ? total.toFixed(2) : 0}</b>
        </div>
        <small>{count} items</small>
      </div>
      <button className="clear" onClick={onClear} disabled={!count}>🗑 Clear Cart</button>
    </aside>
  );
}
