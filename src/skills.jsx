import { useEffect, useRef, useState } from "react";

export default function Skills() {
  const [visible, setVisible] = useState({});
  const sectionRef = useRef(null);

  const skills = [
    {
      num: "01",
      category: "Programming Languages",
      desc: "Writing clean, efficient code across languages, from web apps to systems programming.",
      color: "#A8E6E2",
      tags: ["Python", "C++", "JavaScript", "TypeScript", "Java", "C"],
      cardLeft: false,
    },
    {
      num: "02",
      category: "Frontend Skills",
      desc: "Building beautiful, responsive and fast user interfaces using modern web technologies.",
      color: "#8FD3F4",
      tags: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
      cardLeft: true,
    },
    {
      num: "03",
      category: "Development Skills",
      desc: "Developing scalable backend systems and APIs with modern tools and frameworks.",
      color: "#FFB4A2",
      tags: [
        "Node.js", "Git", "REST API", "TypeScript", "MongoDB",
        "Express.js", "Mongoose", "JWT Authentication", "Clerk Authentication",
        "WebSockets", "DrizzleORM", "Jest",
      ],
      cardLeft: false,
    },
    {
      num: "04",
      category: "Core CSE",
      desc: "Strong foundation in computer science fundamentals and problem solving.",
      color: "#BFEBD7",
      tags: [
        "DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks",
        "System Design", "Multithreading", "POSIX Sockets", "CRDT",
      ],
      cardLeft: true,
    },
    {
      num: "05",
      category: "ML Skills",
      desc: "Building intelligent systems with machine learning and data science tools.",
      color: "#FFD98A",
      tags: [
        "Python", "TensorFlow", "NumPy", "Pandas", "Scikit-learn",
        "Deep Learning", "Supervised Learning", "Unsupervised Learning",
      ],
      cardLeft: false,
    },
    {
      num: "06",
      category: "AI & RAG",
      desc: "Building LLM-powered apps with retrieval-augmented generation and vector search.",
      color: "#DCD3FF",
      tags: [
        "LangChain", "RAG Pipeline", "Cohere Embeddings", "Groq LLM",
        "Pinecone (Vector DB)", "Prompt Engineering",
      ],
      cardLeft: true,
    },
    {
      num: "07",
      category: "Tools & Cloud",
      desc: "Using the best tools to build, design and ship products efficiently.",
      color: "#C9DDFB",
      tags: [
        "VS Code", "GitHub", "Figma", "Postman", "Docker",
        "AWS S3", "Vercel", "Render", "CI/CD",
      ],
      cardLeft: false,
    },
    {
      num: "08",
      category: "Soft Skills",
      desc: "Collaborating effectively and leading teams to deliver great results.",
      color: "#FFB8CE",
      tags: ["Problem Solving", "Teamwork", "Communication", "Leadership", "Creativity"],
      cardLeft: true,
    },
  ];

  useEffect(() => {
    const observers = [];

    skills.forEach((_, index) => {
      const el = document.getElementById("skill-row-" + index);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((prev) => ({ ...prev, [index]: true }));
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        background: "#fff",
        padding: "0rem 4rem 6rem",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <p
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#2B8FD0",
            marginBottom: "0.5rem",
          }}
        >
          What I Know
        </p>
        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
            color: "#0A2846",
            letterSpacing: "0.02em",
          }}
        >
        </h2>
      </div>

      {/* Skill Rows */}
      {skills.map((skill, index) => (
        <div key={skill.num}>
          <div
            id={"skill-row-" + index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
              minHeight: "150px",
              flexDirection: skill.cardLeft ? "row-reverse" : "row",
            }}
          >
            {/* Dotted line connector in middle */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: "80px",
                borderTop: "2px dashed rgba(10,40,70,0.3)",
                opacity: 0.4,
                zIndex: 0,
              }}
            />

            {/* Text Side */}
            <div
              style={{
                width: "40%",
                padding: "1rem 0",
                textAlign: skill.cardLeft ? "right" : "left",
                opacity: visible[index] ? 1 : 0,
                transform: visible[index]
                  ? "translateX(0)"
                  : skill.cardLeft
                  ? "translateX(80px)"
                  : "translateX(-80px)",
                transition: "all 0.8s ease",
              }}
            >
              {/* Big faded number */}
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "4rem",
                  color: "rgba(10,40,70,0.07)",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                {skill.num}
              </span>

              {/* Category name */}
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "1.8rem",
                  color: "#0A2846",
                  lineHeight: 1,
                  marginBottom: "0.5rem",
                  letterSpacing: "0.02em",
                }}
              >
                {skill.category}
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(10,40,70,0.65)",
                  lineHeight: 1.7,
                  maxWidth: "240px",
                  marginLeft: skill.cardLeft ? "auto" : "0",
                }}
              >
                {skill.desc}
              </p>
            </div>

            {/* Card Side */}
            <div
              style={{
                width: "45%",
                zIndex: 1,
                opacity: visible[index] ? 1 : 0,
                transform: visible[index]
                  ? "translateX(0)"
                  : skill.cardLeft
                  ? "translateX(-80px)"
                  : "translateX(80px)",
                transition: "all 0.8s ease 0.15s",
              }}
            >
              <div
                style={{
                  background: skill.color,
                  borderRadius: "12px",
                  padding: "1.4rem 1.6rem",
                }}
              >
                {/* Card title */}
                <div
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(10,40,70,0.7)",
                    marginBottom: "0.8rem",
                  }}
                >
                  {skill.category}
                </div>

                {/* Skill tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        display: "inline-block",
                        padding: "0.3rem 0.8rem",
                        borderRadius: "20px",
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        background: "rgba(255,255,255,0.6)",
                        color: "#0A2846",
                        letterSpacing: "0.03em",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Vertical divider between rows */}
          {index < skills.length - 1 && (
            <div
              style={{
                width: "1px",
                height: "50px",
                background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.1), transparent)",
                margin: "0 auto",
              }}
            />
          )}
        </div>
      ))}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;700&display=swap');
      `}</style>
    </section>
  );
}