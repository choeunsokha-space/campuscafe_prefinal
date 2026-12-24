import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero-banner">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-tag">Western University</span>
        <h1>Campus Café</h1>
        <p>
          Skip the lunch queue! Browse today&apos;s fresh menu, build your order,
          and pick it up hot right on time.
        </p>
        <button
          type="button"
          className="btn-hero"
          onClick={() => navigate("/menu")}
        >
          Order Now
        </button>
      </div>
    </section>
  );
}