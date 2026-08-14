"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -40% 0px",
      threshold: 0,
    };

    const intersectingSections = new Set<string>();

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          intersectingSections.add(entry.target.id);
        } else {
          intersectingSections.delete(entry.target.id);
        }
      });
      
      if (intersectingSections.size > 0) {
        // Find the most relevant intersecting section (could be multiple on screen)
        // We'll just take the latest one that entered, or iterate to find first
        setActiveSection(Array.from(intersectingSections)[0]);
      } else {
        setActiveSection("");
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ["about", "education", "projects", "skills", "contact", "hero"];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 10;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          maxWidth: "100%",
          zIndex: 110,
          transition: "all 0.3s ease",
          background: scrolled
            ? "rgba(8,11,20,0.75)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div
          className="container-base"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick("#hero"); }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.2rem",
              fontWeight: 800,
              color: "var(--text-primary)",
              textDecoration: "none",
              letterSpacing: "-0.02em",
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
              zIndex: 110,
            }}
          >
            <span style={{ color: "var(--brand)" }}>M</span>
            <span>GK</span>
          </a>

          {/* Desktop Nav Links */}
          <div
            className="mobile-hidden"
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "0.5rem",
              background: scrolled ? "rgba(255,255,255,0.03)" : "transparent",
              padding: scrolled ? "0.35rem" : "0",
              borderRadius: "12px",
              border: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
              transition: "all 0.3s ease",
            }}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  style={{
                    position: "relative",
                    padding: "0.45rem 1rem",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "rgba(123, 140, 222, 0.12)",
                        borderRadius: "8px",
                        border: "1px solid rgba(123, 140, 222, 0.2)",
                        zIndex: -1,
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* CTA + Mobile Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", zIndex: 110 }}>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="mobile-hidden btn-primary"
              style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}
            >
              Hire Me
            </motion.a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "0.6rem",
                cursor: "pointer",
                color: "var(--text-primary)",
                display: "none", // Managed by CSS
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay - OUTSIDE motion.nav to avoid backdrop-filter and transform containing-block bugs */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.85)",
                zIndex: 105,
              }}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "80%",
                maxWidth: "320px",
                background: "var(--bg-elevated)",
                zIndex: 106,
                padding: "6rem 2rem 2rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
                overflowX: "hidden",
                borderLeft: "1px solid var(--border)",
              }}
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    style={{
                      display: "block",
                      padding: "1rem 1.25rem",
                      fontSize: "1.1rem",
                      fontWeight: 500,
                      borderRadius: "12px",
                      color: isActive ? "var(--brand)" : "var(--text-secondary)",
                      textDecoration: "none",
                      background: isActive ? "rgba(123, 140, 222, 0.08)" : "transparent",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                className="btn-primary"
                style={{ marginTop: "2rem", width: "100%", justifyContent: "center", padding: "1rem" }}
              >
                Hire Me
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 767px) {
          .mobile-hidden { display: none !important; }
          nav button { display: flex !important; }
        }
        @media (min-width: 768px) {
          nav button { display: none !important; }
        }
      `}</style>
    </>
  );
}
