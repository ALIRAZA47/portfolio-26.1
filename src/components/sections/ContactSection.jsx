import { useState } from "react";
import { motion as Motion } from "framer-motion";
import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";
import {
  IconMail,
  IconPhone,
  IconMapPin,
  IconSend,
} from "../atoms/Icons";

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
};

export default function ContactSection({ contact }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    setValues((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("sending");

    const subject = encodeURIComponent(
      `Freelance project inquiry from ${values.name || "Website visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        "",
        "Project details:",
        values.message,
      ].join("\n")
    );

    window.setTimeout(() => {
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setValues(INITIAL_FORM);
    }, 250);
  };

  return (
    <section id="contact" className="section section--content section--contact">
      <SectionHeader
        eyebrow="Contact"
        title="Ready to ship faster with an AI-first engineering partner?"
        description={contact.cta}
      />

      <div className="contact-grid">
        <Reveal className="contact-grid__details" delay={0.08}>
          <Motion.article
            className="contact-card"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <p className="contact-card__status">{contact.availability}</p>
            <h3>Why clients hire me</h3>

            <ul className="contact-card__offerings">
              {contact.offerings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="contact-card__meta">
              <div>
                <span>Response</span>
                <strong>{contact.responseTime}</strong>
              </div>
              <div>
                <span>Engagement</span>
                <strong>{contact.engagement}</strong>
              </div>
              <div>
                <span>Timezone</span>
                <strong>{contact.timezone}</strong>
              </div>
            </div>

            <div className="contact-card__direct">
              <a
                href={`mailto:${contact.email}`}
                className="contact-card__direct-link"
                data-cursor="interactive"
              >
                <IconMail size={16} />
                <span>{contact.email}</span>
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="contact-card__direct-link"
                data-cursor="interactive"
              >
                <IconPhone size={16} />
                <span>{contact.phone}</span>
              </a>
              <p className="contact-card__direct-line">
                <IconMapPin size={16} />
                <span>{contact.location}</span>
              </p>
            </div>
          </Motion.article>
        </Reveal>

        <Reveal className="contact-grid__form" delay={0.14}>
          <Motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.5 }}
          >
            <label>
              <span>Name</span>
              <input
                required
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                autoComplete="name"
                placeholder="Your name"
              />
            </label>

            <label>
              <span>Email</span>
              <input
                required
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                autoComplete="email"
                placeholder="you@company.com"
              />
            </label>

            <label>
              <span>Message</span>
              <textarea
                required
                name="message"
                value={values.message}
                onChange={handleChange}
                rows={5}
                placeholder="What are you building, timeline, and the outcome you need?"
              />
            </label>

            <button
              type="submit"
              className="contact-form__submit"
              data-cursor="interactive"
              disabled={status === "sending"}
            >
              <IconSend size={18} />
              <span>
                {status === "sending" ? "Sending..." : "Send Message"}
              </span>
            </button>

            {status === "sent" ? (
              <p className="contact-form__status" role="status">
                Draft opened in your email client. I will get back to you soon.
              </p>
            ) : null}
          </Motion.form>
        </Reveal>
      </div>
    </section>
  );
}
