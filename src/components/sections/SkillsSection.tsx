"use client";

import { motion } from "framer-motion";
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, 
  SiNextdotjs, SiTailwindcss, SiNodedotjs, SiPython, 
  SiGithub, SiDocker, SiSupabase, SiMysql, SiFastapi 
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { HiDatabase } from "react-icons/hi";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const skillIcons = [
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Java", icon: FaJava, color: "#007396" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "FastAPI", icon: SiFastapi, color: "#05998B" },
  { name: "ChromaDB", icon: HiDatabase, color: "#F59E0B" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export default function SkillsSection() {
  return (
    <section 
      id="skills" 
      style={{ 
        position: "relative", 
        overflow: "hidden", 
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        padding: "calc(var(--section-padding-y) - 2rem) 0 var(--section-padding-y)"
      }}
    >
      <div className="container-base">
        <div className="section-label" style={{ marginBottom: "0.75rem" }}>Skills</div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--h2-size)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            marginBottom: "2.5rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "0 0.4rem",
            lineHeight: 1.1
          }}
        >
          <span>Technical</span> <span className="gradient-text">Arsenal</span>
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 140px), 1fr))",
            gap: "var(--card-gap)",
          }}
        >
          {skillIcons.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="glass-card skill-card"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "var(--card-padding-sm)",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                // @ts-ignore
                "--hover-color": skill.color,
              }}
            >
              {/* Glow background */}
              <div 
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(circle at center, ${skill.color}15 0%, transparent 70%)`,
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                }}
                className="hover-glow"
              />

              <skill.icon 
                size={32} 
                style={{ 
                  marginBottom: "1rem",
                  transition: "all 0.3s ease",
                }} 
                className="skill-icon"
              />
              
              <span
                style={{
                  fontSize: "var(--text-xs)",
                  fontWeight: 600,
                  letterSpacing: "0.01em",
                  transition: "color 0.3s ease",
                }}
                className="skill-name"
              >
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .skill-icon {
          color: var(--text-secondary);
          filter: grayscale(1) opacity(0.7);
        }
        .skill-name {
          color: var(--text-muted);
        }
        .skill-card {
          transition: transform 0.2s ease !important;
        }

        /* Mobile specific styling to optimize performance */
        @media (max-width: 767px) {
          .skill-card {
            pointer-events: none !important;
            transform: none !important;
          }
          .skill-icon {
            color: var(--hover-color) !important;
            filter: none !important;
          }
          .skill-name {
            color: var(--text-primary) !important;
          }
          .hover-glow {
            display: none !important;
          }
        }

        /* Desktop Hover Effects */
        @media (min-width: 768px) {
          .skill-card:hover {
            transform: translateY(-5px) !important;
          }
          .glass-card:hover .skill-icon {
            filter: grayscale(0) opacity(1);
            color: var(--hover-color);
            transform: scale(1.1);
          }
          .glass-card:hover .skill-name {
            color: var(--text-primary);
          }
          .glass-card:hover .hover-glow {
            opacity: 1;
          }
        }


      `}</style>
    </section>
  );
}
