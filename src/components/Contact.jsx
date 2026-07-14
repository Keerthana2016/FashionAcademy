import { useState } from "react";
import { IconWhatsapp } from "./Icons";
import "./Contact.css";

const PROGRAMS = [
  "Basic Tailoring & Stitching",
  "Pattern Making & Draping",
  "Fashion Designing",
  "Boutique & Entrepreneurship",
  "Not sure yet — help me choose",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", program: PROGRAMS[0], message: "" });

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // NOTE: hook this up to your email service / backend of choice.
    setSent(true);
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <p className="eyebrow">Get In Touch</p>
          <h2>Ready to start stitching your career?</h2>
          <p className="lede">
            Reach out for batch timings, fees and a walk-through of the
            academy before you enroll — we're happy to answer every question.
          </p>

          <ul className="contact__list">
            <li>
              <span className="contact__label">Studio</span>
              <span>Add your academy address here — Madurai, Tamil Nadu</span>
            </li>
            <li>
              <span className="contact__label">Phone</span>
              <span>+91 00000 00000</span>
            </li>
            <li>
              <span className="contact__label">Email</span>
              <span>hello@sowthasfashion.example</span>
            </li>
            <li>
              <span className="contact__label">Hours</span>
              <span>Mon – Sat, 10:00 AM – 6:00 PM</span>
            </li>
          </ul>

          <a className="btn btn-primary contact__whatsapp" href="#">
            <IconWhatsapp width="18" height="18" />
            Chat on WhatsApp
          </a>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact__success">
              <h3>Message sent.</h3>
              <p>Thank you — we'll get back to you within a day with the next available batch.</p>
              <button type="button" className="btn-line" onClick={() => setSent(false)}>Send another message</button>
            </div>
          ) : (
            <>
              <label>
                Full name
                <input type="text" required value={form.name} onChange={update("name")} placeholder="Your name" />
              </label>
              <label>
                Phone number
                <input type="tel" required value={form.phone} onChange={update("phone")} placeholder="10-digit mobile number" />
              </label>
              <label>
                Program of interest
                <select value={form.program} onChange={update("program")}>
                  {PROGRAMS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label>
                Message <span className="optional">(optional)</span>
                <textarea rows="4" value={form.message} onChange={update("message")} placeholder="Tell us a little about what you'd like to learn" />
              </label>
              <button type="submit" className="btn btn-primary contact__submit">Request a Callback</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
