import { useState } from "react";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [cart, setCart] = useState([]);

  function handleAddToCart(item) {
    if (!item.available) return;

    setCart((prevCart) => {
      const existing = prevCart.find((entry) => entry.id === item.id);
      if (existing) {
        return prevCart.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  }

  function handleUpdateQty(id, delta) {
    setCart((prevCart) =>
      prevCart
        .map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }

  function handleRemoveItem(id) {
    setCart((prevCart) => prevCart.filter((entry) => entry.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  const totalQty = cart.reduce((sum, entry) => sum + entry.qty, 0);

  return (
    <div className="app-shell">
      <Navbar totalQty={totalQty} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/menu"
            element={<Menu onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/menu/:id"
            element={<FoodDetail onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onUpdateQty={handleUpdateQty}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}