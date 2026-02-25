import { useState } from "react";
import { motion as Motion } from "framer-motion";
import Reveal from "../atoms/Reveal";
import SectionHeader from "../atoms/SectionHeader";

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

    window.setTimeout(() => {
      setStatus("sent");
      setValues(INITIAL_FORM);
    }, 700);
  };

  return (
    <section id="contact" className="section section--content section--contact">
      <SectionHeader
        eyebrow="Contact"
        title="Let us build something that scales"
        description={contact.cta}
      />

      <div className="contact-grid">
        <Reveal className="contact-grid__details" delay={0.08}>
          <article className="contact-card">
            <h3>Direct</h3>
            <a href={`mailto:${contact.email}`} data-cursor="interactive">
              {contact.email}
            </a>
            <a href={`tel:${contact.phone}`} data-cursor="interactive">
              {contact.phone}
            </a>
            <p>{contact.location}</p>
          </article>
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
                placeholder="Briefly describe your project"
              />
            </label>

            <button
              type="submit"
              className="contact-form__submit"
              data-cursor="interactive"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "sent" ? (
              <p className="contact-form__status" role="status">
                Message captured. I will get back to you soon.
              </p>
            ) : null}
          </Motion.form>
        </Reveal>
      </div>
    </section>
  );
}
