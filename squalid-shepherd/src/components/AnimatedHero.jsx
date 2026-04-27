import { motion } from "framer-motion";

export default function AnimatedHero() {
  return (
    <section id="home" className="vh-100 d-flex align-items-center text-center">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="glass p-5 glow"
        >
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="display-3 fw-bold"
          >
            Future-Ready Digital Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="lead mt-3"
          >
            We build modern systems, dashboards, and platforms.
          </motion.p>

          <motion.a
            href="#services"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-lg mt-4 px-4"
            style={{
              background: "var(--primary)",
              color: "white",
              borderRadius: "30px",
            }}
          >
            Get Started
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}