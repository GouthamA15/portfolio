"use client";

import { motion } from "framer-motion";
import { personalInfo } from "../../../config/data";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const qualities = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0110 18.733V19a2 2 0 11-4 0v-.267c0-.851.31-1.671.875-2.312l.547-.547z" />
      </svg>
    ),
    title: "Problem Solving",
    text: "Approaching challenges with a first-principles mindset to find elegant, efficient solutions.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: "Product Thinking",
    text: "Balancing technical architecture with user experience to build products that truly resonate.",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Scalable Systems",
    text: "Prioritizing maintainability and clean code to ensure systems can grow alongside their users.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export default function AboutSection() {
  return (
    <section 
      id="about" 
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
        >
          About
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          {/* Main text */}
          <motion.div variants={itemVariants}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--h2-size)",
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
                marginBottom: "1.5rem",
              }}
            >
              Crafting software with{" "}
              <span className="gradient-text">Intent and Purpose</span>
            </h2>

            <div
              style={{
                fontSize: "var(--text-sm)",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                maxWidth: "800px",
                display: "flex",
                flexDirection: "column",
                gap: "var(--card-gap)"
              }}
            >
              <p>
                My approach to engineering isn&apos;t just about writing code; it&apos;s about 
                understanding the <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>problem at its core</span>. 
                I believe that the best systems are those that balance technical robustness with an 
                uncompromising focus on the human experience.
              </p>
              <p>
                I thrive on creating <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>maintainable, scalable architectures</span> that 
                don&apos;t just work today, but evolve gracefully. Whether I&apos;m optimizing a backend 
                pipeline or refining a user interaction, my goal is always to build software that is 
                as resilient as it is intuitive.
              </p>
            </div>
          </motion.div>

          {/* Qualities grid */}
          <motion.div
            variants={containerVariants}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "var(--card-gap)",
            }}
          >
            {qualities.map((q) => (
              <motion.div 
                key={q.title} 
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="glass-card" 
                style={{ padding: "var(--card-padding)" }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: "rgba(123,140,222,0.1)",
                    border: "1px solid rgba(123,140,222,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--brand)",
                    marginBottom: "var(--card-gap)",
                  }}
                >
                  {q.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--h3-size)",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {q.title}
                </h3>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                  {q.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
