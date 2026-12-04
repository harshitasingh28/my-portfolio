import { useEffect, useRef, useState } from "react";

export default function Projects() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const featured = {
    num: "01",
    icon: "💬",
    color: "linear-gradient(135deg, #8FD3F4, #5BB5E8)",
    label: "Featured Project",
    title: "Chat PDF",
    desc: "An AI-powered app that lets you chat with your PDF documents using natural language processing and TypeScript.",
    tech: ["TypeScript", "Next.js", "AI", "React"],
    github: "https://github.com/harshitasingh28/chat-pdf",
    live: "https://chat-pdf-ochre-nu.vercel.app/",
    isLive: true,
  };

  const projects = [
    {
      num: "02",
      icon: "✍️",
      color: "linear-gradient(135deg, #C9DDFB, #9DBCF0)",
      title: "Sync Engine",
      desc: "A Google Docs-style real-time collaborative editor with a custom CRDT, version history with live restore, offline editing and JWT-secured WebSockets.",
      tech: ["Node.js", "React", "WebSockets", "MongoDB", "CRDT", "Jest"],
      github: "https://github.com/harshitasingh28",
      live: "https://sync-engine-sigma.vercel.app/",
      isLive: true,
    },
    {
      num: "03",
      icon: "🚆",
      color: "linear-gradient(135deg, #FFCFA3, #FFAE6B)",
      title: "PNR Checker",
      desc: "A full-stack railway PNR checker showing real-time train status, coach position and delays through a REST API.",
      tech: ["React", "Node.js", "Express.js", "Tailwind CSS", "REST API"],
      github: "https://github.com/harshitasingh28",
      live: "https://pnr-checker-qypc.vercel.app/",
      isLive: true,
    },
    {
      num: "04",
      icon: "🛒",
      color: "linear-gradient(135deg, #FFB4A2, #FF8F7A)",
      title: "Amazon Clone",
      desc: "A fully functional e-commerce website clone built with React.js. Features product listings, cart functionality, and responsive design matching Amazon's UI perfectly.",
      tech: ["React.js", "HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/harshitasingh28/AmazonClone",
      live: "#",
      isLive: false,
      noLive: true,
    },
    {
      num: "05",
      icon: "🎲",
      color: "linear-gradient(135deg, #BFEBD7, #7FD1AE)",
      title: "Dice Game",
      desc: "A fun interactive dice game built with JavaScript featuring smooth animations and real-time score tracking.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/harshitasingh28/Dice-Game",
      live: "#",
      isLive: false,
      noLive: true,
    },
    {
      num: "06",
      icon: "📝",
      color: "linear-gradient(135deg, #FFD98A, #F5B94D)",
      title: "Multi-Tier Notes App",
      desc: "A multi-tier architecture notes application with organized note management and clean UI design.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/harshitasingh28/multi-tier-notes-app",
      live: "#",
      isLive: false,
      noLive: true,
    },
    {
      num: "07",
      icon: "💰",
      color: "linear-gradient(135deg, #DCD3FF, #B7A6F5)",
      title: "Finance Dashboard",
      desc: "A comprehensive finance dashboard system for tracking expenses, income and financial analytics in real time.",
      tech: ["JavaScript", "React.js", "CSS3"],
      github: "https://github.com/harshitasingh28/finance-dashboard-system",
      live: "#",
      isLive: false,
      noLive: true,
    },
    {
      num: "08",
      icon: "🤖",
      color: "linear-gradient(135deg, #FFB8CE, #FF8FB0)",
      title: "Multitenant AI Assistant",
      desc: "A powerful multitenant AI assistant application built with TypeScript supporting multiple users and workspaces.",
      tech: ["TypeScript", "AI", "React", "Node.js"],
      github: "https://github.com/harshitasingh28/Multitenent-ai-assistant",
      live: "#",
      isLive: false,
      noLive: true,
    },
    {
      num: "09",
      icon: "🗄️",
      color: "linear-gradient(135deg, #A8E6E2, #6FCFC9)",
      title: "Distributed Key-Value Store",
      desc: "A client-server key-value store built from scratch in C++ with raw POSIX sockets, write-ahead-log persistence and primary-replica TCP replication. Benchmarked at 20K to 65K requests per second.",
      tech: ["C++", "POSIX Sockets", "Multithreading", "TCP Replication"],
      github: "https://github.com/harshitasingh28",
      live: "#",
      isLive: false,
      noLive: true,
    },
  ];

  const cardStyle = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(40px)",
    transition: "all 0.7s ease " + delay + "s",
  });

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        background: "#EAF6FD",
        padding: "5rem 4rem",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3rem", ...cardStyle(0) }}>
        <p style={{
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "#2B8FD0",
          marginBottom: "0.5rem",
        }}>
          My Work
        </p>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
          color: "#0A2846",
          letterSpacing: "0.02em",
        }}>
          Featured <span style={{ color: "#2B8FD0" }}>Projects</span>
        </h2>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>

        {/* Featured Project — full width */}
        <div
          style={{
            gridColumn: "span 2",
            display: "flex",
            overflow: "hidden",
            background: "#FFFFFF",
            borderRadius: "12px",
            border: "1px solid rgba(10,40,70,0.08)",
            transition: "border-color 0.3s, transform 0.3s",
            ...cardStyle(0.1),
          }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(43,143,208,0.55)"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(10,40,70,0.08)"}
        >
          {/* Image */}
          <div style={{
            width: "45%",
            minHeight: "240px",
            background: featured.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            flexShrink: 0,
          }}>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "6rem", color: "rgba(10,40,70,0.12)" }}>{featured.num}</span>
            <span style={{ position: "absolute", fontSize: "3.5rem" }}>{featured.icon}</span>
            <span style={{
              position: "absolute", top: "12px", right: "12px",
              background: "#fff", color: "#0A2846",
              fontSize: "0.58rem", fontWeight: 700,
              padding: "0.25rem 0.6rem", borderRadius: "20px",
              letterSpacing: "0.08em",
            }}>LIVE</span>
          </div>

          {/* Body */}
          <div style={{ padding: "2rem" }}>
            <p style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#2B8FD0", marginBottom: "0.4rem" }}>
              {featured.label}
            </p>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#0A2846", letterSpacing: "0.03em", marginBottom: "0.8rem" }}>
              {featured.title}
            </h3>
            <p style={{ fontSize: "0.78rem", color: "rgba(10,40,70,0.65)", lineHeight: 1.8, marginBottom: "1.2rem", maxWidth: "420px" }}>
              {featured.desc}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.4rem" }}>
              {featured.tech.map((t) => (
                <span key={t} style={{
                  fontSize: "0.62rem", fontWeight: 600,
                  padding: "0.25rem 0.7rem", borderRadius: "3px",
                  background: "rgba(43,143,208,0.12)", color: "#1E78B4",
                  border: "1px solid rgba(43,143,208,0.28)",
                }}>{t}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              <a href={featured.github} target="_blank" rel="noreferrer" style={{
                background: "transparent", color: "#0A2846",
                border: "1px solid rgba(10,40,70,0.25)",
                padding: "0.5rem 1.2rem", fontSize: "0.72rem",
                fontFamily: "Inter, sans-serif", fontWeight: 600,
                cursor: "pointer", borderRadius: "4px",
                textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem",
              }}>⌥ GitHub</a>
              <a href={featured.live} target="_blank" rel="noreferrer" style={{
                background: "#FFB4A2", color: "#0A2846", border: "none",
                padding: "0.5rem 1.2rem", fontSize: "0.72rem",
                fontFamily: "Inter, sans-serif", fontWeight: 600,
                cursor: "pointer", borderRadius: "4px",
                textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem",
              }}>↗ Live Demo</a>
            </div>
          </div>
        </div>

        {/* Regular project cards */}
        {projects.map((project, index) => (
          <div
            key={project.num}
            style={{
              background: "#FFFFFF",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid rgba(10,40,70,0.08)",
              transition: "border-color 0.3s, transform 0.3s",
              ...cardStyle(0.15 + index * 0.1),
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(43,143,208,0.5)";
              e.currentTarget.style.transform = "translateY(-6px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(10,40,70,0.08)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {/* Card image */}
            <div style={{
              width: "100%", height: "160px",
              background: project.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative",
            }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "5rem", color: "rgba(10,40,70,0.12)" }}>{project.num}</span>
              <span style={{ position: "absolute", fontSize: "2.5rem" }}>{project.icon}</span>
              {project.isLive && (
                <span style={{
                  position: "absolute", top: "10px", right: "10px",
                  background: "#fff", color: "#0A2846",
                  fontSize: "0.55rem", fontWeight: 700,
                  padding: "0.2rem 0.5rem", borderRadius: "20px",
                  letterSpacing: "0.08em",
                }}>LIVE</span>
              )}
            </div>

            {/* Card body */}
            <div style={{ padding: "1.3rem" }}>
              <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.4rem", color: "#0A2846", letterSpacing: "0.03em", marginBottom: "0.5rem" }}>
                {project.title}
              </h3>
              <p style={{ fontSize: "0.73rem", color: "rgba(10,40,70,0.65)", lineHeight: 1.7, marginBottom: "1rem" }}>
                {project.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1.1rem" }}>
                {project.tech.map((t) => (
                  <span key={t} style={{
                    fontSize: "0.6rem", fontWeight: 600,
                    padding: "0.22rem 0.6rem", borderRadius: "3px",
                    background: "rgba(43,143,208,0.12)", color: "#1E78B4",
                    border: "1px solid rgba(43,143,208,0.28)",
                  }}>{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.7rem" }}>
                <a href={project.github} target="_blank" rel="noreferrer" style={{
                  background: "transparent", color: "#0A2846",
                  border: "1px solid rgba(10,40,70,0.25)",
                  padding: "0.4rem 0.9rem", fontSize: "0.68rem",
                  fontFamily: "Inter, sans-serif", fontWeight: 600,
                  cursor: "pointer", borderRadius: "4px",
                  textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.35rem",
                }}>⌥ GitHub</a>
                {!project.noLive && (
                <a href={project.live} target="_blank" rel="noreferrer" style={{
                  background: "#FFB4A2", color: "#0A2846", border: "none",
                  padding: "0.4rem 0.9rem", fontSize: "0.68rem",
                  fontFamily: "Inter, sans-serif", fontWeight: 600,
                  cursor: "pointer", borderRadius: "4px",
                  textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.35rem",
                }}>↗ Live</a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;700&display=swap');
      `}</style>
    </section>
  );
}