"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header-wrap">
      <div className="site-header">
        <Link className="profile-logo" href="/" aria-label="Gerald Hug home">
          <img
            src="/images/gerald-hero.webp"
            alt="Portrait of Gerald Hero C. Hug"
            width="200"
            height="200"
          />
        </Link>

        <div className="header-content">
          <div className="header-identity">
            <div>
              <p className="eyebrow">PERSONAL PORTFOLIO · ANGELES CITY</p>
              <Link href="/" className="brand-name">
                Gerald Hero C. Hug
              </Link>
              <p className="brand-subtitle">
                Customer Service Professional <span>·</span> Aspiring Web Developer
              </p>
            </div>
            <span className="header-note">
              <span className="status-dot" /> Open to learning and new opportunities
            </span>
          </div>

          <div className="nav-row">
            <button
              className="mobile-menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Close menu" : "Menu"}
              <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
            </button>

            <nav
              id="main-navigation"
              className={`main-navigation ${menuOpen ? "is-open" : ""}`}
              aria-label="Main navigation"
            >
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`nav-link ${active ? "active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
