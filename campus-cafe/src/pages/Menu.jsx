import { useState } from "react";
import { menu } from "../data/menu.js";
import FoodCard from "../components/FoodCard.jsx";

export default function Menu({ onAddToCart }) {
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const filteredItems = menu.filter((item) =>
    item.name.toLowerCase().includes(query)
  );

  return (
    <section>
      <h1>Menu</h1>
      <div className="search-row">
        <label htmlFor="menu-search">Search food or drinks:</label>
        <input
          id="menu-search"
          type="text"
          value={search}
          placeholder="e.g. Fried Rice, Iced Coffee..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredItems.length === 0 ? (
        <p className="empty-msg">No food found</p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </section>
  );
}