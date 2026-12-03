import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import NavLogo from "../../assets/Nav_logo.png";
import signUpIcon from "../../assets/sign_up1.png";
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
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [signedUpUser, setSignedUpUser] = useState(() => {
    try {
      const saved = localStorage.getItem("crypto-basket_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [formError, setFormError] = useState("");

  const dialogRef = useRef(null);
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

  const openSignUpModal = () => {
    setFormError("");
    setMobileMenuOpen(false);
    dialogRef.current?.showModal();
  };

  const closeSignUpModal = () => {
    dialogRef.current?.close();
  };

  const handleDialogBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeSignUpModal();
    }
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail.includes("@")) {
      setFormError("Please enter your name and a valid email address.");
      return;
    }
    const profile = { name: trimmedName, email: trimmedEmail };
    setSignedUpUser(profile);
    try {
      localStorage.setItem("crypto-basket_user", JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
    setName("");
    setEmail("");
    setFormError("");
    closeSignUpModal();
  };

  const handleSignOut = () => {
    setSignedUpUser(null);
    try {
      localStorage.removeItem("crypto-basket_user");
    } catch {
      // Ignore storage errors
    }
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
          <li>
            <NavLink
              to="/pricing"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Pricing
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

          {signedUpUser ? (
            <button
              type="button"
              className="nav-cta nav-user-btn"
              onClick={handleSignOut}
              title={`Signed in locally as ${signedUpUser.email}. Click to sign out.`}
            >
              <span>{signedUpUser.name}</span>
              <span className="nav-signout-tag">Sign Out</span>
            </button>
          ) : (
            <button type="button" className="nav-cta" onClick={openSignUpModal}>
              <span>Sign Up</span>
              <img src={signUpIcon} alt="" aria-hidden="true" />
            </button>
          )}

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
          <li>
            <NavLink
              to="/pricing"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </NavLink>
          </li>
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className="signup-dialog"
        aria-labelledby="signup-dialog-title"
        onClick={handleDialogBackdropClick}
      >
        <div className="signup-dialog-card">
          <div className="signup-dialog-header">
            <h2 id="signup-dialog-title">Create Local Profile</h2>
            <button
              type="button"
              className="dialog-close-btn"
              aria-label="Close dialog"
              onClick={closeSignUpModal}
            >
              ✕
            </button>
          </div>
          <p className="signup-dialog-subtitle">
            Save your local preferences directly in your browser—no account server required.
          </p>
          <form onSubmit={handleSignUpSubmit} className="signup-form" noValidate>
            <label htmlFor="signup-name">Display Name</label>
            <input
              id="signup-name"
              type="text"
              placeholder="Satoshi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {formError && <p className="signup-error">{formError}</p>}
            <button type="submit" className="signup-submit-btn">
              Get Started
            </button>
          </form>
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
