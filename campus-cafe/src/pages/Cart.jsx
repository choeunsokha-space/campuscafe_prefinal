import { useState } from "react";
import { Link } from "react-router";

export default function Cart({ cart, onUpdateQty, onRemoveItem, onClearCart }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!/^\d{9,10}$/.test(trimmedPhone)) {
      nextErrors.phone = "Phone number must be 9 to 10 digits.";
    }
    if (!pickupTime) {
      nextErrors.pickupTime = "Please choose a pickup time.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setConfirmation({
      name: trimmedName,
      time: pickupTime,
    });
    onClearCart();
    setName("");
    setPhone("");
    setPickupTime("");
  }

  if (confirmation) {
    return (
      <section className="confirmation">
        <div className="confirmation-badge" aria-hidden="true">
          ✓
        </div>
        <h1>Order Confirmed</h1>
        <p>
          Thank you, <strong>{confirmation.name}</strong>! Your order will be
          ready at <strong>{confirmation.time}</strong>.
        </p>
        <Link to="/menu" className="btn-secondary">
          Order more items
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section>
        <h1>Your Cart</h1>
        <p>Your cart is empty</p>
        <Link to="/menu" className="btn-secondary">
          Go to Menu
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Your Cart</h1>

      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <div>
              <strong>
                {item.icon} {item.name}
              </strong>
              <div className="muted">
                ${item.price.toFixed(2)} each · Subtotal: $
                {(item.price * item.qty).toFixed(2)}
              </div>
            </div>
            <div className="cart-controls">
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, -1)}
                aria-label={`Decrease quantity of ${item.name}`}
              >
                −
              </button>
              <span>{item.qty}</span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, 1)}
                aria-label={`Increase quantity of ${item.name}`}
              >
                +
              </button>
              <button type="button" onClick={() => onRemoveItem(item.id)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p className="cart-total">
        <strong>Total: ${totalPrice.toFixed(2)}</strong>
      </p>

      <form onSubmit={handleSubmit} className="order-form" noValidate>
        <h2>Pickup Details</h2>

        <div className="field">
          <label htmlFor="customer-name">Name</label>
          <input
            id="customer-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="customer-phone">Phone</label>
          <input
            id="customer-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        <div className="field">
          <label htmlFor="pickup-time">Pickup time</label>
          <select
            id="pickup-time"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          >
            <option value="">-- Select time --</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
          {errors.pickupTime && (
            <span className="error">{errors.pickupTime}</span>
          )}
        </div>

        <button type="submit">Place Order</button>
      </form>
    </section>
  );
}