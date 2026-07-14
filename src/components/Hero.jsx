import { motion } from "framer-motion";
import PatternDraft from "./PatternDraft";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Tailoring &amp; Fashion Design Academy</p>
          <h1 className="hero__title">
            Turn a needle and thread into a career you love.
          </h1>
          <p className="hero__lede">
            SOWTHAS Fashion Academy is a hands-on learning space where pattern
            making, perfect fitting and garment construction are taught the
            way our founder learned them — patiently, practically, and one
            student at a time.
          </p>
          <div className="hero__cta">
            <a href="#contact" className="btn btn-primary">Enroll Now</a>
            <a href="#programs" className="btn btn-ghost">Explore Programs</a>
          </div>

          <ul className="hero__chips">
            <li>Hands-on learning</li>
            <li>Beginner friendly</li>
            <li>Individual guidance</li>
          </ul>
        </div>

        <motion.div
          className="hero__art"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <PatternDraft />
          <span className="hero__art-caption">Pattern drafted in class — bodice sloper, week 3</span>
        </motion.div>
      </div>
    </section>
  );
}
