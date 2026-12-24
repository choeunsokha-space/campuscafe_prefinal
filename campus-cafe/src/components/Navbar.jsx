import { NavLink } from "react-router";

export default function Navbar({ totalQty }) {
  return (
    <nav className="navbar">
      <div className="brand">Campus Café</div>
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/menu"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Menu
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Cart{totalQty > 0 && ` (${totalQty})`}
        </NavLink>
      </div>
    </nav>
  );
}