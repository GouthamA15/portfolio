"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { projects } from "../../../config/data";

// ─── Tech badge colors ────────────────────────────────────────────────────────
const BADGE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  "Next.js":          { bg: "rgba(255,255,255,0.07)", text: "#e2e8f0", border: "rgba(255,255,255,0.12)" },
  "TailwindCSS":      { bg: "rgba(6,182,212,0.12)",   text: "#67e8f9", border: "rgba(6,182,212,0.25)" },
  "MySQL":            { bg: "rgba(68,121,161,0.15)",   text: "#93c5fd", border: "rgba(68,121,161,0.3)" },
  "REST APIs":        { bg: "rgba(167,139,250,0.12)",  text: "#c4b5fd", border: "rgba(167,139,250,0.25)" },
  "ChromaDB":         { bg: "rgba(245,158,11,0.12)",   text: "#fcd34d", border: "rgba(245,158,11,0.25)" },
  "RAG Pipelines":    { bg: "rgba(94,205,201,0.12)",   text: "#5ecdc9", border: "rgba(94,205,201,0.25)" },
  "Web Scraping":     { bg: "rgba(251,146,60,0.12)",   text: "#fdba74", border: "rgba(251,146,60,0.25)" },
  "Embeddings":       { bg: "rgba(139,92,246,0.12)",   text: "#a78bfa", border: "rgba(139,92,246,0.25)" },
  "Node.js":          { bg: "rgba(51,153,51,0.12)",    text: "#86efac", border: "rgba(51,153,51,0.25)" },
  "FastAPI":          { bg: "rgba(5,153,139,0.12)",    text: "#5eead4", border: "rgba(5,153,139,0.25)" },
  "Supabase":         { bg: "rgba(62,207,142,0.12)",   text: "#6ee7b7", border: "rgba(62,207,142,0.25)" },
  "Python":           { bg: "rgba(55,118,171,0.12)",   text: "#93c5fd", border: "rgba(55,118,171,0.25)" },
  "PyPDF":            { bg: "rgba(220,38,38,0.12)",    text: "#fca5a5", border: "rgba(220,38,38,0.25)" },
  "Automation Tools": { bg: "rgba(245,158,11,0.12)",   text: "#fcd34d", border: "rgba(245,158,11,0.25)" },
  "TypeScript":       { bg: "rgba(49,120,198,0.12)",   text: "#93c5fd", border: "rgba(49,120,198,0.25)" },
  // ECG / ML stack
  "TensorFlow/Keras": { bg: "rgba(255,111,0,0.12)",    text: "#fdba74", border: "rgba(255,111,0,0.3)" },
  "CNN":              { bg: "rgba(139,92,246,0.12)",    text: "#c4b5fd", border: "rgba(139,92,246,0.25)" },
  "LSTM":             { bg: "rgba(99,102,241,0.12)",    text: "#a5b4fc", border: "rgba(99,102,241,0.25)" },
  "React":            { bg: "rgba(97,218,251,0.10)",    text: "#67e8f9", border: "rgba(97,218,251,0.25)" },
  "Vite":             { bg: "rgba(189,52,254,0.10)",    text: "#e879f9", border: "rgba(189,52,254,0.25)" },
  "Scikit-learn":     { bg: "rgba(249,115,22,0.12)",    text: "#fdba74", border: "rgba(249,115,22,0.25)" },
};

const DEFAULT_BADGE = { bg: "rgba(255,255,255,0.05)", text: "#94a3b8", border: "rgba(255,255,255,0.1)" };

// ─── Placeholder colours per project ─────────────────────────────────────────
const PLACEHOLDER_ACCENTS: Record<string, string> = {
  "kucet-cms":             "#7B8CDE",
  "campus-chatbot":        "#5ECDC9",
  "earlyrish":             "#3ECF8E",
  "bulk-cert":             "#F59E0B",
  "multiclient-dashboard": "#7B8CDE",
};

// ─── Icons ────────────────────────────────────────────────────────────────────
const IconGitHub = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const IconExternalLink = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
  </svg>
);

const IconChevronDown = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 9l6 6 6-6"/>
  </svg>
);

const IconClose = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
);

// ─── Subcomponents ────────────────────────────────────────────────────────────

function TechBadge({ tech }: { tech: string }) {
  const colors = BADGE_COLORS[tech] ?? DEFAULT_BADGE;
  return (
    <span style={{
      padding: "0.2rem 0.55rem",
      borderRadius: "5px",
      fontSize: "0.7rem",
      fontWeight: 600,
      letterSpacing: "0.02em",
      background: colors.bg,
      color: colors.text,
      border: `1px solid ${colors.border}`,
      whiteSpace: "nowrap",
    }}>
      {tech}
    </span>
  );
}

function ProjectPlaceholder({ projectId, title }: { projectId: string; title: string }) {
  const accent = PLACEHOLDER_ACCENTS[projectId] ?? "#7B8CDE";
  const initials = title.split(" ").map(n => n[0]).join("").slice(0, 3).toUpperCase();
  return (
    <div style={{
      width: "100%",
      height: "100%",
      position: "relative",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: `radial-gradient(ellipse at 60% 40%, ${accent}18 0%, transparent 65%), #0d1120`,
    }}>
      {/* Subtle grid lines */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${accent}0a 1px, transparent 1px), linear-gradient(90deg, ${accent}0a 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }} />
      {/* Decorative orbs */}
      <div style={{ position: "absolute", top: "15%", right: "15%", width: 56, height: 56, borderRadius: "50%", background: accent, opacity: 0.06, filter: "blur(18px)" }} />
      <div style={{ position: "absolute", bottom: "20%", left: "12%", width: 72, height: 72, borderRadius: "50%", background: accent, opacity: 0.04, filter: "blur(22px)" }} />
      {/* Initials */}
      <span style={{
        position: "relative",
        fontFamily: "var(--font-display)",
        fontSize: "clamp(2rem, 6vw, 2.8rem)",
        fontWeight: 800,
        letterSpacing: "-0.06em",
        color: accent,
        opacity: 0.18,
      }}>
        {initials}
      </span>
    </div>
  );
}

