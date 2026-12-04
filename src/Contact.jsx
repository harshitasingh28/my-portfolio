import { useState, useRef, useEffect } from "react";
// emailjs library lets us send emails directly from React
// without needing our own backend server
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  // formRef points directly to our <form> element
  // EmailJS needs this to read all the input values
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    agreed: false,
  });

  // sending = true while the email is being sent
  // shows a loading state on the button
  const [sending, setSending] = useState(false);

  // status = "success" | "error" | null
  // shows a message after sending finishes
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // handleSubmit now actually SENDS the email via EmailJS
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page from refreshing

    if (!formData.agreed) {
      alert("Please agree to the terms first!");
      return;
    }

    setSending(true);   // show loading state
    setStatus(null);    // clear old status messages

    // emailjs.sendForm sends the form data to your email
    // Replace these 3 values with YOUR actual IDs from EmailJS dashboard
    emailjs
  .sendForm(
    "service_f5g6moa",
    "template_xareacf",
    formRef.current,
    { publicKey: "0l-K5osOLeKDmQPLp" }   // ← new format with {}
  )
      .then(() => {
        // Email sent successfully!
        setStatus("success");
        setSending(false);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          message: "",
          agreed: false,
        });
      })
      .catch((error) => {
        // Something went wrong
        console.error(error);
        setStatus("error");
        setSending(false);
      });
  };

  const inputStyle = {
    border: "1.5px solid rgba(10,40,70,0.18)",
    padding: "0.75rem 1rem",
    fontSize: "0.85rem",
    fontFamily: "Inter, sans-serif",
    outline: "none",
    borderRadius: "3px",
    width: "100%",
    background: "#fff",
    color: "#0A2846",
  };

  const labelStyle = {
    fontSize: "0.72rem",
    fontWeight: 600,
    color: "#0A2846",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    marginBottom: "0.4rem",
    display: "block",
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        position: "relative",
        background: "#fff",
        padding: "6rem 4rem",
        overflow: "hidden",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(6rem, 18vw, 14rem)",
          color: "rgba(143, 211, 244, 0.3)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
          zIndex: 0,
        }}
      >
        CONTACT
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "700px",
          margin: "0 auto",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease",
        }}
      >
        <p
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#2B8FD0",
            marginBottom: "0.8rem",
          }}
        >
          Get In Touch
        </p>

        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
            color: "#0A2846",
            letterSpacing: "0.02em",
            marginBottom: "0.5rem",
          }}
        >
          Let's Work Together
        </h2>

        <p
          style={{
            fontSize: "0.85rem",
            color: "rgba(10,40,70,0.65)",
            marginBottom: "2.5rem",
            lineHeight: 1.7,
          }}
        >
          Have a project in mind? I would love to hear about it.
          Send me a message and let's create something amazing together.
        </p>

        {/*
          ref={formRef} connects this form to our handleSubmit function
          onSubmit fires handleSubmit when the Send button is clicked
        */}
        <form ref={formRef} onSubmit={handleSubmit}>

          {/*
            This hidden input is the trick that connects everything!
            Our EmailJS template only expects ONE variable called {{name}}
            but our form has SEPARATE First Name + Last Name fields for
            a nicer user experience. So we silently combine both into
            one hidden field called "name" that EmailJS actually reads.
          */}
          <input
            type="hidden"
            name="name"
            value={formData.firstName + " " + formData.lastName}
          />

          <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>First Name</label>
              {/*
                name="first_name" here is just a LOCAL label —
                EmailJS doesn't read this one directly, it reads
                the hidden "name" field above instead
              */}
              <input
                type="text"
                name="first_name"
                value={formData.firstName}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, firstName: e.target.value }))
                }
                placeholder="Harshita"
                required
                style={inputStyle}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.lastName}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, lastName: e.target.value }))
                }
                placeholder="Singh"
                required
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Email</label>
            {/* name="email" matches {{email}} in your EmailJS template */}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((p) => ({ ...p, email: e.target.value }))
              }
              placeholder="harshita@example.com"
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>Message</label>
            {/* name="message" matches {{message}} in template */}
            <textarea
              name="message"
              value={formData.message}
              onChange={(e) =>
                setFormData((p) => ({ ...p, message: e.target.value }))
              }
              placeholder="Tell me about your project..."
              required
              style={{
                ...inputStyle,
                resize: "none",
                height: "130px",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.6rem",
              margin: "1rem 0",
            }}
          >
            <input
              type="checkbox"
              checked={formData.agreed}
              onChange={(e) =>
                setFormData((p) => ({ ...p, agreed: e.target.checked }))
              }
              style={{ marginTop: "3px", accentColor: "#2B8FD0" }}
            />
            <span style={{ fontSize: "0.75rem", color: "rgba(10,40,70,0.65)", lineHeight: 1.5 }}>
              I give permission to contact me at this email address
              for relevant opportunities and services.
            </span>
          </div>

          {/* Submit button shows different text while sending */}
          <button
            type="submit"
            disabled={sending}
            style={{
              background: sending ? "#cbd5e1" : "#FFB4A2",
              color: "#0A2846",
              border: "none",
              padding: "0.85rem 2.5rem",
              fontSize: "0.85rem",
              fontFamily: "Inter, sans-serif",
              fontWeight: 700,
              cursor: sending ? "not-allowed" : "pointer",
              borderRadius: "3px",
              letterSpacing: "0.04em",
              width: "100%",
              marginTop: "0.5rem",
            }}
          >
            {sending ? "Sending..." : "Send Message"}
          </button>

          {/* Success message */}
          {status === "success" && (
            <p style={{ color: "green", fontSize: "0.8rem", marginTop: "1rem", textAlign: "center" }}>
              ✅ Message sent successfully! I'll get back to you soon.
            </p>
          )}

          {/* Error message */}
          {status === "error" && (
            <p style={{ color: "red", fontSize: "0.8rem", marginTop: "1rem", textAlign: "center" }}>
              ❌ Something went wrong. Please try again.
            </p>
          )}

        </form>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;700&display=swap');
      `}</style>
    </section>
  );
}