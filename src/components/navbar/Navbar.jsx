import { useEffect, useId, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import NavLogo from "../../assets/Nav_logo.png";
import { useCoinContext } from "../context/coinContext";
import "./navbar.css";

const CURRENCY_OPTIONS = [
  { name: "usd", symbol: "$", label: "USD" },
  { name: "eur", symbol: "€", label: "EUR" },
  { name: "inr", symbol: "₹", label: "INR" },
];

const Navbar = () => {
  const { currency, setcurrency } = useCoinContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuId = useId();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCurrencyChange = (e) => {
    const selected = CURRENCY_OPTIONS.find((opt) => opt.name === e.target.value);
    setcurrency(selected || CURRENCY_OPTIONS[0]);
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <img src={NavLogo} className="nav-logo" alt="Crypto-Basket logo" />
        </Link>

        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/features"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Features
            </NavLink>
          </li>
        </ul>

        <div className="nav-right">
          <select
            aria-label="Select display currency"
            value={currency.name}
            onChange={handleCurrencyChange}
          >
            {CURRENCY_OPTIONS.map((opt) => (
              <option key={opt.name} value={opt.name}>
                {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="nav-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="menu-bar" />
            <span className="menu-bar" />
            <span className="menu-bar" />
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <ul id={mobileMenuId} className="nav-mobile-menu">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/features"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </NavLink>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
