"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { spotifyTracks } from "../../../config/data";

const SPOTIFY_GREEN = "#1DB954";

// ─── Icons ────────────────────────────────────────────────────────────────────
const IconSpotify = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

const IconPrev = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
  </svg>
);

const IconNext = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 6h2v12h-2zm-10 0v12l8.5-6z" />
  </svg>
);

const IconExternal = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
  </svg>
);

// ─── Section ──────────────────────────────────────────────────────────────────
export default function SpotifySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const activeTrack = spotifyTracks[activeIndex];
  const total = spotifyTracks.length;

  // Lazy-load the embed only when section nears viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoad) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const selectTrack = useCallback((index: number) => {
    const normalized = ((index % total) + total) % total;
    if (normalized === activeIndex) return;
    setIframeLoaded(false);
    setActiveIndex(normalized);
  }, [activeIndex, total]);

  return (
    <section
      id="spotify"
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "calc(var(--section-padding-y) - 1rem) 0 var(--section-padding-y)",
      }}
    >
      <div className="container-base">
        <div className="section-label" style={{ marginBottom: "0.75rem" }}>Soundtrack</div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "2rem",
            flexWrap: "wrap",
            gap: "0.85rem",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--h2-size)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              display: "flex",
              flexWrap: "wrap",
              gap: "0 0.4rem",
              lineHeight: 1.1,
            }}
          >
            <span>On</span> <span className="gradient-text">Repeat</span>
          </h2>

          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.8rem",
              fontWeight: 500,
              color: "var(--text-secondary)",
              padding: "0.35rem 0.85rem",
              borderRadius: "999px",
              background: "rgba(29,185,84,0.08)",
              border: "1px solid rgba(29,185,84,0.22)",
            }}
          >
            <span style={{ color: SPOTIFY_GREEN, display: "inline-flex" }}>
              <IconSpotify />
            </span>
            {total} curated tracks
          </span>
        </div>

        <div className="spotify-grid">
          {/* ── Player panel ── */}
          <div className="spotify-panel spotify-player-panel">
            <div className="spotify-embed-wrap">
              {(!shouldLoad || !iframeLoaded) && (
                <div className="spotify-skeleton" aria-hidden="true">
                  <span style={{ color: SPOTIFY_GREEN, opacity: 0.75 }}>
                    <IconSpotify />
                  </span>
                  <span>Loading Spotify player…</span>
                </div>
              )}

              {shouldLoad && (
                <iframe
                  key={activeTrack.id}
                  data-testid="embed-iframe"
                  className="spotify-iframe"
                  src={`https://open.spotify.com/embed/track/${activeTrack.id}?utm_source=generator&theme=0`}
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  scrolling="no"
                  title={`${activeTrack.title} by ${activeTrack.artist}`}
                  onLoad={() => setIframeLoaded(true)}
                  style={{ opacity: iframeLoaded ? 1 : 0 }}
                />
              )}
            </div>

            {/* Subtle footer under player */}
            <div className="spotify-player-footer">
              <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                Full track requires Spotify login
              </span>

              <a
                href={`https://open.spotify.com/track/${activeTrack.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="spotify-open-link"
              >
                Open
                <IconExternal />
              </a>
            </div>
          </div>

          {/* ── Custom playlist panel ── */}
          <div className="spotify-panel spotify-playlist-panel">
            <div className="spotify-playlist-header">
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
                  Curated Queue
                </div>
                <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                  Tap any track to load it
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                <button
                  type="button"
                  className="spotify-ctrl-btn"
                  onClick={() => selectTrack(activeIndex - 1)}
                  aria-label="Previous track"
                >
                  <IconPrev />
                </button>
                <button
                  type="button"
                  className="spotify-ctrl-btn"
                  onClick={() => selectTrack(activeIndex + 1)}
                  aria-label="Next track"
                >
                  <IconNext />
                </button>
              </div>
            </div>

            <div className="spotify-track-list" role="listbox" aria-label="Curated Spotify tracks">
              {spotifyTracks.map((track, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => selectTrack(index)}
                    className={`spotify-track-row${isActive ? " is-active" : ""}`}
                  >
                    <span className="spotify-track-index">
                      {isActive ? "▶" : String(index + 1).padStart(2, "0")}
                    </span>

                    <img
                      src={track.cover}
                      alt={`${track.title} album art`}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="spotify-track-cover"
                    />

                    <div className="spotify-track-meta">
                      <span className="spotify-track-title">{track.title}</span>
                      <span className="spotify-track-artist">{track.artist}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .spotify-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: var(--card-gap);
          align-items: stretch;
        }
        @media (max-width: 899px) {
          .spotify-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        .spotify-panel {
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .spotify-player-panel {
          padding: 0.9rem;
          gap: 0.75rem;
          justify-content: space-between;
        }

        .spotify-embed-wrap {
          position: relative;
          width: 100%;
          height: 352px;
          border-radius: 12px;
          overflow: hidden;
          background: #121212;
        }
        .spotify-iframe {
          display: block;
          width: 100%;
          height: 100%;
          border: 0;
          border-radius: 12px;
          overflow: hidden;
          transition: opacity 220ms ease;
        }
        @media (max-width: 899px) {
          .spotify-embed-wrap {
            height: 152px;
          }
        }

        .spotify-skeleton {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          font-size: 0.82rem;
          color: var(--text-muted);
          background: #0d1120;
          border-radius: 12px;
          z-index: 1;
          pointer-events: none;
        }

        .spotify-player-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.15rem 0.2rem 0;
        }
        .spotify-open-link {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-decoration: none;
          white-space: nowrap;
          transition: color 150ms ease;
        }
        .spotify-open-link:hover {
          color: #1db954;
        }

        .spotify-playlist-panel {
          padding: 1rem 0.9rem;
          gap: 0.75rem;
        }
        .spotify-playlist-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0 0.35rem 0.6rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .spotify-ctrl-btn {
          width: 34px;
          height: 34px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          color: var(--text-primary);
          cursor: pointer;
          transition: border-color 150ms ease, background 150ms ease, color 150ms ease;
        }
        .spotify-ctrl-btn:hover {
          border-color: rgba(29,185,84,0.45);
          background: rgba(29,185,84,0.12);
          color: #1db954;
        }

        .spotify-track-list {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          flex: 1;
          justify-content: space-between;
        }
        .spotify-track-row {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.52rem 0.65rem;
          border-radius: 12px;
          background: transparent;
          border: 1px solid transparent;
          text-align: left;
          cursor: pointer;
          transition: background 150ms ease, border-color 150ms ease;
          min-width: 0;
        }
        .spotify-track-row:hover {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.08);
        }
        .spotify-track-row.is-active {
          background: rgba(29,185,84,0.09);
          border-color: rgba(29,185,84,0.3);
        }
        .spotify-track-index {
          width: 18px;
          flex-shrink: 0;
          text-align: center;
          font-size: 0.72rem;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--text-muted);
        }
        .spotify-track-row.is-active .spotify-track-index {
          color: #1db954;
          font-size: 0.68rem;
        }
        .spotify-track-cover {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          object-fit: cover;
          flex-shrink: 0;
          background: rgba(255,255,255,0.05);
        }
        .spotify-track-meta {
          display: flex;
          flex-direction: column;
          min-width: 0;
          flex: 1;
          gap: 0.1rem;
        }
        .spotify-track-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.25;
        }
        .spotify-track-row.is-active .spotify-track-title {
          color: #5eead4;
        }
        .spotify-track-artist {
          font-size: 0.74rem;
          color: var(--text-secondary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.2;
        }

        @media (max-width: 640px) {
          .spotify-player-panel,
          .spotify-playlist-panel {
            padding: 0.75rem;
            border-radius: 15px;
          }
          .spotify-track-row {
            gap: 0.6rem;
            padding: 0.48rem 0.5rem;
          }
          .spotify-track-cover {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </section>
  );
}
