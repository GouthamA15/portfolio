"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { projects } from "../../../config/data";

// ─── Tech badge colors ────────────────────────────────────────────────────────
const BADGE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  "Next.js":            { bg: "rgba(255,255,255,0.07)", text: "#e2e8f0", border: "rgba(255,255,255,0.12)" },
  "TailwindCSS":        { bg: "rgba(6,182,212,0.12)",   text: "#67e8f9", border: "rgba(6,182,212,0.25)" },
  "MySQL":              { bg: "rgba(68,121,161,0.15)",  text: "#93c5fd", border: "rgba(68,121,161,0.3)" },
  "REST APIs":          { bg: "rgba(167,139,250,0.12)", text: "#c4b5fd", border: "rgba(167,139,250,0.25)" },
  "ChromaDB":           { bg: "rgba(245,158,11,0.12)",  text: "#fcd34d", border: "rgba(245,158,11,0.25)" },
  "RAG Pipelines":      { bg: "rgba(94,205,201,0.12)",  text: "#5ecdc9", border: "rgba(94,205,201,0.25)" },
  "Web Scraping":       { bg: "rgba(251,146,60,0.12)",  text: "#fdba74", border: "rgba(251,146,60,0.25)" },
  "Embeddings":         { bg: "rgba(139,92,246,0.12)",  text: "#a78bfa", border: "rgba(139,92,246,0.25)" },
  "Node.js":            { bg: "rgba(51,153,51,0.12)",   text: "#86efac", border: "rgba(51,153,51,0.25)" },
  "FastAPI":            { bg: "rgba(5,153,139,0.12)",   text: "#5eead4", border: "rgba(5,153,139,0.25)" },
  "Supabase":           { bg: "rgba(62,207,142,0.12)",  text: "#6ee7b7", border: "rgba(62,207,142,0.25)" },
  "Python":             { bg: "rgba(55,118,171,0.12)",  text: "#93c5fd", border: "rgba(55,118,171,0.25)" },
  "PyPDF":              { bg: "rgba(220,38,38,0.12)",   text: "#fca5a5", border: "rgba(220,38,38,0.25)" },
  "Automation Tools":   { bg: "rgba(245,158,11,0.12)",  text: "#fcd34d", border: "rgba(245,158,11,0.25)" },
  "TypeScript":         { bg: "rgba(49,120,198,0.12)",  text: "#93c5fd", border: "rgba(49,120,198,0.25)" },
  "TensorFlow/Keras":   { bg: "rgba(255,111,0,0.12)",   text: "#fdba74", border: "rgba(255,111,0,0.3)" },
  "CNN":                { bg: "rgba(139,92,246,0.12)",  text: "#c4b5fd", border: "rgba(139,92,246,0.25)" },
  "LSTM":               { bg: "rgba(99,102,241,0.12)",  text: "#a5b4fc", border: "rgba(99,102,241,0.25)" },
  "React":              { bg: "rgba(97,218,251,0.10)",  text: "#67e8f9", border: "rgba(97,218,251,0.25)" },
  "Vite":               { bg: "rgba(189,52,254,0.10)",  text: "#e879f9", border: "rgba(189,52,254,0.25)" },
  "Scikit-learn":       { bg: "rgba(249,115,22,0.12)",  text: "#fdba74", border: "rgba(249,115,22,0.25)" },
  "MCP":                { bg: "rgba(94,205,201,0.12)",  text: "#5eead4", border: "rgba(94,205,201,0.25)" },
  "SQL":                { bg: "rgba(68,121,161,0.15)",  text: "#93c5fd", border: "rgba(68,121,161,0.3)" },
  "AI Agents":          { bg: "rgba(139,92,246,0.12)",  text: "#c4b5fd", border: "rgba(139,92,246,0.25)" },
  "Security Proxy":     { bg: "rgba(16,185,129,0.12)",  text: "#6ee7b7", border: "rgba(16,185,129,0.25)" },
  "Streaming Platform": { bg: "rgba(249,115,22,0.12)",  text: "#fdba74", border: "rgba(249,115,22,0.25)" },
  "API Proxy":          { bg: "rgba(56,189,248,0.12)",  text: "#7dd3fc", border: "rgba(56,189,248,0.25)" },
  "Responsive UI":      { bg: "rgba(167,139,250,0.12)", text: "#c4b5fd", border: "rgba(167,139,250,0.25)" },
};

const DEFAULT_BADGE = { bg: "rgba(255,255,255,0.05)", text: "#94a3b8", border: "rgba(255,255,255,0.1)" };

