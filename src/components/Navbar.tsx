import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Menu", path: "/menu" },
  { label: "About", path: "/about" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-ink/10"
      style={{ background: "var(--color-surface-overlay)" }}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="font-heading text-xl font-bold tracking-editorial no-underline text-ink hover:text-ink"
          style={{ textDecoration: "none" }}
        >
          Matsu
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold uppercase tracking-wide no-underline transition-colors ${
                location.pathname === link.path
                  ? "text-terracotta"
                  : "text-muted hover:text-ink"
              }`}
              style={{ textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18088710822"
            className="btn-primary text-xs"
            style={{ textDecoration: "none", padding: "0.6rem 1.2rem" }}
          >
            <Phone size={13} />
            (808) 871-0822
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-ink/10 bg-surface px-6 py-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block py-3 text-lg font-heading no-underline ${
                location.pathname === link.path
                  ? "text-terracotta"
                  : "text-ink"
              }`}
              style={{ textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18088710822"
            className="btn-primary mt-4 w-full justify-center text-xs"
            style={{ textDecoration: "none" }}
          >
            <Phone size={13} />
            (808) 871-0822
          </a>
        </div>
      )}
    </header>
  );
}
