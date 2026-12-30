"use client";
import { useState } from "react";

const links = ["about", "services", "why-us", "process", "contact"];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="menu-btn"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {links.map((l) => (
            <a
              key={l}
              href={`/#${l}`}
              className="mobile-link capitalize"
              onClick={() => setOpen(false)}
            >
              {l.replace("-", " ")}
            </a>
          ))}
          <a href="/#contact" className="btn mobile-cta" onClick={() => setOpen(false)}>
            Get Started
          </a>
        </nav>
      )}
    </div>
  );
}