const PLACEHOLDER_ACCENTS: Record<string, string> = {
  "queryguard":     "#5ECDC9",
  "yepoo-stream":   "#F97316",
  "kucet-cms":      "#7B8CDE",
  "campus-chatbot": "#5ECDC9",
  "ecg-ml":         "#A78BFA",
  "earlyrisk":      "#3ECF8E",
};

const TAB_LABELS: Record<string, string> = {
  "queryguard":     "QueryGuard",
  "yepoo-stream":   "Yepoo-Stream",
  "kucet-cms":      "KUCET CMS",
  "campus-chatbot": "Campus Chatbot",
  "ecg-ml":         "ECG Analyzer",
  "earlyrisk":      "Earlyrisk.ai",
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

const IconArrowLeft = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6"/>
  </svg>
);

const IconArrowRight = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
);

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getCircularOffset(index: number, active: number, total: number): number {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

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
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${accent}0a 1px, transparent 1px), linear-gradient(90deg, ${accent}0a 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }} />
      <span style={{
        position: "relative",
        fontFamily: "var(--font-display)",
        fontSize: "clamp(2rem, 6vw, 2.8rem)",
        fontWeight: 800,
        letterSpacing: "-0.06em",
        color: accent,
        opacity: 0.2,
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
          draggable={false}
          className="btn-primary"
          style={{ padding: "0.55rem 1.1rem", fontSize: "0.8rem", gap: "0.4rem", minHeight: 42 }}
        >
          <IconExternalLink />
          Live Link
        </a>
      )}
      {hasGithub && (
        <a
          href={project.github!}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          className="btn-outline"
          style={{ padding: "0.55rem 1.1rem", fontSize: "0.8rem", gap: "0.4rem", minHeight: 42 }}
        >
          <IconGitHub />
          GitHub
        </a>
      )}
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function ProjectsSection() {
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [stageHeight, setStageHeight] = useState(410);

  const stageViewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeCardRef = useRef<HTMLElement | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const didDragRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const pendingDragXRef = useRef(0);
  const wheelLockRef = useRef(0);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  // Track viewport size for responsive 3D spacing (desktop vs mobile)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Measure active card height so the 3D stage smoothly expands/collapses with it
  useEffect(() => {
    const el = activeCardRef.current;
    if (!el) return;
    const measure = () => {
      const nextHeight = Math.ceil(el.offsetHeight);
      if (nextHeight > 0) setStageHeight(prev => (Math.abs(prev - nextHeight) <= 1 ? prev : nextHeight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeIndex, expandedId, isMobile]);

  // Cleanup pending rAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  // Smoothly scroll ONLY the horizontal pill bar to center the active tab on any screen
  useEffect(() => {
    const container = tabsRef.current;
    const btn = tabButtonRefs.current[activeIndex];
    if (!container || !btn) return;
    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const targetLeft =
      container.scrollLeft +
      (btnRect.left - containerRect.left) -
      container.clientWidth / 2 +
      btnRect.width / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIndex]);

  const goTo = useCallback((nextIndex: number) => {
    const normalized = ((nextIndex % total) + total) % total;
    setActiveIndex(normalized);
    setExpandedId(prev => {
      const targetId = projects[normalized].id;
      return prev === targetId ? prev : null;
    });
  }, [total]);

  const step = useCallback((dir: -1 | 1) => {
    goTo(activeIndex + dir);
  }, [activeIndex, goTo]);

  // Smooth horizontal trackpad/wheel scrolling on the 3D stage
  useEffect(() => {
    const el = stageViewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < 380) return;
      wheelLockRef.current = now;
      const next = ((activeIndexRef.current + (e.deltaX > 0 ? 1 : -1)) % total + total) % total;
      setActiveIndex(next);
      setExpandedId(null);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [total]);

  const flushDragX = useCallback((value: number) => {
    pendingDragXRef.current = value;
    if (rafIdRef.current !== null) return;
    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = null;
      stageRef.current?.style.setProperty("--drag-x", `${pendingDragXRef.current}px`);
    });
  }, []);

  const resetDragVisuals = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    pendingDragXRef.current = 0;
    const stage = stageRef.current;
    if (stage) {
      stage.removeAttribute("data-dragging");
      stage.style.setProperty("--drag-x", "0px");
    }
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || e.pointerId !== start.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!didDragRef.current) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      // Let vertical scroll win on touch devices
      if (Math.abs(dy) > Math.abs(dx)) {
        dragStartRef.current = null;
        return;
      }
      didDragRef.current = true;
      stageRef.current?.setAttribute("data-dragging", "true");
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
    const clamped = Math.max(-180, Math.min(180, dx * 0.85));
    flushDragX(clamped);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || e.pointerId !== start.pointerId) return;
    const dx = e.clientX - start.x;
    dragStartRef.current = null;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }
    resetDragVisuals();
    const threshold = isMobile ? 36 : 48;
    if (didDragRef.current && Math.abs(dx) > threshold) {
      step(dx < 0 ? 1 : -1);
    }
    // Clear drag flag after the click event tick
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 0);
  };

  const handleCardActivate = (index: number, projectId: string) => {
    if (didDragRef.current) return;
    if (index !== activeIndex) {
      goTo(index);
      return;
    }
    setExpandedId(prev => (prev === projectId ? null : projectId));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("input, textarea")) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  return (
    <section
      id="projects"
      style={{
        position: "relative",
        padding: "var(--section-padding-y) 0 calc(var(--section-padding-y) + 2rem)",
        overflowX: "clip",
      }}
    >
      {/* Header */}
      <div className="container-base">
        <div className="section-label" style={{ marginBottom: "0.75rem" }}>Projects</div>
        <div style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "1.75rem",
          flexWrap: "wrap",
          gap: "0.75rem",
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
            lineHeight: 1.1,
          }}>
            <span>Selected</span> <span className="gradient-text">Work</span>
          </h2>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500 }}>
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} curated projects
          </span>
        </div>

        {/* Horizontally scrollable project selector tabs */}
        <div
          ref={tabsRef}
          className="coverflow-tabs"
          role="tablist"
          aria-label="Project selector tabs"
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                ref={el => { tabButtonRefs.current[index] = el; }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(index)}
                className={`coverflow-tab${isActive ? " is-active" : ""}`}
              >
                {TAB_LABELS[project.id] ?? project.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Coverflow Stage */}
      <div
        ref={stageViewportRef}
        className="coverflow-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects 3D carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {/* Blurry / faded outer edges */}
        <div className="coverflow-edge coverflow-edge-left" aria-hidden="true" />
        <div className="coverflow-edge coverflow-edge-right" aria-hidden="true" />

        <div
          ref={stageRef}
          className="coverflow-stage"
          style={{
            height: `${stageHeight + (isMobile ? 28 : 56)}px`,
            transition: "height 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {projects.map((project, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isExpanded = isActive && expandedId === project.id;
            const visibleStack = isExpanded ? project.stack : project.stack.slice(0, 4);
            const hiddenCount = project.stack.length - 4;

            // Compute GPU-composited 3D transform for each position (drag driven by --drag-x)
            const dragFactor = isActive ? 1 : 0.42;
            let tx = 0;
            let tz = 0;
            let scale = 1;
            let rotY = 0;
            let opacity = 1;
            let zIndex = 30;

            if (isMobile) {
              if (absOffset === 0) {
                tx = 0; scale = 1; opacity = 1; zIndex = 30;
              } else if (absOffset === 1) {
                tx = offset * 62; scale = 0.84; opacity = 0.58; zIndex = 20;
              } else {
                tx = offset * 92; scale = 0.72; opacity = 0; zIndex = 5;
              }
            } else {
              if (absOffset === 0) {
                tx = 0; tz = 0; scale = 1; rotY = 0; opacity = 1; zIndex = 30;
              } else if (absOffset === 1) {
                tx = offset * 62; tz = -90; scale = 0.86; rotY = -offset * 9; opacity = 0.82; zIndex = 20;
              } else if (absOffset === 2) {
                tx = offset * 108; tz = -180; scale = 0.73; rotY = -offset * 14; opacity = 0.5; zIndex = 10;
              } else {
                tx = offset * 128; tz = -250; scale = 0.64; rotY = -Math.sign(offset) * 18; opacity = 0; zIndex = 0;
              }
            }

            const transform = isMobile
              ? `translate3d(-50%, -50%, 0) translate3d(calc(${tx}% + var(--drag-x, 0px) * ${dragFactor}), 0, 0) scale(${scale})`
              : `translate3d(-50%, -50%, 0) translate3d(calc(${tx}% + var(--drag-x, 0px) * ${dragFactor}), 0, ${tz}px) rotateY(${rotY}deg) scale(${scale})`;

            const isHidden = isMobile ? absOffset > 1 : absOffset > 2;

            return (
              <article
                key={project.id}
                ref={isActive ? activeCardRef : null}
                aria-hidden={isHidden}
                aria-expanded={isExpanded}
                onClick={() => handleCardActivate(index, project.id)}
                className={`coverflow-card${isActive ? " is-active" : ""}${absOffset === 1 ? " is-near" : ""}${absOffset >= 2 ? " is-far" : ""}`}
                style={{
                  transform,
                  opacity,
                  zIndex,
                  pointerEvents: isHidden ? "none" : "auto",
                  visibility: isHidden ? "hidden" : "visible",
                  willChange: isHidden ? "auto" : "transform, opacity",
                }}
              >
                {/* Thumbnail */}
                <div style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16/9",
                  overflow: "hidden",
                  flexShrink: 0,
                }}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      draggable={false}
                      sizes="(max-width: 767px) 84vw, 460px"
                      style={{ objectFit: "cover", userSelect: "none" }}
                      priority={index < 2}
                    />
                  ) : (
                    <ProjectPlaceholder projectId={project.id} title={project.title} />
                  )}
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to bottom, transparent 48%, rgba(13,17,32,0.88) 100%)",
                    pointerEvents: "none",
                  }} />
                </div>

                {/* Card body */}
                <div style={{
                  padding: isMobile ? "1rem 1.1rem 1.15rem" : "1.2rem 1.4rem 1.35rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.7rem",
                }}>
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "0.85rem",
                  }}>
                    <div style={{ minWidth: 0 }}>
                      <h3 style={{
                        fontFamily: "var(--font-display)",
                        fontSize: isMobile ? "1.02rem" : "1.2rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        lineHeight: 1.25,
                        marginBottom: "0.25rem",
                      }}>
                        {project.title}
                      </h3>
                      <span style={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "var(--brand)",
                        opacity: 0.92,
                      }}>
                        {project.role}
                      </span>
                    </div>

                    {isActive && (
                      <button
                        type="button"
                        aria-label={isExpanded ? `Collapse ${project.title}` : `Expand ${project.title}`}
                        onClick={e => {
                          e.stopPropagation();
                          setExpandedId(prev => (prev === project.id ? null : project.id));
                        }}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "999px",
                          background: isExpanded ? "var(--brand)" : "rgba(255,255,255,0.07)",
                          border: `1px solid ${isExpanded ? "transparent" : "rgba(255,255,255,0.12)"}`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: isExpanded ? "#080b14" : "var(--text-primary)",
                          flexShrink: 0,
                          cursor: "pointer",
                          transition: "background 220ms ease, color 220ms ease, transform 220ms ease",
                          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        {isExpanded ? <IconClose /> : <IconChevronDown />}
                      </button>
                    )}
                  </div>

                  {/* Tech badges */}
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

                  {/* Expanded details on active card */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <div style={{ paddingTop: "0.25rem", display: "flex", flexDirection: "column", gap: "0.95rem" }}>
                          <p style={{
                            fontSize: "var(--text-sm)",
                            color: "var(--text-secondary)",
                            lineHeight: 1.65,
                          }}>
                            {project.description}
                          </p>
                          <ActionButtons project={project} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Soft darkening veil on recessed side cards */}
                {!isActive && (
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "inherit",
                      background: absOffset === 1
                        ? "rgba(8, 11, 20, 0.3)"
                        : "rgba(8, 11, 20, 0.55)",
                      pointerEvents: "none",
                      transition: "background 400ms ease",
                    }}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom circular arrow controls (matches reference layout) */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.75rem",
        marginTop: "1rem",
      }}>
        <button
          type="button"
          className="coverflow-nav-btn"
          onClick={() => step(-1)}
          aria-label="Previous project"
        >
          <IconArrowLeft />
        </button>
        <button
          type="button"
          className="coverflow-nav-btn"
          onClick={() => step(1)}
          aria-label="Next project"
        >
          <IconArrowRight />
        </button>
      </div>

      <style>{`
        /* Horizontally scrollable pill selector tabs */
        .coverflow-tabs {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.55rem;
          overflow-x: auto;
          overflow-y: hidden;
          overscroll-behavior-x: contain;
          padding: 0.25rem 0.25rem 0.65rem;
          margin-bottom: 1.25rem;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x proximity;
          scrollbar-width: thin;
          scrollbar-color: rgba(123,140,222,0.3) transparent;
        }
        .coverflow-tabs::-webkit-scrollbar {
          height: 4px;
        }
        .coverflow-tabs::-webkit-scrollbar-track {
          background: transparent;
        }
        .coverflow-tabs::-webkit-scrollbar-thumb {
          background: rgba(123,140,222,0.28);
          border-radius: 999px;
        }
        .coverflow-tab {
          flex: 0 0 auto;
          scroll-snap-align: center;
          padding: 0.45rem 1.05rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.01em;
          white-space: nowrap;
          background: rgba(255,255,255,0.03);
          color: var(--text-secondary);
          border: 1px solid var(--border);
          cursor: pointer;
          transition: background 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
        }
        .coverflow-tab:hover {
          color: var(--text-primary);
          border-color: rgba(123,140,222,0.4);
          background: rgba(123,140,222,0.08);
        }
        .coverflow-tab.is-active {
          background: var(--brand);
          color: #080b14;
          font-weight: 600;
          border-color: var(--brand);
          box-shadow: 0 4px 18px rgba(123,140,222,0.35);
        }

        /* 3D Coverflow Stage */
        .coverflow-viewport {
          position: relative;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          overflow: hidden;
          touch-action: pan-y;
          overscroll-behavior-x: contain;
          user-select: none;
          outline: none;
        }
        .coverflow-viewport:focus-visible {
          outline: 2px solid var(--brand);
          outline-offset: -2px;
          border-radius: 16px;
        }
        .coverflow-stage {
          position: relative;
          width: 100%;
          perspective: 1200px;
          transform-style: preserve-3d;
        }
        .coverflow-stage[data-dragging="true"],
        .coverflow-stage[data-dragging="true"] .coverflow-card {
          transition: none !important;
        }
        .coverflow-stage[data-dragging="true"] .coverflow-card {
          cursor: grabbing;
        }

        /* Soft blurry outer edges dissolving into --bg-base */
        .coverflow-edge {
          position: absolute;
          top: 0;
          bottom: 0;
          width: clamp(44px, 11vw, 150px);
          z-index: 40;
          pointer-events: none;
        }
        .coverflow-edge-left {
          left: 0;
          background: linear-gradient(to right, var(--bg-base) 12%, rgba(8,11,20,0.72) 48%, transparent 100%);
        }
        .coverflow-edge-right {
          right: 0;
          background: linear-gradient(to left, var(--bg-base) 12%, rgba(8,11,20,0.72) 48%, transparent 100%);
        }
        @media (min-width: 768px) {
          .coverflow-edge-left {
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
            mask-image: linear-gradient(to right, black 35%, transparent 100%);
            -webkit-mask-image: linear-gradient(to right, black 35%, transparent 100%);
          }
          .coverflow-edge-right {
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
            mask-image: linear-gradient(to left, black 35%, transparent 100%);
            -webkit-mask-image: linear-gradient(to left, black 35%, transparent 100%);
          }
        }

        /* 3D Cards */
        .coverflow-card {
          position: absolute;
          top: 50%;
          left: 50%;
          width: clamp(320px, 38vw, 450px);
          background: var(--bg-elevated);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          backface-visibility: hidden;
          transition: transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease;
        }
        .coverflow-card.is-active {
          border-color: rgba(123,140,222,0.34);
          box-shadow:
            0 32px 72px -18px rgba(0, 0, 0, 0.85),
            0 14px 36px -10px rgba(123, 140, 222, 0.2),
            0 0 0 1px rgba(123, 140, 222, 0.16);
        }
        .coverflow-card.is-near {
          box-shadow:
            0 24px 52px -14px rgba(0, 0, 0, 0.72),
            0 0 0 1px rgba(255, 255, 255, 0.06);
        }
        .coverflow-card.is-far {
          box-shadow:
            0 16px 36px -14px rgba(0, 0, 0, 0.58);
        }
        .coverflow-card:hover:not(.is-active) {
          border-color: rgba(123,140,222,0.28);
        }

        @media (max-width: 767px) {
          .coverflow-stage {
            perspective: none;
          }
          .coverflow-card {
            width: min(82vw, 340px);
            border-radius: 16px;
          }
          .coverflow-card.is-active {
            box-shadow:
              0 18px 38px -12px rgba(0, 0, 0, 0.7),
              0 0 0 1px rgba(123, 140, 222, 0.22);
          }
          .coverflow-card.is-near {
            box-shadow: 0 12px 26px -12px rgba(0, 0, 0, 0.55);
          }
        }

        /* Centered circular navigation arrows */
        .coverflow-nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.16);
          color: var(--text-primary);
          cursor: pointer;
          transition: border-color 180ms ease, background 180ms ease, color 180ms ease, box-shadow 180ms ease;
        }
        .coverflow-nav-btn:hover {
          border-color: var(--brand);
          background: rgba(123,140,222,0.14);
          color: var(--brand);
          box-shadow: 0 0 18px rgba(123,140,222,0.22);
        }
      `}</style>
    </section>
  );
}
