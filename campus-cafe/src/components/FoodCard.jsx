import { Link } from "react-router";

export default function FoodCard({ item, onAddToCart }) {
  return (
    <article className="card">
      <div className="card-img-wrapper">
        <img
          src={item.image}
          alt={item.name}
          className="card-img"
          loading="lazy"
        />
        {!item.available && <span className="sold-out-badge">Sold Out</span>}
        <span className="category-badge">{item.category}</span>
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <h3>
            {item.icon} {item.name}
          </h3>
        </div>
        <p className="price">${item.price.toFixed(2)}</p>

        <div className="card-actions">
          <Link to={`/menu/${item.id}`} className="btn-secondary">
            View details
          </Link>
          <button
            type="button"
            disabled={!item.available}
            onClick={() => onAddToCart(item)}
          >
            {item.available ? "Add to Cart" : "Sold Out"}
          </button>
        </div>
      </div>
    </article>
  );
}