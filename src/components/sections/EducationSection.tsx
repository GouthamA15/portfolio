"use client";

import { motion } from "framer-motion";
import { education } from "../../../config/data";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export default function EducationSection() {
  return (
    <section 
      id="education" 
      style={{ 
        position: "relative", 
        overflow: "hidden", 
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        padding: "calc(var(--section-padding-y) - 2rem) 0 var(--section-padding-y)"
      }}
    >
      <div className="container-base">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label"
          style={{ marginBottom: "0.75rem" }}
        >
          Education
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--h2-size)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: "3rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "0 0.4rem",
            lineHeight: 1.1
          }}
        >
          <span>Academic</span> <span className="gradient-text">Journey</span>
        </motion.h2>

        {/* Timeline */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ maxWidth: "800px" }}
        >
          {education.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "0 2rem",
              }}
            >
              {/* Left: dot + line */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  paddingTop: "6px",
                }}
              >
                <motion.div
                  initial={item.current ? { scale: 0.8 } : {}}
                  animate={item.current ? { scale: [1, 1.2, 1] } : {}}
                  transition={item.current ? { duration: 2, repeat: Infinity } : {}}
                  className={`timeline-dot ${item.current ? "active" : ""}`}
                  style={{
                    background: item.current ? "var(--brand)" : "var(--text-muted)",
                    boxShadow: item.current
                      ? "0 0 0 4px rgba(123,140,222,0.2), 0 0 15px rgba(123,140,222,0.3)"
                      : "0 0 0 4px rgba(255,255,255,0.04)",
                  }}
                />
                {idx < education.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="timeline-line"
                    style={{ flex: 1, minHeight: "80px" }}
                  />
                )}
              </div>

              {/* Right: content */}
              <div style={{ paddingBottom: idx < education.length - 1 ? "calc(var(--card-gap) * 2)" : "0" }}>
                <motion.div 
                  whileHover={{ x: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card" 
                  style={{ 
                    padding: "var(--card-padding-sm)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.25rem",
                    position: "relative"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--h3-size)",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {item.degree}
                    </h3>
                    
                    <span
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        color: item.current ? "var(--brand)" : "var(--text-muted)",
                        textTransform: "uppercase",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "99px",
                        background: item.current ? "rgba(123,140,222,0.1)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${item.current ? "rgba(123,140,222,0.2)" : "rgba(255,255,255,0.05)"}`,
                      }}
                    >
                      {item.current ? "In Progress" : "Completed"}
                    </span>
                  </div>

                  <p
                    style={{
                      fontSize: "var(--text-sm)",
                      color: "var(--brand)",
                      fontWeight: 500,
                      opacity: 0.9,
                    }}
                  >
                    {item.institution}
                  </p>

                  <div 
                    style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "0.5rem",
                      marginTop: "0.25rem",
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      fontWeight: 500
                    }}
                  >
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {item.period}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
