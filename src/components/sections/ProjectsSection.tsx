"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../../../config/data";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stackColorMap: Record<string, string> = {
  "Next.js": "rgba(255,255,255,0.07)",
  "TailwindCSS": "rgba(6,182,212,0.1)",
  "MySQL": "rgba(123,140,222,0.1)",
  "REST APIs": "rgba(167,139,250,0.1)",
  "ChromaDB": "rgba(245,158,11,0.1)",
  "RAG Pipelines": "rgba(94,205,201,0.1)",
  "Node.js": "rgba(51,153,51,0.1)",
  "FastAPI": "rgba(5,153,139,0.1)",
  "Supabase": "rgba(62,207,142,0.1)",
  "Python": "rgba(55,118,171,0.1)",
};

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section 
      id="projects" 
      style={{ 
        position: "relative", 
        overflow: "hidden", 
        minHeight: "100vh",
        padding: "4rem 0 8rem"
      }}
    >
      <div className="container-base">
        <div className="section-label" style={{ marginBottom: "0.75rem" }}>Projects</div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
            }}
          >
            Selected <span className="gradient-text">Work</span>
          </h2>
          <span style={{ fontSize: "0.9rem", color: "var(--text-muted)", fontWeight: 500 }}>
            {projects.length} curated projects
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                className="glass-card"
                style={{ 
                  cursor: "pointer",
                  padding: "0",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  border: isExpanded ? "1px solid rgba(123, 140, 222, 0.4)" : "1px solid var(--border)",
                  boxShadow: isExpanded ? "0 20px 40px rgba(0,0,0,0.3)" : "none",
                }}
                whileHover={{ 
                  y: -5,
                  borderColor: "rgba(123, 140, 222, 0.3)",
                  boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
                }}
              >
                {/* Project Thumbnail / Placeholder */}
                <div 
                  style={{ 
                    height: "160px", 
                    width: "100%", 
                    background: "rgba(123, 140, 222, 0.05)",
                    borderBottom: "1px solid var(--border)",
                    display: "grid",
                    placeItems: "center",
                    position: "relative",
                    overflow: "hidden"
                  }}
                >
                  <div 
                    style={{ 
                      position: "absolute", 
                      inset: 0, 
                      background: "linear-gradient(180deg, transparent 0%, rgba(8,11,20,0.4) 100%)",
                      zIndex: 1 
                    }} 
                  />
                  <div 
                    style={{ 
                      fontFamily: "var(--font-display)", 
                      fontSize: "2.5rem", 
                      fontWeight: 800, 
                      color: "rgba(123, 140, 222, 0.2)",
                      zIndex: 2,
                      letterSpacing: "-0.05em"
                    }}
                  >
                    {project.title.split(' ').map(n => n[0]).join('').slice(0, 3)}
                  </div>
                  
                  {/* Subtle decorative elements inside thumbnail */}
                  <div style={{ position: "absolute", top: "10%", right: "10%", width: "40px", height: "40px", borderRadius: "50%", background: "var(--brand-glow)", filter: "blur(20px)" }} />
                  <div style={{ position: "absolute", bottom: "10%", left: "10%", width: "60px", height: "60px", borderRadius: "50%", background: "rgba(94,205,201,0.05)", filter: "blur(25px)" }} />
                </div>

                <div style={{ padding: "1.5rem", position: "relative", zIndex: 1 }}>
                  {/* Card header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "0.75rem",
                      gap: "1rem",
                    }}
                  >
                    <div>
                      <motion.h3
                        layout="position"
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.15rem",
                          fontWeight: 700,
                          color: "var(--text-primary)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {project.title}
                      </motion.h3>
                      <motion.span
                        layout="position"
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--brand)",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          opacity: 0.9
                        }}
                      >
                        {project.role}
                      </motion.span>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        background: isExpanded ? "var(--brand)" : "rgba(255,255,255,0.05)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isExpanded ? "var(--bg-base)" : "var(--text-muted)",
                        flexShrink: 0,
                      }}
                    >
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M12 5v14M5 12h14"/>
                      </svg>
                    </motion.div>
                  </div>

                  {/* Stack badges */}
                  <motion.div
                    layout
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.4rem",
                      marginBottom: "1rem",
                    }}
                  >
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          padding: "0.2rem 0.6rem",
                          borderRadius: "6px",
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          background: stackColorMap[tech] || "rgba(255,255,255,0.05)",
                          color: "var(--text-secondary)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    layout
                    style={{
                      marginBottom: isExpanded ? "1.5rem" : "0",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.6,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: isExpanded ? "none" : 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {project.description}
                    </p>
                  </motion.div>

                  {/* Action buttons */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                        style={{
                          display: "flex",
                          gap: "0.75rem",
                          overflow: "hidden",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.repo || "#"}
                          target={project.repo ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="btn-outline"
                          style={{ 
                            padding: "0.5rem 1rem", 
                            fontSize: "0.8rem", 
                            flex: 1, 
                            justifyContent: "center",
                            opacity: project.repo ? 1 : 0.5,
                            cursor: project.repo ? "pointer" : "not-allowed"
                          }}
                        >
                          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                          </svg>
                          Repo
                        </a>
                        <a
                          href={project.demo || "#"}
                          target={project.demo ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="btn-primary"
                          style={{ 
                            padding: "0.5rem 1rem", 
                            fontSize: "0.8rem", 
                            flex: 1, 
                            justifyContent: "center",
                            opacity: project.demo ? 1 : 0.5,
                            cursor: project.demo ? "pointer" : "not-allowed"
                          }}
                        >
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                          </svg>
                          Live
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Footer hint */}
                  <motion.div
                    layout
                    style={{
                      marginTop: isExpanded ? "1rem" : "0.75rem",
                      fontSize: "0.7rem",
                      color: "var(--text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                    }}
                  >
                    <motion.span
                      animate={{ x: isExpanded ? 0 : [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {isExpanded ? "Click to collapse" : "Click to view details"}
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <style>{`
        .glass-card:hover .card-glow {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
