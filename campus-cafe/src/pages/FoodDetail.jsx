import { Link, useParams } from "react-router";
import { menu } from "../data/menu.js";

export default function FoodDetail({ onAddToCart }) {
  const { id } = useParams();
  const numericId = Number(id);
  const item = menu.find((entry) => entry.id === numericId);

  if (!item) {
    return (
      <section className="detail-container">
        <h1>Item not found</h1>
        <Link to="/menu" className="btn-secondary">
          Back to Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <div className="detail-img-wrapper">
        <img src={item.image} alt={item.name} className="detail-img" />
        {!item.available && <span className="sold-out-badge">Sold Out</span>}
      </div>

      <div className="detail-info">
        <span className="category-badge">{item.category}</span>
        <h1>
          {item.icon} {item.name}
        </h1>
        <p className="price">${item.price.toFixed(2)}</p>
        <p className="status-text">
          Status: {item.available ? "Available" : "Sold Out"}
        </p>

        <div className="detail-actions">
          <button
            type="button"
            disabled={!item.available}
            onClick={() => onAddToCart(item)}
          >
            {item.available ? "Add to Cart" : "Sold Out"}
          </button>
          <Link to="/menu" className="btn-secondary">
            Back to Menu
          </Link>
        </div>
      </div>
    </section>
  );
}