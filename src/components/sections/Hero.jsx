import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 26, filter: "blur(5px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero({ profile, hero, reducedMotion }) {
  return (
    <section id="home" className="hero-video-page" aria-labelledby="hero-title">
      <video
        className="hero-video-bg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/kushal-hero-photo.jpg"
        aria-hidden="true"
      >
        <source src="/video/hero-loop.webm" type="video/webm" />
        <source src="/video/hero-loop.mp4" type="video/mp4" />
      </video>

      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="hero-video-grain" aria-hidden="true" />
      <div className="hero-frame-mark hero-frame-mark-left" aria-hidden="true" />
      <div className="hero-frame-mark hero-frame-mark-right" aria-hidden="true" />

      <div className="hero-video-inner">
        <div className="hero-topline">
          <span className="hero-topline-ident">INDEPENDENT DEVELOPER <i /> PORTFOLIO / 2026</span>
          <span className="hero-topline-availability"><i /> {profile.availability}</span>
        </div>

        <motion.div
          initial={reducedMotion ? false : "hidden"}
          animate={reducedMotion ? undefined : "show"}
          variants={{ show: { transition: { staggerChildren: 0.14, delayChildren: 0.12 } } }}
          className="hero-video-copy"
        >
          <motion.p variants={reveal} className="hero-video-role">
            <span className="hero-role-line" /> {profile.role} / Nepal
          </motion.p>

          <motion.h1 id="hero-title" variants={reveal}>
            Kushal
            <span>Poudel<span className="hero-title-period">.</span></span>
          </motion.h1>

          <motion.p variants={reveal} className="hero-video-intro">
            {hero.description}
          </motion.p>

          <motion.div variants={reveal} className="hero-video-actions">
            <a href={hero.primaryLink} className="hero-video-cta">
              <span>Explore selected work</span>
              <span className="hero-cta-icon"><ArrowUpRight size={18} strokeWidth={1.8} /></span>
            </a>
            <a href="#about" className="hero-video-secondary">Get to know me <ArrowDown size={14} /></a>
          </motion.div>
        </motion.div>

        <div className="hero-video-index">01 <span>/</span> 07 &nbsp;—&nbsp; INTRODUCTION</div>
        <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to about section">
          <span>SCROLL TO DISCOVER</span>
          <span className="hero-scroll-track"><i /></span>
        </a>
      </div>
    </section>
  );
}