function ActionButtons({ project }: { project: typeof projects[number] }) {
  const hasGithub = Boolean(project.github);
  const hasLive = Boolean(project.live);
  if (!hasGithub && !hasLive) return null;
  return (
    <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", position: "relative", zIndex: 10 }}>
      {hasLive && (
        <a
          href={project.live!}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ padding: "0.55rem 1.1rem", fontSize: "0.8rem", gap: "0.4rem", minHeight: 44 }}
        >
          <IconExternalLink />
          Live Demo
        </a>
      )}
      {hasGithub && (
        <a
          href={project.github!}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
          style={{ padding: "0.55rem 1.1rem", fontSize: "0.8rem", gap: "0.4rem", minHeight: 44 }}
        >
          <IconGitHub />
          GitHub
        </a>
      )}
    </div>
  );
}

// ─── Main card ────────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  isExpanded,
  onToggle,
}: {
  project: typeof projects[number];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const visibleStack = isExpanded ? project.stack : project.stack.slice(0, 4);
  const hiddenCount = project.stack.length - 4;

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-expanded={isExpanded}
      className="project-card"
      style={{
        background: "var(--bg-elevated)",
        border: `1px solid ${isExpanded ? "rgba(123,140,222,0.35)" : "var(--border)"}`,
        borderRadius: "14px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "border-color 250ms ease-out, box-shadow 250ms ease-out",
        boxShadow: isExpanded ? "0 0 0 1px rgba(123,140,222,0.15), 0 16px 40px rgba(0,0,0,0.25)" : "none",
      }}
    >
      {/* ── Thumbnail (clickable toggle zone) ── */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`${project.title} – click to ${isExpanded ? "collapse" : "expand"}`}
        onClick={onToggle}
        onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); }}}
        style={{ position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden", flexShrink: 0, cursor: "pointer" }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
            style={{ objectFit: "cover", transition: "filter 250ms ease-out" }}
            className="project-thumb-img"
          />
        ) : (
          <ProjectPlaceholder projectId={project.id} title={project.title} />
        )}
        {/* Bottom gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, transparent 55%, rgba(13,17,32,0.7) 100%)",
          pointerEvents: "none",
        }} />
      </div>

      {/* ── Card body ── */}
      <div style={{ padding: "var(--card-padding)", display: "flex", flexDirection: "column", gap: "0.75rem", flex: 1 }}>

        {/* Title row + toggle icon (clickable toggle zone) */}
        <div
          role="button"
          tabIndex={-1}
          onClick={onToggle}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", cursor: "pointer" }}
        >
          <div>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--h3-size)",
              fontWeight: 700,
              color: "var(--text-primary)",
              lineHeight: 1.3,
              marginBottom: "0.3rem",
            }}>
              {project.title}
            </h3>
            <span style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
              color: "var(--brand)",
              opacity: 0.9,
            }}>
              {project.role}
            </span>
          </div>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "8px",
              background: isExpanded ? "var(--brand)" : "rgba(255,255,255,0.06)",
              border: `1px solid ${isExpanded ? "transparent" : "rgba(255,255,255,0.08)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: isExpanded ? "#0d1120" : "var(--text-muted)",
              flexShrink: 0,
              transition: "background 250ms ease-out, color 250ms ease-out, transform 250ms ease-out",
              transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            }}
            aria-hidden="true"
          >
            {isExpanded ? <IconClose /> : <IconChevronDown />}
          </div>
        </div>

        {/* Tech badges (always visible, limited to 4 in collapsed) */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
          {visibleStack.map(tech => <TechBadge key={tech} tech={tech} />)}
          {!isExpanded && hiddenCount > 0 && (
            <span style={{
              padding: "0.2rem 0.55rem",
              borderRadius: "5px",
              fontSize: "0.7rem",
              fontWeight: 600,
              color: "var(--text-muted)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}>
              +{hiddenCount} more
            </span>
          )}
        </div>

        {/* Expanded details — plain div, no onClick interceptors, links work natively */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ paddingTop: "0.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Description */}
                <p style={{
                  fontSize: "var(--text-sm)",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}>
                  {project.description}
                </p>

                {/* Action buttons */}
                <ActionButtons project={project} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      style={{ position: "relative", padding: "var(--section-padding-y) 0 calc(var(--section-padding-y) + 2rem)" }}
    >
      <div className="container-base">
        <div className="section-label" style={{ marginBottom: "0.75rem" }}>Projects</div>
        <div style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "2.5rem",
          flexWrap: "wrap",
          gap: "1rem",
        }}>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--h2-size)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0 0.4rem",
            lineHeight: 1.1
          }}>
            <span>Selected</span> <span className="gradient-text">Work</span>
          </h2>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500 }}>
            {projects.length} curated projects
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
          gap: "var(--card-gap)",
          alignItems: "start",
        }}>
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={expandedId === project.id}
              onToggle={() => handleToggle(project.id)}
            />
          ))}
        </div>
      </div>

      <style>{`
        .project-card:hover {
          border-color: rgba(123,140,222,0.28) !important;
          box-shadow: 0 0 0 1px rgba(123,140,222,0.1) !important;
        }
        .project-card:focus-visible {
          outline: 2px solid var(--brand);
          outline-offset: 3px;
        }
        .project-card:hover .project-thumb-img {
          filter: brightness(1.08);
        }
      `}</style>
    </section>
  );
}
