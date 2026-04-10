import { NavLink, Link } from "react-router-dom";
import Navbar from "./Navbar";

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <div className="announcement-bar">
        <p>Admissions open for 2026-27. Visit campus at 123 Scholar Avenue, Knowledge City.</p>
      </div>
      <div className="header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark">RP</span>
          <span className="brand-copy">
            <strong>Redstone Public School</strong>
            <span>123 Scholar Avenue, Knowledge City</span>
          </span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <Navbar menuOpen={menuOpen} />
        <NavLink className="header-cta" to="/contact">
          Visit Campus
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
