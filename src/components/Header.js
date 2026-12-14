import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import mark from "../assets/opt/mark-small.webp";

const links = [
  { to: "/about", label: "About" },
  { to: "/growth-and-development", label: "Growth & Development" },
  { to: "/health-and-wellness", label: "Health & Wellness" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="wrap site-header__in">
        <Link to="/" className="brand" aria-label="Roots Occupational Therapy, home">
          <img src={mark} alt="" width="30" height="40" />
          <span className="brand__name">Roots</span>
          <span className="brand__sub">Occupational Therapy</span>
        </Link>
        <button
          type="button"
          className="navtoggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav nav--open" : "nav"} aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "is-active" : "")}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--small">
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
