import { useState } from "react";

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav
      className="flex justify-between items-center px-10 py-4 sticky top-0 z-50"
      style={{ background: "#EAF6FD", borderBottom: "1px solid rgba(10,40,70,0.08)" }}
    >
      <div
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "1.5rem",
          color: "#0A2846",
          letterSpacing: "0.05em",
        }}
      >
        Harshita
      </div>

      <ul className="flex gap-8 list-none m-0 p-0">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={"#" + link.toLowerCase()}
              style={{
                fontSize: "0.8rem",
                fontFamily: "Inter, sans-serif",
                color: activeLink === link ? "#0A2846" : "rgba(10,40,70,0.55)",
                textDecoration: "none",
                fontWeight: activeLink === link ? "600" : "400",
                transition: "color 0.2s",
              }}
              onClick={(e) => {
                e.preventDefault();
                setActiveLink(link);

                const section = document.getElementById(link.toLowerCase());
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button
        onClick={() => {
            setActiveLink("Contact");
            const section = document.getElementById("contact");
            if (section) {
                 section.scrollIntoView({ behavior: "smooth" });
            }
            }}
        style={{
          background: "#FFB4A2",
          color: "#0A2846",
          border: "none",
          padding: "0.45rem 1.3rem",
          fontSize: "0.8rem",
          fontFamily: "Inter, sans-serif",
          fontWeight: "600",
          cursor: "pointer",
          borderRadius: "3px",
        }}
      >
        Hire Me
      </button>
    </nav>
  );
}