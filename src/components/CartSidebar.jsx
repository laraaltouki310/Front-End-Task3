import React from "react";

export default function CartSidebar({
  cartItems,
  cartTotal,
  totalQuantity,
  onRemoveFromCart,
}) {
  return (
    <aside className="cart-column">
      {/* بطاقة السلة الرئيسية */}
      <div className="cart-card">
        <div className="cart-header">
          <span className="cart-title">🛒 Shopping Cart</span>
          {cartItems.length > 0 && (
            <button
              type="button"
              className="clear-all-btn"
              onClick={() => onRemoveFromCart(null)}
              title="Clear cart"
            >
              ✕
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart-text">Your cart is empty.</p>
        ) : (
          <ul className="cart-items-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item-row">
                <span className="cart-item-icon">{item.icon}</span>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.title}</div>
                  <div className="cart-item-price">${item.price.toFixed(2)}</div>
                </div>
                <button
                  type="button"
                  className="remove-item-btn"
                  onClick={() => onRemoveFromCart(item.id)}
                  aria-label={`Remove ${item.title}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-total-box">
          <div>
            <div className="total-label">Cart Total:</div>
            <div className="total-items-sub">Items: {totalQuantity}</div>
          </div>
          <div className="total-amount">${cartTotal.toFixed(2)}</div>
        </div>
      </div>

      {/* بطاقة إجمالي العناصر (Total items) */}
      <div className="summary-card">
        <h3 className="summary-title">Total items</h3>

        {cartItems.length === 0 ? (
          <p className="empty-summary-text">No items added yet.</p>
        ) : (
          <ul className="summary-list">
            {cartItems.map((item) => (
              <li key={item.id} className="summary-row">
                <span>{item.title}</span>
                <span className="summary-qty">{item.quantity}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}