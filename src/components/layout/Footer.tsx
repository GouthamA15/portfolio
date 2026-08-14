"use client";

import { motion } from "framer-motion";
import { personalInfo, socialLinks } from "../../../config/data";

const GitHubIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const iconMap: Record<string, React.ReactNode> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "1rem 0",
        background: "rgba(8,11,20,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="container-base">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "2rem",
          }}
        >
          {/* Logo */}
          <div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
                fontWeight: 800,
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: "var(--brand)" }}>M</span>GK
            </span>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-muted)",
                // marginTop: "0.2rem",
                fontWeight: 500,
              }}
            >
              {personalInfo.location}
            </p>
          </div>

          {/* Social and Email links */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <motion.a
              whileHover={{ 
                y: -4, 
                color: "#EA4335", 
                borderColor: "rgba(234,67,53,0.4)", 
                background: "rgba(234,67,53,0.08)",
                boxShadow: "0 0 16px rgba(234,67,53,0.3)" 
              }}
              transition={{ duration: 0.15 }}
              href={`mailto:${personalInfo.email}`}
              title="Email"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-muted)",
                textDecoration: "none",
                transition: "all 0.15s ease",
              }}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </motion.a>
            {socialLinks.map((link) => {
              const brandColor = link.icon === "github" ? "#ffffff" : link.icon === "linkedin" ? "#0A66C2" : "var(--brand)";
              
              // Helper to parse hex and add opacity for RGBA glow/bg
              const hexToRgb = (hex: string) => {
                const h = hex.replace("#", "");
                const r = parseInt(h.substring(0, 2), 16) || 123;
                const g = parseInt(h.substring(2, 4), 16) || 140;
                const b = parseInt(h.substring(4, 6), 16) || 222;
                return `${r},${g},${b}`;
              };
              const rgbColor = link.icon === "github" ? "255,255,255" : link.icon === "linkedin" ? "10,102,194" : "123,140,222";

              return (
                <motion.a
                  key={link.label}
                  whileHover={{ 
                    y: -4, 
                    color: brandColor, 
                    borderColor: `rgba(${rgbColor},0.4)`, 
                    background: `rgba(${rgbColor},0.08)`,
                    boxShadow: `0 0 16px rgba(${rgbColor},0.3)`
                  }}
                  transition={{ duration: 0.15 }}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.label}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  {iconMap[link.icon]}
                </motion.a>
              );
            })}
          </div>

          {/* Copyright */}
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--text-muted)",
              fontWeight: 500,
            }}
          >
            © {year} <span style={{ color: "var(--text-secondary)" }}>Masna Goutham Kumar</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
