import { useCallback, useState } from "react";
const contactInfo = [
  {
    icon: "📧",
    label: "Email",
    value: "Gmail",
    link: "monisha.m2024aids@sece.ac.in",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "LinkedIn",
    link: "https://www.linkedin.com/in/monisha-m-2a7855333",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "GitHub",
    link: "https://github.com/Monisha384",
  },
  {
    icon: "💻",
    label: "LeetCode",
    value: "LeetCode",
    link: "https://leetcode.com/u/moni12_m/",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    },
    []
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      console.log("Form submitted:", form);

      setSent(true);

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    },
    [form]
  );

  return (
    <div className="section-wrap">
      <div className="contact-grid">
        {/* Left Section */}
        <div>
          <span className="badge">✦ Get In Touch</span>

          <h1 className="contact-title">
            Let's build something <span className="grad">amazing</span>{" "}
            together
          </h1>

          <p className="contact-sub">
            I'm currently open to new opportunities — whether it's a full-time
            role, freelance project, or just a chat about tech. My inbox is
            always open.
          </p>

          <div className="contact-info">
            {contactInfo.map((item) => (
              <div key={item.label} className="contact-item">
                <div className="contact-icon">{item.icon}</div>

                <div className="contact-item-text">
                  <span className="contact-item-label">
                    {item.label}
                  </span>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-item-value"
                  >
                    {item.value}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="contact-form-card">
          {sent ? (
            <div className="success-msg">
              <span className="success-icon">🎉</span>

              <h3>Message Sent!</h3>

              <p>
                Thanks for reaching out. I'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>

                  <input
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>

                  <input
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Subject</label>

                <input
                  name="subject"
                  placeholder="Project Inquiry / Job Opportunity / Just saying hi"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>

                <textarea
                  name="message"
                  placeholder="Tell me about your project, timeline, and budget..."
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="form-submit">
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}